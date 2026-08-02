import React from 'react';
import { 
  GitCommit, 
  Send, 
  Router, 
  Server, 
  CheckCircle2, 
  ArrowRight,
  Layers
} from 'lucide-react';
import { Packet } from '../types';

interface PacketTimelineProps {
  activePacket: Packet | null;
  packets: Packet[];
  onSelectPacket: (packet: Packet) => void;
}

export const PacketTimeline: React.FC<PacketTimelineProps> = ({
  activePacket,
  packets,
  onSelectPacket
}) => {
  const stages = [
    { key: 'created', label: 'Created', icon: <GitCommit className="w-4 h-4" /> },
    { key: 'sent', label: 'Sent', icon: <Send className="w-4 h-4" /> },
    { key: 'hop1', label: 'Hop 1 (R1)', icon: <Router className="w-4 h-4" /> },
    { key: 'hop2', label: 'Hop 2 (R2)', icon: <Router className="w-4 h-4" /> },
    { key: 'hop3', label: 'Hop 3 (R3)', icon: <Router className="w-4 h-4" /> },
    { key: 'destination', label: 'Destination', icon: <Server className="w-4 h-4" /> },
    { key: 'reassembled', label: 'Reassembled', icon: <Layers className="w-4 h-4" /> }
  ];

  const getCurrentStageIndex = (pkt: Packet | null) => {
    if (!pkt) return 1;
    if (pkt.status === 'delivered') return 6;
    if (pkt.currentHopIndex === 0) return 1;
    if (pkt.currentHopIndex === 1) return 2;
    if (pkt.currentHopIndex === 2) return 3;
    if (pkt.currentHopIndex === 3) return 4;
    if (pkt.currentHopIndex === 4) return 5;
    return 1;
  };

  const currentStageIdx = getCurrentStageIndex(activePacket);

  return (
    <div className="w-full glass-panel border border-cyan-500/20 rounded-2xl p-4 sm:p-6 my-6 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <GitCommit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold font-display text-slate-100 flex items-center space-x-2">
              <span>Packet Transmission Pipeline Timeline</span>
              {activePacket && (
                <span className="text-xs font-mono-code font-bold text-cyan-400 bg-cyan-500/20 px-2 py-0.5 rounded-full border border-cyan-500/30">
                  Tracking Packet #{activePacket.packetNumber}
                </span>
              )}
            </h3>
            <p className="text-xs text-slate-400">
              Sequential traversal stage from creation to final payload reassembly.
            </p>
          </div>
        </div>

        {/* Active Packet Picker Chips */}
        <div className="flex items-center space-x-1.5 overflow-x-auto max-w-md no-scrollbar">
          <span className="text-xs font-mono-code text-slate-400 shrink-0">Active:</span>
          {packets.slice(0, 6).map((pkt) => (
            <button
              key={pkt.id}
              onClick={() => onSelectPacket(pkt)}
              className={`px-2 py-0.5 rounded text-xs font-mono-code font-bold border transition-all ${
                activePacket?.id === pkt.id
                  ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200 shadow-[0_0_8px_#06b6d4]'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              #{pkt.packetNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Pipeline */}
      <div className="relative py-4 px-2">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 relative z-10">
          {stages.map((stage, idx) => {
            const isCompleted = idx <= currentStageIdx;
            const isCurrent = idx === currentStageIdx;

            return (
              <div
                key={stage.key}
                className={`p-3 rounded-xl border flex flex-col items-center text-center space-y-1.5 transition-all duration-300 ${
                  isCurrent
                    ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.4)] scale-105'
                    : isCompleted
                    ? 'bg-slate-900/90 border-emerald-500/50 text-emerald-300'
                    : 'bg-slate-950/50 border-slate-800/80 text-slate-500'
                }`}
              >
                <div className={`p-2 rounded-lg ${isCurrent ? 'bg-cyan-500/20 text-cyan-300 animate-pulse' : isCompleted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
                  {stage.icon}
                </div>
                <span className="text-xs font-bold font-mono-code">{stage.label}</span>
                <span className="text-[10px] opacity-75">
                  {isCurrent ? 'Current Hop' : isCompleted ? 'Passed' : 'Pending'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
