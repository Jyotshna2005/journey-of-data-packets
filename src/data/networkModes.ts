import { NetworkModeConfig } from '../types';

export const NETWORK_MODES: Record<string, NetworkModeConfig> = {
  normal: {
    id: 'normal',
    name: 'Normal Network',
    description: 'Standard residential broadband connection. Low congestion with occasional minor latency spikes.',
    speedMultiplier: 1.0,
    lossProbability: 0.04,
    delayProbability: 0.12,
    minLatency: 15,
    maxLatency: 45,
    trafficLevel: 'Low',
    color: '#06b6d4' // cyan
  },
  busy: {
    id: 'busy',
    name: 'Busy Network',
    description: 'Moderate network load with multiple active streams. Higher latency and sporadic packet drops.',
    speedMultiplier: 0.8,
    lossProbability: 0.10,
    delayProbability: 0.25,
    minLatency: 45,
    maxLatency: 95,
    trafficLevel: 'Medium',
    color: '#eab308' // yellow
  },
  congested: {
    id: 'congested',
    name: 'Congested Network',
    description: 'Heavy bufferbloat and packet drops. Frequent delays and high TCP retransmissions required.',
    speedMultiplier: 0.5,
    lossProbability: 0.24,
    delayProbability: 0.45,
    minLatency: 110,
    maxLatency: 280,
    trafficLevel: 'Congested',
    color: '#ef4444' // red
  },
  fiber: {
    id: 'fiber',
    name: 'High-Speed Fiber',
    description: 'Ultra-low latency gigabit optical fiber connection with near-zero packet loss.',
    speedMultiplier: 2.2,
    lossProbability: 0.005,
    delayProbability: 0.02,
    minLatency: 4,
    maxLatency: 14,
    trafficLevel: 'Low',
    color: '#22c55e' // green
  },
  satellite: {
    id: 'satellite',
    name: 'Satellite Connection',
    description: 'Geostationary satellite link with high propagation delay and atmospheric signal interference.',
    speedMultiplier: 0.65,
    lossProbability: 0.08,
    delayProbability: 0.35,
    minLatency: 350,
    maxLatency: 650,
    trafficLevel: 'High',
    color: '#a855f7' // purple
  }
};
