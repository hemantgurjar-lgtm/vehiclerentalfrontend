import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useNotifications, type ToastVariant } from '../../context/NotificationContext';
import { cn } from '../../utils/cn';

const CONFIG: Record<
  ToastVariant,
  { icon: typeof Info; ring: string; bar: string }
> = {
  success: {
    icon: CheckCircle2,
    ring: 'ring-emerald-500/20 text-emerald-600',
    bar: 'bg-emerald-500',
  },
  error: { icon: AlertCircle, ring: 'ring-red-500/20 text-red-600', bar: 'bg-red-500' },
  warning: {
    icon: AlertTriangle,
    ring: 'ring-amber-500/20 text-amber-600',
    bar: 'bg-amber-500',
  },
  info: { icon: Info, ring: 'ring-sky-500/20 text-sky-600', bar: 'bg-sky-500' },
};

export function Toaster() {
  const { toasts, dismiss } = useNotifications();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2.5 p-4 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:items-end"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const cfg = CONFIG[t.variant];
        const Icon = cfg.icon;
        return (
          <div
            key={t.id}
            className={cn(
              'pointer-events-auto flex w-full max-w-sm items-center gap-3 overflow-hidden rounded-xl bg-white p-3.5 pr-2 shadow-lg ring-1',
              cfg.ring
            )}
            role="status"
          >
            <span
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset',
                cfg.ring
              )}
            >
              <Icon size={19} />
            </span>
            <p className="flex-1 text-sm font-medium text-slate-800">{t.message}</p>
            <button
              onClick={() => dismiss(t.id)}
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
