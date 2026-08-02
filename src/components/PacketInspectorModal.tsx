import React from 'react';
import { 
  X, 
  Package, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  RotateCcw, 
  Cpu, 
  Radio, 
  ArrowRight,
  HardDrive
} from 'lucide-react';
import { Packet } from '../types';

interface PacketInspectorModalProps {
  packet: Packet | null;
  onClose: () => void;
}

export const PacketInspectorModal: React.FC<PacketInspectorModalProps> = ({ packet, onClose }) => {
  if (!packet) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-500/40"><CheckCircle className="w-3.5 h-3.5 mr-1" /> Delivered</span>;
      case 'delayed':
        return <span className="flex items-center text-xs font-bold text-amber-400 bg-amber-500/20 px-2.5 py-1 rounded-full border border-amber-500/40"><Clock className="w-3.5 h-3.5 mr-1" /> Delayed</span>;
      case 'lost':
        return <span className="flex items-center text-xs font-bold text-rose-400 bg-rose-500/20 px-2.5 py-1 rounded-full border border-rose-500/40"><AlertTriangle className="w-3.5 h-3.5 mr-1" /> Lost</span>;
      case 'retransmitting':
        return <span className="flex items-center text-xs font-bold text-orange-400 bg-orange-500/20 px-2.5 py-1 rounded-full border border-orange-500/40"><RotateCcw className="w-3.5 h-3.5 mr-1" /> Retransmitting</span>;
      default:
        return <span className="flex items-center text-xs font-bold text-cyan-400 bg-cyan-500/20 px-2.5 py-1 rounded-full border border-cyan-500/40"><Radio className="w-3.5 h-3.5 mr-1" /> In Transit</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-panel border border-cyan-500/40 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6">
        
        {/* Modal Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div 
              className="p-3 rounded-xl border flex items-center justify-center"
              style={{
                backgroundColor: `${packet.color}20`,
                borderColor: `${packet.color}60`
              }}
            >
              <Package className="w-6 h-6" style={{ color: packet.color }} />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-extrabold font-display text-slate-100">
                  Packet Inspection Summary
                </h3>
                <span className="text-xs font-mono-code font-bold px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300">
                  #{packet.packetNumber}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Detailed header metadata, route traversal parameters, and payload snippet.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-100 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status & Hop Bar */}
        <div className="flex items-center justify-between bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-xs font-mono-code">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Status:</span>
            {getStatusBadge(packet.status)}
          </div>
          <div className="flex items-center space-x-1.5 text-cyan-300">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>Hop Location: <strong className="text-slate-100">{packet.currentHopIndex === 0 ? 'Source' : packet.currentHopIndex === 4 ? 'Destination Server' : `Router ${packet.currentHopIndex}`}</strong></span>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono-code">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 block text-[10px]">PROTOCOL</span>
            <span className="text-cyan-400 font-bold text-sm uppercase">{packet.protocol}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 block text-[10px]">PACKET SIZE</span>
            <span className="text-slate-200 font-bold text-sm">{packet.sizeBytes} Bytes</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 block text-[10px]">CURRENT LATENCY</span>
            <span className="text-amber-400 font-bold text-sm">{packet.latencyMs} ms</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 block text-[10px]">TRANSMISSION TIME</span>
            <span className="text-emerald-400 font-bold text-sm">{packet.transmissionTimeMs} ms</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 block text-[10px]">RETRANSMISSIONS</span>
            <span className="text-orange-400 font-bold text-sm">{packet.retransmissionCount}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 block text-[10px]">TIMESTAMP</span>
            <span className="text-slate-300 font-semibold text-xs">
              {new Date(packet.creationTimestamp).toLocaleTimeString()}
            </span>
          </div>
        </div>

        {/* Source & Destination Details */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs font-mono-code space-y-2">
          <div className="flex items-center justify-between text-slate-300">
            <div>
              <span className="text-[10px] text-slate-500 block">SOURCE ADDRESS</span>
              <span className="text-cyan-400 font-bold">{packet.sourceDevice}</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-600" />
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block">DESTINATION ADDRESS</span>
              <span className="text-emerald-400 font-bold">{packet.destinationDevice}</span>
            </div>
          </div>
        </div>

        {/* Payload Snippet Preview */}
        <div className="space-y-1.5">
          <span className="text-xs font-bold font-mono-code text-slate-400 uppercase flex items-center space-x-1.5">
            <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
            <span>Encapsulated Data Payload</span>
          </span>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono-code text-xs text-emerald-400 overflow-x-auto">
            <code>{packet.payload}</code>
          </div>
        </div>

        {/* Close Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-display shadow-[0_0_15px_#06b6d4] transition-all"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
