export type NetworkMode = 'normal' | 'busy' | 'congested' | 'fiber' | 'satellite';

export type PacketStatus = 'created' | 'in_transit' | 'delayed' | 'retransmitting' | 'delivered' | 'lost';

export type Protocol = 'TCP' | 'UDP' | 'ICMP' | 'HTTP/3' | 'DNS' | 'QUIC';

export interface NetworkModeConfig {
  id: NetworkMode;
  name: string;
  description: string;
  speedMultiplier: number;
  lossProbability: number; // 0 to 1
  delayProbability: number; // 0 to 1
  minLatency: number; // ms
  maxLatency: number; // ms
  trafficLevel: 'Low' | 'Medium' | 'High' | 'Congested';
  color: string;
}

export interface Packet {
  id: string;
  packetNumber: number;
  sizeBytes: number;
  protocol: Protocol;
  color: string;
  progress: number; // 0.0 to 1.0 along route
  currentHopIndex: number; // 0: Source, 1: Router1, 2: Router2, 3: Router3, 4: Destination
  status: PacketStatus;
  latencyMs: number;
  sourceDevice: string;
  destinationDevice: string;
  creationTimestamp: number;
  transmissionTimeMs: number;
  delayEndTime?: number;
  lostAtTime?: number;
  payload: string;
  isRetransmission: boolean;
  retransmissionCount: number;
  x: number;
  y: number;
}

export interface NetworkNode {
  id: string;
  label: string;
  sublabel: string;
  ip: string;
  type: 'source' | 'router' | 'destination';
  hopNumber: number; // 0 for source, 1-3 for routers, 4 for destination
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  status: 'online' | 'busy' | 'congested';
  packetCount: number;
}

export interface SimulationStats {
  packetsSent: number;
  packetsDelivered: number;
  packetsLost: number;
  packetsDelayed: number;
  retransmissions: number;
  averageLatency: number;
  currentSpeedMbps: number;
  successRate: number;
  activeConnections: number;
  totalDataTransferredKB: number;
  startTime: number;
  health: 'Excellent' | 'Good' | 'Average' | 'Poor';
}

export interface NotificationItem {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: number;
}

export interface ReassembledChunk {
  packetNumber: number;
  protocol: Protocol;
  data: string;
  sizeBytes: number;
  deliveredAt: number;
  color: string;
}

export interface EducationalTopic {
  id: string;
  title: string;
  badge: string;
  summary: string;
  content: string;
  iconName: string;
}
