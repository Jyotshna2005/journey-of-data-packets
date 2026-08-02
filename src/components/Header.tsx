import React, { useState } from 'react';
import { 
  Network, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Maximize2, 
  Minimize2, 
  Menu, 
  X,
  Clock,
  Activity
} from 'lucide-react';
import { soundEffects } from '../utils/audio';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isSimulating: boolean;
  elapsedSeconds: number;
}

export const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  onToggleTheme,
  isFullscreen,
  onToggleFullscreen,
  isMuted,
  onToggleMute,
  isSimulating,
  elapsedSeconds
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const navLinks = [
    { label: 'Simulation', href: '#simulation' },
    { label: 'Controls & Modes', href: '#controls' },
    { label: 'Analytics', href: '#analytics' },
    { label: 'About Networking', href: '#about' },
    { label: 'Features', href: '#features' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-cyan-500/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="relative p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 neon-glow-cyan animate-pulse">
              <Network className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                  Journey of Data Packets
                </h1>
                <span className="hidden sm:inline-block text-[10px] font-mono-code font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Sim v2.6
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Visualize how data moves through a network from one device to another.
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-slate-300 hover:text-cyan-400 transition-colors duration-200 py-1 group"
                onClick={() => soundEffects.playClick()}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full rounded-full shadow-[0_0_8px_#06b6d4]"></span>
              </a>
            ))}
          </nav>

          {/* Controls & Status Bar */}
          <div className="flex items-center space-x-3">
            {/* Live Timer & Status */}
            <div className="hidden sm:flex items-center space-x-2 bg-slate-900/80 border border-cyan-500/30 px-3 py-1.5 rounded-lg text-xs font-mono-code">
              <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-slate-300">{isSimulating ? 'LIVE' : 'PAUSED'}</span>
              <span className="text-slate-600">|</span>
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-cyan-400 font-bold">{formatTime(elapsedSeconds)}</span>
            </div>

            {/* Mute Toggle */}
            <button
              onClick={() => {
                onToggleMute();
                soundEffects.playClick();
              }}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-cyan-400 transition-all"
              title={isMuted ? "Unmute Sound Effects" : "Mute Sound Effects"}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => {
                onToggleTheme();
                soundEffects.playClick();
              }}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-amber-400 transition-all"
              title={isDarkMode ? "Switch to Light Theme" : "Switch to Dark Theme"}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={() => {
                onToggleFullscreen();
                soundEffects.playClick();
              }}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-cyan-400 transition-all hidden sm:block"
              title="Toggle Fullscreen Mode"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-400 lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-cyan-500/20 px-4 pt-2 pb-4 space-y-2 backdrop-blur-xl animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono-code">
            <span>Sim Status: {isSimulating ? 'Running' : 'Paused'}</span>
            <span>Uptime: {formatTime(elapsedSeconds)}</span>
          </div>
        </div>
      )}
    </header>
  );
};
