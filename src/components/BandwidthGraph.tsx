import React, { useRef, useEffect } from 'react';
import { Activity, TrendingUp } from 'lucide-react';
import { SimulationStats } from '../types';

interface BandwidthGraphProps {
  stats: SimulationStats;
  isSimulating: boolean;
}

export const BandwidthGraph: React.FC<BandwidthGraphProps> = ({ stats, isSimulating }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dataHistoryRef = useRef<Array<{
    time: number;
    bandwidth: number;
    packetRate: number;
    latency: number;
    speed: number;
  }>>([]);

  // Continuously record telemetry data points
  useEffect(() => {
    const maxPoints = 50;
    const interval = setInterval(() => {
      if (!isSimulating) return;

      const history = dataHistoryRef.current;
      const now = Date.now();
      const newPoint = {
        time: now,
        bandwidth: Math.min(100, Math.max(10, stats.currentSpeedMbps * 1.5 + (Math.random() * 15 - 7.5))),
        packetRate: Math.min(60, stats.activeConnections * 4 + Math.random() * 8),
        latency: Math.min(200, stats.averageLatency),
        speed: Math.min(100, stats.currentSpeedMbps)
      };

      history.push(newPoint);
      if (history.length > maxPoints) {
        history.shift();
      }
    }, 400);

    return () => clearInterval(interval);
  }, [isSimulating, stats]);

  // Render Canvas Graph
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const width = (canvas.width = canvas.parentElement?.clientWidth || 600);
      const height = (canvas.height = 180);

      ctx.clearRect(0, 0, width, height);

      const history = dataHistoryRef.current;
      if (history.length < 2) {
        ctx.fillStyle = '#64748b';
        ctx.font = '12px "Fira Code", monospace';
        ctx.fillText('Collecting real-time bandwidth telemetry data...', 20, height / 2);
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // Draw Grid Lines & Values
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      const gridRows = 4;
      for (let i = 0; i <= gridRows; i++) {
        const y = (height / gridRows) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const stepX = width / (history.length - 1);

      // Function to draw line
      const drawLine = (
        getValue: (p: (typeof history)[0]) => number,
        maxVal: number,
        color: string,
        fillGradientColor?: string
      ) => {
        ctx.beginPath();
        history.forEach((point, idx) => {
          const x = idx * stepX;
          const normalized = Math.min(1, Math.max(0, getValue(point) / maxVal));
          const y = height - normalized * (height - 20) - 10;
          if (idx === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });

        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Optional Area Fill
        if (fillGradientColor) {
          ctx.lineTo((history.length - 1) * stepX, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          const gradient = ctx.createLinearGradient(0, 0, 0, height);
          gradient.addColorStop(0, fillGradientColor);
          gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      };

      // Draw Bandwidth (Cyan)
      drawLine((p) => p.bandwidth, 100, '#06b6d4', 'rgba(6, 182, 212, 0.15)');

      // Draw Packet Rate (Green)
      drawLine((p) => p.packetRate, 60, '#22c55e');

      // Draw Latency (Purple)
      drawLine((p) => p.latency, 300, '#a855f7');

      // Draw Speed (Yellow)
      drawLine((p) => p.speed, 100, '#eab308');

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="w-full glass-panel border border-cyan-500/20 rounded-2xl p-4 sm:p-6 my-6 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold font-display text-slate-100">
              Live Bandwidth &amp; Network Traffic Graph
            </h3>
            <p className="text-xs text-slate-400">
              Real-time canvas oscilloscope plotting bandwidth usage, packet rate, latency spikes, and speed.
            </p>
          </div>
        </div>

        {/* Graph Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></span>
            <span className="text-slate-300">Bandwidth %</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#22c55e]"></span>
            <span className="text-slate-300">Packet Rate</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]"></span>
            <span className="text-slate-300">Latency (ms)</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#eab308]"></span>
            <span className="text-slate-300">Speed (Mbps)</span>
          </div>
        </div>
      </div>

      {/* Canvas Plotter */}
      <div className="relative w-full h-[180px] bg-slate-950/90 rounded-xl overflow-hidden border border-slate-800 p-2">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </div>
  );
};
