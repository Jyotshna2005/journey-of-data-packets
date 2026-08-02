import React from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Shuffle, 
  Plus, 
  Trash2, 
  BarChart3, 
  Zap, 
  Gauge, 
  Sliders,
  Activity,
  Layers
} from 'lucide-react';
import { NetworkMode, NetworkModeConfig } from '../types';
import { NETWORK_MODES } from '../data/networkModes';
import { soundEffects } from '../utils/audio';

interface ControlPanelProps {
  isSimulating: boolean;
  onToggleSimulate: () => void;
  onRestart: () => void;
  onRandomizeNetwork: () => void;
  onAddPacket: () => void;
  onRemovePacket: () => void;
  onResetStats: () => void;
  autoSpawn: boolean;
  onToggleAutoSpawn: () => void;
  speedMultiplier: number;
  onChangeSpeed: (speed: number) => void;
  currentMode: NetworkMode;
  onChangeMode: (mode: NetworkMode) => void;
  trafficLevel: 'Low' | 'Medium' | 'High' | 'Congested';
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  isSimulating,
  onToggleSimulate,
  onRestart,
  onRandomizeNetwork,
  onAddPacket,
  onRemovePacket,
  onResetStats,
  autoSpawn,
  onToggleAutoSpawn,
  speedMultiplier,
  onChangeSpeed,
  currentMode,
  onChangeMode,
  trafficLevel
}) => {
  const modesList: NetworkModeConfig[] = Object.values(NETWORK_MODES);

  const getTrafficColor = (level: string) => {
    switch (level) {
      case 'Low':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'Medium':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'High':
        return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      case 'Congested':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      default:
        return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
    }
  };

  return (
    <div id="controls" className="w-full glass-panel border border-cyan-500/20 rounded-2xl p-4 sm:p-6 my-6 shadow-xl space-y-6">
      
      {/* Panel Top Header & Traffic Badge */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold font-display text-slate-100">
              Simulation Control Center
            </h3>
            <p className="text-xs text-slate-400">
              Adjust physics, execution speed, network presets, and traffic parameters.
            </p>
          </div>
        </div>

        {/* Live Traffic Indicator */}
        <div className="flex items-center space-x-2 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
          <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-slate-400 font-mono-code">Traffic Load:</span>
          <span className={`px-2.5 py-0.5 rounded-full font-bold font-mono-code border ${getTrafficColor(trafficLevel)}`}>
            {trafficLevel}
          </span>
        </div>
      </div>

      {/* Network Mode Presets Selector */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase font-mono-code text-cyan-400 tracking-wider flex items-center space-x-1.5">
          <Gauge className="w-3.5 h-3.5" />
          <span>Select Network Environment Mode</span>
        </label>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {modesList.map((mode) => {
            const isActive = currentMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => {
                  onChangeMode(mode.id);
                  soundEffects.playClick();
                }}
                className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between space-y-1 relative overflow-hidden ${
                  isActive
                    ? 'bg-slate-900 border-cyan-400 text-slate-100 shadow-[0_0_15px_rgba(6,182,212,0.3)] ring-1 ring-cyan-400'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold font-display tracking-tight text-slate-200">
                    {mode.name}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: mode.color }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 line-clamp-2 leading-snug">
                  {mode.description}
                </p>
                <div className="text-[9px] font-mono-code text-cyan-400 pt-1 border-t border-slate-800/80">
                  Latency: {mode.minLatency}-{mode.maxLatency} ms
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Speed Controller & Main Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-slate-800">
        
        {/* Speed Slider */}
        <div className="space-y-2 flex flex-col justify-center">
          <div className="flex items-center justify-between text-xs font-mono-code">
            <span className="text-slate-300 font-bold flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Packet Speed Controller</span>
            </span>
            <span className="text-cyan-400 font-extrabold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
              {speedMultiplier.toFixed(1)}x
            </span>
          </div>
          <input
            type="range"
            min="0.5"
            max="5.0"
            step="0.1"
            value={speedMultiplier}
            onChange={(e) => onChangeSpeed(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400 border border-slate-800"
          />
          <div className="flex justify-between text-[10px] font-mono-code text-slate-500">
            <span>0.5x (Slow Motion)</span>
            <span>2.5x</span>
            <span>5.0x (Hyper Speed)</span>
          </div>
        </div>

        {/* Primary Controls (Play, Pause, Restart, Auto) */}
        <div className="md:col-span-2 flex flex-wrap items-center gap-2.5 justify-start md:justify-end">
          
          {/* Play / Pause Toggle */}
          <button
            onClick={() => {
              onToggleSimulate();
              soundEffects.playClick();
            }}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs font-display transition-all shadow-lg border ${
              isSimulating
                ? 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-500/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                : 'bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(34,197,94,0.2)]'
            }`}
          >
            {isSimulating ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause Simulation</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Resume Simulation</span>
              </>
            )}
          </button>

          {/* Auto Spawn Toggle */}
          <button
            onClick={() => {
              onToggleAutoSpawn();
              soundEffects.playClick();
            }}
            className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-xl font-semibold text-xs font-mono-code transition-all border ${
              autoSpawn
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.2)]'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${autoSpawn ? 'text-cyan-400 animate-bounce' : ''}`} />
            <span>Auto Packet Stream</span>
          </button>

          {/* Add Manual Packet */}
          <button
            onClick={() => {
              onAddPacket();
              soundEffects.playSpawn();
            }}
            className="flex items-center space-x-1.5 px-3 py-2.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 font-semibold text-xs transition-all"
            title="Inject a new custom packet from source"
          >
            <Plus className="w-4 h-4" />
            <span>Add Packet</span>
          </button>

          {/* Remove Packet */}
          <button
            onClick={() => {
              onRemovePacket();
              soundEffects.playClick();
            }}
            className="flex items-center space-x-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold text-xs transition-all"
            title="Remove oldest active packet"
          >
            <Trash2 className="w-4 h-4 text-slate-400" />
            <span>Remove</span>
          </button>

          {/* Randomize Network Parameters */}
          <button
            onClick={() => {
              onRandomizeNetwork();
              soundEffects.playClick();
            }}
            className="flex items-center space-x-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold text-xs transition-all"
            title="Randomize router response delays & network conditions"
          >
            <Shuffle className="w-4 h-4 text-purple-400" />
            <span>Randomize</span>
          </button>

          {/* Restart Entire Simulation */}
          <button
            onClick={() => {
              onRestart();
              soundEffects.playClick();
            }}
            className="flex items-center space-x-1.5 px-3 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 font-semibold text-xs transition-all"
            title="Completely reset simulation state"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart</span>
          </button>

          {/* Reset Stats */}
          <button
            onClick={() => {
              onResetStats();
              soundEffects.playClick();
            }}
            className="flex items-center space-x-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 font-semibold text-xs transition-all"
            title="Clear all counters and reset analytics"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Reset Stats</span>
          </button>
        </div>
      </div>
    </div>
  );
};
