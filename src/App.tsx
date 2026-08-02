import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { NetworkCanvas } from './components/NetworkCanvas';
import { ControlPanel } from './components/ControlPanel';
import { StatsDashboard } from './components/StatsDashboard';
import { BandwidthGraph } from './components/BandwidthGraph';
import { PacketTimeline } from './components/PacketTimeline';
import { PacketInspectorModal } from './components/PacketInspectorModal';
import { EducationalSection } from './components/EducationalSection';
import { NotificationToast } from './components/NotificationToast';
import { Footer } from './components/Footer';

import { 
  Packet, 
  NetworkNode, 
  SimulationStats, 
  NotificationItem, 
  ReassembledChunk, 
  NetworkMode, 
  Protocol 
} from './types';
import { NETWORK_MODES } from './data/networkModes';
import { soundEffects } from './utils/audio';

const PROTOCOLS: Protocol[] = ['TCP', 'UDP', 'ICMP', 'HTTP/3', 'DNS', 'QUIC'];
const PACKET_COLORS = ['#06b6d4', '#22c55e', '#a855f7', '#f97316', '#ec4899'];

const INITIAL_NODES: NetworkNode[] = [
  { id: 'source', label: 'Workstation Alpha', sublabel: 'Source Host', ip: '192.168.1.10', type: 'source', hopNumber: 0, x: 10, y: 50, status: 'online', packetCount: 0 },
  { id: 'router1', label: 'Edge Router R1', sublabel: 'Hop 1', ip: '10.0.1.1', type: 'router', hopNumber: 1, x: 30, y: 30, status: 'online', packetCount: 0 },
  { id: 'router2', label: 'Core Backbone R2', sublabel: 'Hop 2', ip: '10.0.2.1', type: 'router', hopNumber: 2, x: 50, y: 70, status: 'online', packetCount: 0 },
  { id: 'router3', label: 'Edge Router R3', sublabel: 'Hop 3', ip: '10.0.3.1', type: 'router', hopNumber: 3, x: 70, y: 30, status: 'online', packetCount: 0 },
  { id: 'destination', label: 'Cloud Datacenter', sublabel: 'Destination Server', ip: '10.0.0.5', type: 'destination', hopNumber: 4, x: 90, y: 50, status: 'online', packetCount: 0 },
];

