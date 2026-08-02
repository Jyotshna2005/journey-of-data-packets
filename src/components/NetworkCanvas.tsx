import React, { useRef, useEffect } from 'react';
import { 
  Laptop, 
  Router, 
  Server, 
  AlertCircle, 
  CheckCircle2, 
  Zap, 
  ArrowRight,
  Layers,
  Radio,
  XCircle
} from 'lucide-react';
import { Packet, NetworkNode, ReassembledChunk, NetworkModeConfig } from '../types';

interface NetworkCanvasProps {
  nodes: NetworkNode[];
  packets: Packet[];
  reassembledQueue: ReassembledChunk[];
  activePacketId: string | null;
  onSelectPacket: (packet: Packet) => void;
  networkMode: NetworkModeConfig;
  onAddPacket: () => void;
}

export const NetworkCanvas: React.FC<NetworkCanvasProps> = ({
  nodes,
  packets,
  reassembledQueue,
  activePacketId,
  onSelectPacket,
  networkMode,
  onAddPacket
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);

  // Background animated canvas particles
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 800;
      height = canvas.height = canvas.parentElement?.clientHeight || 450;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes
    const particleCount = 40;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.8 + 0.8,
      alpha: Math.random() * 0.5 + 0.2
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Render floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.fillStyle = `rgba(6, 182, 212, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Connect nearby particles with subtle glowing threads
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.15 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  // Calculate SVG connection path string through nodes
  const getSVGPathString = () => {
    if (nodes.length === 0) return '';
    return nodes
      .map((node, index) => {
        const x = node.x;
        const y = node.y;
        return index === 0 ? `M ${x}% ${y}%` : `L ${x}% ${y}%`;
      })
      .join(' ');
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'source':
        return <Laptop className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-400" />;
      case 'router':
        return <Router className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-400" />;
      case 'destination':
        return <Server className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-400" />;
      default:
        return <Radio className="w-6 h-6 text-cyan-400" />;
    }
  };

  const reassemblyPercent = Math.min(100, Math.round((reassembledQueue.length / 10) * 100));

  return (
    <div 
      id="simulation"
      ref={containerRef}
      className="relative w-full rounded-2xl glass-panel border border-cyan-500/30 overflow-hidden shadow-2xl p-4 sm:p-6 my-6 min-h-[480px] flex flex-col justify-between"
    >
      {/* Background Particles Canvas */}
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Canvas Top Header & Status Banner */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
            <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold font-display text-slate-100 flex items-center space-x-2">
              <span>Network Topology Pipeline</span>
              <span 
                className="text-xs px-2 py-0.5 rounded-full font-mono-code font-semibold border"
                style={{
                  color: networkMode.color,
                  borderColor: `${networkMode.color}50`,
                  backgroundColor: `${networkMode.color}15`
                }}
              >
                {networkMode.name}
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Source Workstation &rarr; Hop 1 &rarr; Hop 2 &rarr; Hop 3 &rarr; Destination Server
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onAddPacket}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-semibold transition-all shadow-[0_0_12px_rgba(6,182,212,0.2)]"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Inject Packet</span>
          </button>
        </div>
      </div>

      {/* Interactive Topology Container */}
      <div className="relative w-full h-[320px] sm:h-[380px] z-10 my-4 flex items-center justify-center">
        
        {/* SVG Network Paths & Trails */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Base Glow Line */}
          <path
            d={getSVGPathString()}
            fill="none"
            stroke="url(#pathGradient)"
            strokeWidth="4"
            strokeOpacity="0.4"
            filter="url(#glow)"
          />

          {/* Animated Dash Pulse Line */}
          <path
            d={getSVGPathString()}
            fill="none"
            stroke="url(#pathGradient)"
            strokeWidth="2"
            className="animated-path"
          />
        </svg>

        {/* Network Nodes (Devices & Routers) */}
        {nodes.map((node) => {
          const isSource = node.type === 'source';
          const isDest = node.type === 'destination';
          const isSelected = false;

          return (
            <div
              key={node.id}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              className="absolute z-10 flex flex-col items-center group cursor-pointer transition-all duration-300"
            >
              {/* Pulse Ring */}
              <div 
                className={`relative p-3.5 sm:p-4 rounded-2xl glass-panel transition-all duration-300 flex items-center justify-center ${
                  isSource ? 'border-cyan-400/80 shadow-[0_0_20px_rgba(6,182,212,0.4)]' :
                  isDest ? 'border-emerald-400/80 shadow-[0_0_20px_rgba(34,197,94,0.4)]' :
                  'border-indigo-500/50 hover:border-cyan-400 shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                }`}
              >
                {/* Active Indicator Light */}
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                </span>

                {getNodeIcon(node.type)}
              </div>

              {/* Hop Badge */}
              <div className="mt-2 text-center">
                <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-mono-code font-bold uppercase bg-slate-900/90 border border-slate-700 text-cyan-300 shadow-md">
                  {node.hopNumber === 0 ? 'Source' : node.hopNumber === 4 ? 'Destination' : `Hop ${node.hopNumber}`}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-slate-100 mt-1 whitespace-nowrap">
                  {node.label}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono-code">
                  {node.ip}
                </p>
              </div>

              {/* Hover Device Tooltip */}
              <div className="absolute bottom-full mb-3 hidden group-hover:block z-30 w-48 p-2.5 rounded-xl glass-panel border border-cyan-500/40 text-xs shadow-2xl pointer-events-none animate-fadeIn">
                <div className="font-bold text-cyan-300 border-b border-slate-700 pb-1 mb-1">
                  {node.label} ({node.ip})
                </div>
                <div className="text-[11px] text-slate-300 space-y-1">
                  <div>Type: <span className="text-slate-100 font-medium capitalize">{node.type}</span></div>
                  <div>Hop Index: <span className="text-cyan-400 font-bold">{node.hopNumber}</span></div>
                  <div>Status: <span className="text-emerald-400 font-bold">Online</span></div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Active Traveling Packets */}
        {packets.map((packet) => {
          const isSelected = packet.id === activePacketId;
          const isDelayed = packet.status === 'delayed';
          const isLost = packet.status === 'lost';
          const isRetrans = packet.isRetransmission;

          return (
            <div
              key={packet.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelectPacket(packet);
              }}
              style={{
                left: `${packet.x}%`,
                top: `${packet.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: isSelected ? 30 : 20
              }}
              className={`absolute cursor-pointer transition-all duration-100 group ${
                isLost ? 'animate-bounce opacity-80' : ''
              }`}
            >
              {/* Packet Pill Box */}
              <div
                className={`relative px-2.5 py-1.5 rounded-xl flex items-center space-x-1.5 text-xs font-mono-code font-bold transition-all shadow-lg border ${
                  isLost
                    ? 'bg-rose-950/90 border-rose-500 text-rose-300 neon-glow-red'
                    : isDelayed
                    ? 'bg-amber-950/90 border-amber-400 text-amber-300 neon-glow-yellow animate-pulse'
                    : isRetrans
                    ? 'bg-orange-950/90 border-orange-400 text-orange-300 neon-glow-orange'
                    : 'bg-slate-900/90 border-cyan-400 text-cyan-200'
                } ${isSelected ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950' : ''}`}
                style={{
                  boxShadow: !isLost && !isDelayed ? `0 0 15px ${packet.color}80` : undefined,
                  borderColor: !isLost && !isDelayed ? packet.color : undefined
                }}
              >
                {/* Protocol Badge */}
                <span 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: packet.color }}
                />
                
                <span>#{packet.packetNumber}</span>
                <span className="text-[10px] opacity-80 uppercase px-1 rounded bg-slate-800/80">
                  {packet.protocol}
                </span>

                {/* Status Badges */}
                {isDelayed && (
                  <span className="flex items-center text-[9px] text-amber-300 font-bold bg-amber-500/20 px-1 py-0.5 rounded border border-amber-400/30 animate-pulse">
                    <AlertCircle className="w-2.5 h-2.5 mr-0.5" />
                    Delayed
                  </span>
                )}

                {isLost && (
                  <span className="flex items-center text-[9px] text-rose-300 font-bold bg-rose-500/20 px-1 py-0.5 rounded border border-rose-400/30">
                    <XCircle className="w-2.5 h-2.5 mr-0.5" />
                    Lost
                  </span>
                )}

                {isRetrans && !isLost && !isDelayed && (
                  <span className="text-[9px] text-orange-300 font-bold bg-orange-500/20 px-1 py-0.5 rounded border border-orange-400/30">
                    Retrans
                  </span>
                )}
              </div>

              {/* Real-time Floating Latency Tooltip */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-[10px] font-mono-code text-cyan-300 bg-slate-900/90 px-1.5 py-0.5 rounded border border-slate-700 shadow-md whitespace-nowrap opacity-90">
                {packet.latencyMs} ms
              </div>
            </div>
          );
        })}
      </div>

      {/* Destination Server Reassembly Panel & Progress */}
      <div className="relative z-10 mt-2 p-3 sm:p-4 rounded-xl glass-panel border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="text-xs sm:text-sm font-bold text-slate-200">
                Destination Packet Reassembly Buffer
              </h4>
              {reassemblyPercent === 100 && (
                <span className="flex items-center text-[10px] font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Transmission Successful
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              {reassembledQueue.length} fragments collected &amp; ordered in sequence buffer
            </p>
          </div>
        </div>

        {/* Progress Bar & Sequence Fragments */}
        <div className="flex-1 w-full max-w-md space-y-1.5">
          <div className="flex justify-between items-center text-xs font-mono-code">
            <span className="text-slate-400">Reassembling Data...</span>
            <span className="text-emerald-400 font-bold">{reassemblyPercent}%</span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800 p-0.5">
            <div
              className="bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-300 shadow-[0_0_10px_#22c55e]"
              style={{ width: `${reassemblyPercent}%` }}
            />
          </div>

          {/* Fragment Chips */}
          <div className="flex items-center space-x-1 pt-1 overflow-x-auto no-scrollbar">
            {reassembledQueue.slice(-8).map((chunk, idx) => (
              <span
                key={`${chunk.packetNumber}-${idx}`}
                className="text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded border border-emerald-500/30 text-emerald-300 bg-emerald-950/40 shrink-0"
                style={{ borderColor: chunk.color }}
              >
                #{chunk.packetNumber}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
