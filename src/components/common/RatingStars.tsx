import { Star } from 'lucide-react';
import { cn } from '../../utils/cn';

export function RatingStars({
  value,
  onChange,
  size = 16,
  className,
}: {
  value: number;
  onChange?: (v: number) => void;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(value);
        const StarIcon = (
          <Star
            size={size}
            className={cn(
              'shrink-0',
              filled ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
            )}
          />
        );
        return onChange ? (
          <button
            key={star}
            type="button"
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            onClick={() => onChange(star)}
            className="transition-transform hover:scale-110"
          >
            {StarIcon}
          </button>
        ) : (
          <span key={star}>{StarIcon}</span>
        );
      })}
    </div>
  );
}

export function RatingScore({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-700">
      <Star size={14} className="fill-amber-400 text-amber-400" />
      <span className="font-semibold text-slate-900">{value.toFixed(1)}</span>
      {count != null && <span className="text-slate-500">({count})</span>}
    </span>
  );
}