export default function App() {
  const [nodes, setNodes] = useState<NetworkNode[]>(INITIAL_NODES);
  const [packets, setPackets] = useState<Packet[]>([]);
  const [reassembledQueue, setReassembledQueue] = useState<ReassembledChunk[]>([]);
  const [selectedPacket, setSelectedPacket] = useState<Packet | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  // Controls
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [autoSpawn, setAutoSpawn] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1.5);
  const [currentMode, setCurrentMode] = useState<NetworkMode>('normal');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const packetCounterRef = useRef<number>(1);
  const modeConfig = NETWORK_MODES[currentMode];

  // Stats
  const [stats, setStats] = useState<SimulationStats>({
    packetsSent: 0,
    packetsDelivered: 0,
    packetsLost: 0,
    packetsDelayed: 0,
    retransmissions: 0,
    averageLatency: 28,
    currentSpeedMbps: 45.5,
    successRate: 100,
    activeConnections: 0,
    totalDataTransferredKB: 0,
    startTime: Date.now(),
    health: 'Excellent'
  });

  // Notification helper
  const addNotification = useCallback((type: 'info' | 'warning' | 'error' | 'success', title: string, message: string) => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}-${Math.random()}`,
      type,
      title,
      message,
      timestamp: Date.now()
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 5)]);
  }, []);

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Sound Mute Toggle
  const handleToggleMute = () => {
    soundEffects.isMuted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Theme Toggle
  const handleToggleTheme = () => {
    const newDark = !isDarkMode;
    setIsDarkMode(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  };

  // Fullscreen Toggle
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  // Helper to interpolate 2D coordinates on node paths
  const calculatePosition = (progress: number, currentNodes: NetworkNode[]) => {
    const clamped = Math.min(1.0, Math.max(0.0, progress));
    const totalSegments = currentNodes.length - 1; // 4 segments
    const segmentIndex = Math.min(totalSegments - 1, Math.floor(clamped * totalSegments));
    const segmentProgress = (clamped * totalSegments) - segmentIndex;

    const n1 = currentNodes[segmentIndex];
    const n2 = currentNodes[segmentIndex + 1];

    const x = n1.x + (n2.x - n1.x) * segmentProgress;
    const y = n1.y + (n2.y - n1.y) * segmentProgress;
    return { x, y, hopIndex: Math.min(4, Math.floor(clamped * 4.99)) };
  };

  // Create a new Packet
  const spawnPacket = useCallback((presetNum?: number, isRetrans = false) => {
    const pktNum = presetNum ?? packetCounterRef.current++;
    const protocol = PROTOCOLS[Math.floor(Math.random() * PROTOCOLS.length)];
    const color = PACKET_COLORS[pktNum % PACKET_COLORS.length];
    const sizeBytes = Math.floor(Math.random() * 1400) + 120;
    const latencyMs = Math.floor(Math.random() * (modeConfig.maxLatency - modeConfig.minLatency)) + modeConfig.minLatency;

    const pos = calculatePosition(0, nodes);

    const newPacket: Packet = {
      id: `pkt-${pktNum}-${Date.now()}-${Math.random()}`,
      packetNumber: pktNum,
      sizeBytes,
      protocol,
      color,
      progress: 0,
      currentHopIndex: 0,
      status: 'in_transit',
      latencyMs,
      sourceDevice: 'Workstation Alpha (192.168.1.10)',
      destinationDevice: 'Cloud Datacenter (10.0.0.5)',
      creationTimestamp: Date.now(),
      transmissionTimeMs: 0,
      payload: `PAYLOAD_SEQ_${pktNum}_${Math.random().toString(16).substring(2, 10).toUpperCase()}`,
      isRetransmission: isRetrans,
      retransmissionCount: isRetrans ? 1 : 0,
      x: pos.x,
      y: pos.y
    };

    setPackets((prev) => [...prev, newPacket]);

    setStats((prev) => ({
      ...prev,
      packetsSent: prev.packetsSent + 1,
      retransmissions: isRetrans ? prev.retransmissions + 1 : prev.retransmissions,
      activeConnections: prev.activeConnections + 1
    }));

    if (isRetrans) {
      addNotification('warning', `Retransmitting Packet #${pktNum}`, `Resending duplicate chunk from Source due to packet loss.`);
    } else {
      addNotification('info', `Packet #${pktNum} Created`, `Protocol: ${protocol} (${sizeBytes} Bytes) initialized.`);
      soundEffects.playSpawn();
    }
  }, [nodes, modeConfig, addNotification]);

  // Auto-spawner timer
  useEffect(() => {
    if (!isSimulating || !autoSpawn) return;

    const intervalTime = Math.max(800, 2800 / speedMultiplier);
    const timer = setInterval(() => {
      spawnPacket();
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isSimulating, autoSpawn, speedMultiplier, spawnPacket]);

  // Main Physics & Movement Animation Loop
  useEffect(() => {
    if (!isSimulating) return;

    const animInterval = setInterval(() => {
      const now = Date.now();

      setPackets((prevPackets) => {
        const nextPackets: Packet[] = [];

        prevPackets.forEach((pkt) => {
          // If lost, count down fade out
          if (pkt.status === 'lost') {
            if (pkt.lostAtTime && now - pkt.lostAtTime > 900) {
              // Remove packet and trigger retransmission!
              spawnPacket(pkt.packetNumber, true);
              return;
            }
            nextPackets.push(pkt);
            return;
          }

          // If delayed, check if delay finished
          if (pkt.status === 'delayed') {
            if (pkt.delayEndTime && now >= pkt.delayEndTime) {
              // Delay over, resume
              pkt.status = 'in_transit';
            } else {
              // Still waiting
              nextPackets.push(pkt);
              return;
            }
          }

          // Advance progress along route
          const step = 0.008 * speedMultiplier * modeConfig.speedMultiplier;
          const newProgress = pkt.progress + step;

          if (newProgress >= 1.0) {
            // Delivered to Destination Server!
            setStats((s) => {
              const delivered = s.packetsDelivered + 1;
              const successRate = Math.min(100, (delivered / (s.packetsSent || 1)) * 100);
              return {
                ...s,
                packetsDelivered: delivered,
                successRate,
                totalDataTransferredKB: s.totalDataTransferredKB + pkt.sizeBytes / 1024,
                activeConnections: Math.max(0, s.activeConnections - 1)
              };
            });

            // Append to Reassembly Queue
            setReassembledQueue((q) => [
              ...q.slice(-15),
              {
                packetNumber: pkt.packetNumber,
                protocol: pkt.protocol,
                data: pkt.payload,
                sizeBytes: pkt.sizeBytes,
                deliveredAt: Date.now(),
                color: pkt.color
              }
            ]);

            soundEffects.playSuccess();
            addNotification('success', `Packet #${pkt.packetNumber} Delivered`, `Reassembled payload sequence successfully.`);
            return; // Dropped from active packets
          }

          // Check for Random Loss / Delay at Hop Transitions
          const oldHop = pkt.currentHopIndex;
          const pos = calculatePosition(newProgress, nodes);
          const newHop = pos.hopIndex;

          let newStatus = pkt.status;
          let delayEndTime = pkt.delayEndTime;
          let lostAtTime = pkt.lostAtTime;

          if (newHop > oldHop && newHop < 4) {
            soundEffects.playHop();

            // Test Loss
            if (Math.random() < modeConfig.lossProbability) {
              newStatus = 'lost';
              lostAtTime = now;
              soundEffects.playLoss();

              setStats((s) => ({
                ...s,
                packetsLost: s.packetsLost + 1,
                activeConnections: Math.max(0, s.activeConnections - 1)
              }));

              addNotification('error', `Packet #${pkt.packetNumber} Lost!`, `Dropped at Hop ${newHop} due to buffer overflow.`);
            } 
            // Test Delay
            else if (Math.random() < modeConfig.delayProbability) {
              newStatus = 'delayed';
              delayEndTime = now + Math.floor(Math.random() * 1500) + 1000;
              soundEffects.playDelay();

              setStats((s) => ({
                ...s,
                packetsDelayed: s.packetsDelayed + 1
              }));

              addNotification('warning', `Packet #${pkt.packetNumber} Delayed`, `Buffering at Router ${newHop}...`);
            }
          }

          const updatedPacket: Packet = {
            ...pkt,
            progress: newProgress,
            currentHopIndex: newHop,
            status: newStatus,
            delayEndTime,
            lostAtTime,
            transmissionTimeMs: now - pkt.creationTimestamp,
            x: pos.x,
            y: pos.y
          };

          nextPackets.push(updatedPacket);
        });

        return nextPackets;
      });
    }, 40);

    return () => clearInterval(animInterval);
  }, [isSimulating, speedMultiplier, modeConfig, nodes, spawnPacket, addNotification]);

  // Simulation Timer & Dynamically Calculated Health Metrics
  useEffect(() => {
    const timer = setInterval(() => {
      if (isSimulating) {
        setElapsedSeconds((s) => s + 1);

        setStats((prev) => {
          const totalPackets = prev.packetsSent || 1;
          const lossRatio = prev.packetsLost / totalPackets;
          const currentSpeed = Math.max(5, (prev.packetsDelivered * 8) / (Math.max(1, elapsedSeconds) * 0.5) + (Math.random() * 5 - 2.5));

          let health: 'Excellent' | 'Good' | 'Average' | 'Poor' = 'Excellent';
          if (lossRatio > 0.2 || currentMode === 'congested') {
            health = 'Poor';
          } else if (lossRatio > 0.1 || currentMode === 'busy') {
            health = 'Average';
          } else if (lossRatio > 0.03) {
            health = 'Good';
          }

          return {
            ...prev,
            currentSpeedMbps: currentSpeed,
            health
          };
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isSimulating, currentMode, elapsedSeconds]);

  // Controls Handlers
  const handleRestart = () => {
    setPackets([]);
    setReassembledQueue([]);
    setSelectedPacket(null);
    setElapsedSeconds(0);
    packetCounterRef.current = 1;

    setStats({
      packetsSent: 0,
      packetsDelivered: 0,
      packetsLost: 0,
      packetsDelayed: 0,
      retransmissions: 0,
      averageLatency: modeConfig.minLatency + 10,
      currentSpeedMbps: 50.0,
      successRate: 100,
      activeConnections: 0,
      totalDataTransferredKB: 0,
      startTime: Date.now(),
      health: 'Excellent'
    });

    addNotification('info', 'Simulation Reset', 'All packets, queues, and telemetry counters cleared.');
  };

  const handleRandomizeNetwork = () => {
    setNodes((prevNodes) =>
      prevNodes.map((n) => {
        if (n.type === 'source' || n.type === 'destination') return n;
        return {
          ...n,
          y: Math.floor(Math.random() * 50) + 25
        };
      })
    );
    addNotification('info', 'Network Topology Shifted', 'Router node positions & path vectors updated.');
  };

  const handleRemovePacket = () => {
    if (packets.length === 0) return;
    setPackets((prev) => prev.slice(1));
    addNotification('info', 'Packet Purged', 'Removed oldest active packet in flight.');
  };

  const handleResetStats = () => {
    setStats((prev) => ({
      ...prev,
      packetsSent: 0,
      packetsDelivered: 0,
      packetsLost: 0,
      packetsDelayed: 0,
      retransmissions: 0,
      successRate: 100,
      totalDataTransferredKB: 0
    }));
    addNotification('info', 'Analytics Cleared', 'Metrics counters reset to zero.');
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 cyber-grid flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950 relative">
      {/* Radial Background Atmosphere */}
      <div className="atmosphere" />
      
      {/* Toast Notifications */}
      <NotificationToast
        notifications={notifications}
        onDismiss={dismissNotification}
      />

      {/* Sticky Header */}
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isSimulating={isSimulating}
        elapsedSeconds={elapsedSeconds}
      />

      {/* Main Body Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full flex-1">
        
        {/* Interactive Network Pipeline Canvas */}
        <NetworkCanvas
          nodes={nodes}
          packets={packets}
          reassembledQueue={reassembledQueue}
          activePacketId={selectedPacket?.id || null}
          onSelectPacket={(pkt) => setSelectedPacket(pkt)}
          networkMode={modeConfig}
          onAddPacket={() => spawnPacket()}
        />

        {/* Simulation Control Panel */}
        <ControlPanel
          isSimulating={isSimulating}
          onToggleSimulate={() => setIsSimulating(!isSimulating)}
          onRestart={handleRestart}
          onRandomizeNetwork={handleRandomizeNetwork}
          onAddPacket={() => spawnPacket()}
          onRemovePacket={handleRemovePacket}
          onResetStats={handleResetStats}
          autoSpawn={autoSpawn}
          onToggleAutoSpawn={() => setAutoSpawn(!autoSpawn)}
          speedMultiplier={speedMultiplier}
          onChangeSpeed={(spd) => setSpeedMultiplier(spd)}
          currentMode={currentMode}
          onChangeMode={(mode) => {
            setCurrentMode(mode);
            addNotification('info', `Switched to ${NETWORK_MODES[mode].name}`, NETWORK_MODES[mode].description);
          }}
          trafficLevel={modeConfig.trafficLevel}
        />

        {/* Real-time Statistics Dashboard */}
        <StatsDashboard
          stats={stats}
          currentMode={currentMode}
        />

        {/* Live Bandwidth & Oscilloscope Canvas Graph */}
        <BandwidthGraph
          stats={stats}
          isSimulating={isSimulating}
        />

        {/* Packet Transmission Pipeline Stage Tracker */}
        <PacketTimeline
          activePacket={selectedPacket || packets[0] || null}
          packets={packets}
          onSelectPacket={(pkt) => setSelectedPacket(pkt)}
        />

        {/* Educational Accordion Section */}
        <EducationalSection />

      </main>

      {/* Glassmorphism Packet Inspector Modal */}
      <PacketInspectorModal
        packet={selectedPacket}
        onClose={() => setSelectedPacket(null)}
      />

      {/* Cyberpunk Footer */}
      <Footer />
    </div>
  );
}
