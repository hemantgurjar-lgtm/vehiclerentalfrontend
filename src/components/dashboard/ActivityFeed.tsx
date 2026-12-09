import {
  Calendar,
  Car,
  CircleDollarSign,
  Star,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import type { ActivityItem } from '../../types';
import { timeAgo } from '../../utils';
import { cn } from '../../utils/cn';

const KIND: Record<ActivityItem['kind'], { icon: LucideIcon; class: string }> = {
  booking: { icon: Calendar, class: 'bg-brand-50 text-brand-600' },
  vehicle: { icon: Car, class: 'bg-violet-50 text-violet-600' },
  payment: { icon: CircleDollarSign, class: 'bg-emerald-50 text-emerald-600' },
  review: { icon: Star, class: 'bg-amber-50 text-amber-600' },
  user: { icon: UserRound, class: 'bg-sky-50 text-sky-600' },
};

export function ActivityFeed({
  items,
  title = 'Recent activity',
}: {
  items: ActivityItem[];
  title?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
      </div>
      <ul className="divide-y divide-slate-100">
        {items.map((a) => {
          const cfg = KIND[a.kind];
          const Icon = cfg.icon;
          return (
            <li key={a.id} className="flex gap-3 px-5 py-3.5">
              <span
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                  cfg.class
                )}
              >
                <Icon size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">{a.title}</p>
                <p className="truncate text-xs text-slate-500">{a.detail}</p>
              </div>
              <span className="shrink-0 text-xs text-slate-400">{timeAgo(a.time)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
