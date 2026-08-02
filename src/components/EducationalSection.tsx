import React, { useState } from 'react';
import { 
  BookOpen, 
  ChevronDown, 
  ChevronUp, 
  Package, 
  Router, 
  GitCommit, 
  Zap, 
  AlertTriangle, 
  RotateCcw, 
  Layers,
  HelpCircle
} from 'lucide-react';
import { EDUCATIONAL_TOPICS } from '../data/educationalContent';
import { soundEffects } from '../utils/audio';

export const EducationalSection: React.FC = () => {
  const [openTopicId, setOpenTopicId] = useState<string | null>('packet');

  const getTopicIcon = (iconName: string) => {
    switch (iconName) {
      case 'Package':
        return <Package className="w-5 h-5 text-cyan-400" />;
      case 'Router':
        return <Router className="w-5 h-5 text-indigo-400" />;
      case 'GitCommit':
        return <GitCommit className="w-5 h-5 text-sky-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'AlertTriangle':
        return <AlertTriangle className="w-5 h-5 text-rose-400" />;
      case 'RotateCcw':
        return <RotateCcw className="w-5 h-5 text-orange-400" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-emerald-400" />;
      default:
        return <HelpCircle className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div id="about" className="w-full glass-panel border border-cyan-500/20 rounded-2xl p-4 sm:p-6 my-6 shadow-xl space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold font-display text-slate-100">
              Networking Concepts &amp; Architecture Guide
            </h3>
            <p className="text-xs text-slate-400">
              Interactive educational breakdown of packet switching, routing mechanics, latency, and loss handling.
            </p>
          </div>
        </div>

        <span className="text-xs font-mono-code text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
          7 Core Modules
        </span>
      </div>

      {/* Accordion Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EDUCATIONAL_TOPICS.map((topic) => {
          const isOpen = openTopicId === topic.id;

          return (
            <div
              key={topic.id}
              className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-slate-900/90 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <button
                onClick={() => {
                  setOpenTopicId(isOpen ? null : topic.id);
                  soundEffects.playClick();
                }}
                className="w-full p-4 flex items-center justify-between text-left space-x-3"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                    {getTopicIcon(topic.iconName)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-bold text-slate-100 font-display">
                        {topic.title}
                      </h4>
                      <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                        {topic.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {topic.summary}
                    </p>
                  </div>
                </div>

                <div className="text-slate-400">
                  {isOpen ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Accordion Expanded Body */}
              {isOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-800 text-xs text-slate-300 leading-relaxed font-sans animate-fadeIn space-y-2">
                  <p>{topic.content}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
