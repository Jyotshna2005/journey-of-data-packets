import React from 'react';
import { Network, Heart, Shield, Code, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="relative mt-16 pt-10 pb-8 border-t border-cyan-500/20 glass-panel backdrop-blur-xl">
      
      {/* Glowing Divider Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#06b6d4]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Branding */}
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.3)]">
              <Network className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold font-display bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                Journey of Data Packets
              </h3>
              <p className="text-xs text-slate-400">
                Cyberpunk Interactive Network Packet Simulator
              </p>
            </div>
          </div>

          {/* Developer Credit */}
          <div className="p-3 px-5 rounded-2xl glass-panel border border-cyan-500/30 text-xs sm:text-sm font-display shadow-lg transition-all hover:scale-105">
            <span className="text-slate-400">Developed by </span>
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-emerald-400 hover:text-cyan-300 transition-all cursor-pointer shadow-[0_0_10px_#06b6d4]">
              Jyothsnarani Sahoo
            </span>
          </div>

          {/* Tag Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono-code text-slate-400">
            <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400">
              Responsive Design
            </span>
            <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-purple-400">
              Cyberpunk UI
            </span>
            <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400">
              Networking Simulator
            </span>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono-code space-y-2 sm:space-y-0">
          <div>
            &copy; 2026 Journey of Data Packets. All rights reserved.
          </div>
          <div className="flex items-center space-x-1">
            <span>Built with HTML5, CSS3 &amp; JavaScript</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400 inline ml-1" />
          </div>
        </div>
      </div>
    </footer>
  );
};
