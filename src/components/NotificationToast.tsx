import React from 'react';
import { 
  Info, 
  AlertTriangle, 
  XCircle, 
  CheckCircle, 
  X 
} from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationToastProps {
  notifications: NotificationItem[];
  onDismiss: (id: string) => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({
  notifications,
  onDismiss
}) => {
  if (notifications.length === 0) return null;

  const getToastIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-rose-400 shrink-0" />;
      default:
        return <Info className="w-4 h-4 text-cyan-400 shrink-0" />;
    }
  };

  const getToastBorder = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/40 bg-slate-950/95 text-emerald-200 shadow-[0_0_15px_rgba(34,197,94,0.2)]';
      case 'warning':
        return 'border-amber-500/40 bg-slate-950/95 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.2)]';
      case 'error':
        return 'border-rose-500/40 bg-slate-950/95 text-rose-200 shadow-[0_0_15px_rgba(239,68,68,0.2)]';
      default:
        return 'border-cyan-500/40 bg-slate-950/95 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.2)]';
    }
  };

  return (
    <div className="fixed top-24 right-4 z-50 flex flex-col space-y-2 max-w-xs sm:max-w-sm pointer-events-none">
      {notifications.slice(0, 4).map((item) => (
        <div
          key={item.id}
          className={`pointer-events-auto p-3 rounded-xl border backdrop-blur-xl flex items-start justify-between space-x-3 text-xs font-mono-code transition-all duration-300 animate-slideInRight ${getToastBorder(
            item.type
          )}`}
        >
          <div className="flex items-start space-x-2.5">
            {getToastIcon(item.type)}
            <div>
              <div className="font-bold text-slate-100">{item.title}</div>
              <div className="text-[11px] text-slate-300 opacity-90 mt-0.5">{item.message}</div>
            </div>
          </div>

          <button
            onClick={() => onDismiss(item.id)}
            className="p-1 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
