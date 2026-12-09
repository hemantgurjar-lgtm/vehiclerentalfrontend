import { MessageSquare } from 'lucide-react';
import type { Review } from '../../types';
import { formatDate, initials } from '../../utils';
import { RatingStars } from '../common/RatingStars';
import { EmptyState } from '../common/EmptyState';

export function ReviewsList({
  reviews,
  emptyLabel = 'No reviews yet — be the first to rate this vehicle.',
}: {
  reviews: Review[];
  emptyLabel?: string;
}) {
  if (reviews.length === 0) {
    return <EmptyState icon={<MessageSquare size={22} />} title="No reviews yet" description={emptyLabel} />;
  }
  return (
    <div className="space-y-4">
      {reviews.map((r) => (
        <div
          key={r.id}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                {initials(r.customerName)}
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">{r.customerName}</p>
                <p className="text-xs text-slate-500">{formatDate(r.createdAt)}</p>
              </div>
            </div>
            <RatingStars value={r.rating} size={15} />
          </div>
          <h4 className="mt-4 text-sm font-bold text-slate-900">{r.title}</h4>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{r.body}</p>
        </div>
      ))}
    </div>
  );
}
