import React from 'react';
import { 
  Send, 
  CheckCircle, 
  AlertOctagon, 
  Clock, 
  RotateCcw, 
  Zap, 
  Activity, 
  HardDrive, 
  ShieldCheck, 
  Download,
  FileJson,
  FileText
} from 'lucide-react';
import { SimulationStats, NetworkMode } from '../types';
import { exportStatsAsJSON, exportStatsAsCSV } from '../utils/export';
import { soundEffects } from '../utils/audio';

interface StatsDashboardProps {
  stats: SimulationStats;
  currentMode: NetworkMode;
}

export const StatsDashboard: React.FC<StatsDashboardProps> = ({ stats, currentMode }) => {
  const getHealthColor = (health: string) => {
    switch (health) {
      case 'Excellent':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/40 neon-glow-green';
      case 'Good':
        return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/40 neon-glow-cyan';
      case 'Average':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/40 neon-glow-yellow';
      case 'Poor':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/40 neon-glow-red';
      default:
        return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/40';
    }
  };

  const statCards = [
    {
      title: 'Packets Sent',
      value: stats.packetsSent.toLocaleString(),
      subtext: 'Total generated',
      icon: <Send className="w-5 h-5 text-cyan-400" />,
      color: 'border-cyan-500/30'
    },
    {
      title: 'Packets Delivered',
      value: stats.packetsDelivered.toLocaleString(),
      subtext: 'Reassembled at server',
      icon: <CheckCircle className="w-5 h-5 text-emerald-400" />,
      color: 'border-emerald-500/30'
    },
    {
      title: 'Packets Lost',
      value: stats.packetsLost.toLocaleString(),
      subtext: 'Dropped in transit',
      icon: <AlertOctagon className="w-5 h-5 text-rose-400" />,
      color: 'border-rose-500/30'
    },
    {
      title: 'Packets Delayed',
      value: stats.packetsDelayed.toLocaleString(),
      subtext: 'Buffer congestion',
      icon: <Clock className="w-5 h-5 text-amber-400" />,
      color: 'border-amber-500/30'
    },
    {
      title: 'Retransmissions',
      value: stats.retransmissions.toLocaleString(),
      subtext: 'TCP resends',
      icon: <RotateCcw className="w-5 h-5 text-orange-400" />,
      color: 'border-orange-500/30'
    },
    {
      title: 'Average Latency',
      value: `${stats.averageLatency} ms`,
      subtext: 'Round trip estimation',
      icon: <Zap className="w-5 h-5 text-purple-400" />,
      color: 'border-purple-500/30'
    },
    {
      title: 'Network Speed',
      value: `${stats.currentSpeedMbps.toFixed(1)} Mbps`,
      subtext: 'Live throughput',
      icon: <Activity className="w-5 h-5 text-sky-400" />,
      color: 'border-sky-500/30'
    },
    {
      title: 'Success Rate',
      value: `${stats.successRate.toFixed(1)}%`,
      subtext: 'Delivery reliability',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      color: 'border-emerald-500/30'
    },
    {
      title: 'Active Connections',
      value: stats.activeConnections.toString(),
      subtext: 'Packets in flight',
      icon: <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />,
      color: 'border-cyan-500/30'
    },
    {
      title: 'Total Transferred',
      value: `${(stats.totalDataTransferredKB / 1024).toFixed(2)} MB`,
      subtext: `${stats.totalDataTransferredKB.toFixed(0)} KB total`,
      icon: <HardDrive className="w-5 h-5 text-indigo-400" />,
      color: 'border-indigo-500/30'
    }
  ];

  return (
    <div id="analytics" className="w-full glass-panel border border-cyan-500/20 rounded-2xl p-4 sm:p-6 my-6 shadow-xl space-y-6">
      
      {/* Top Header & Export Options */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold font-display text-slate-100">
              Real-Time Statistics Dashboard
            </h3>
            <p className="text-xs text-slate-400">
              Live telemetry metrics, packet delivery success rates, and network health indicators.
            </p>
          </div>
        </div>

        {/* Network Health Gauge & Export Buttons */}
        <div className="flex items-center space-x-3">
          {/* Health Gauge */}
          <div className="flex items-center space-x-2 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="text-xs font-mono-code text-slate-400">Health Gauge:</span>
            <span className={`text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-full border ${getHealthColor(stats.health)}`}>
              {stats.health}
            </span>
          </div>

          {/* Export JSON */}
          <button
            onClick={() => {
              exportStatsAsJSON(stats, currentMode);
              soundEffects.playClick();
            }}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition-all"
            title="Export analytics report as JSON"
          >
            <FileJson className="w-3.5 h-3.5" />
            <span>JSON</span>
          </button>

          {/* Export CSV */}
          <button
            onClick={() => {
              exportStatsAsCSV(stats, currentMode);
              soundEffects.playClick();
            }}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition-all"
            title="Export analytics report as CSV"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Grid of Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-xl bg-slate-950/60 border ${card.color} glass-panel-hover flex flex-col justify-between space-y-2`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">{card.title}</span>
              {card.icon}
            </div>
            <div>
              <div className="text-lg sm:text-xl font-bold font-mono-code text-slate-100 tracking-tight">
                {card.value}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                {card.subtext}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
