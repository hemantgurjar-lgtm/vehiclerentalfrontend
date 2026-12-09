import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import { resolveIcon } from '../../utils/icons';

export function StatCard({
  label,
  value,
  delta,
  icon,
  iconClass,
}: {
  label: string;
  value: string;
  delta?: number;
  /** Either a Lucide component or an icon name from the data registry. */
  icon: LucideIcon | string;
  iconClass?: string;
}) {
  const Icon = (typeof icon === 'string' ? resolveIcon(icon) : icon) as LucideIcon;
  const up = (delta ?? 0) >= 0;
  return (
    <div className="card-lift rounded-2xl border border-slate-100 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        <div
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-xl',
            iconClass ?? 'bg-brand-50 text-brand-600'
          )}
        >
          <Icon size={22} />
        </div>
      </div>
      {delta !== undefined && (
        <p
          className={cn(
            'mt-3 inline-flex items-center gap-1 text-sm font-medium',
            up ? 'text-emerald-600' : 'text-red-600'
          )}
        >
          {up ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
          {up ? '+' : ''}
          {delta}%
          <span className="font-normal text-slate-400">vs last month</span>
        </p>
      )}
    </div>
  );
}
