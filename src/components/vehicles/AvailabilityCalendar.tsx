import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import { isRentedOn } from '../../utils';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}
function toKey(y: number, m: number, d: number) {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

export function AvailabilityCalendar({
  vehicleId,
  selected,
  onSelect,
  onClear,
}: {
  vehicleId: string;
  selected: { from?: string; to?: string };
  onSelect: (from: string, to?: string) => void;
  onClear: () => void;
}) {
  const today = new Date();
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });

  const first = new Date(view.year, view.month, 1);
  const startWeekday = first.getDay();
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const cells: (string | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(toKey(view.year, view.month, d));

  const isPast = (key: string) => new Date(key) < new Date(today.toDateString());
  const isRented = (key: string) => isRentedOn(vehicleId, key);

  function prev() {
    setView((v) => {
      const m = v.month - 1;
      return m < 0 ? { year: v.year - 1, month: 11 } : { ...v, month: m };
    });
  }
  function next() {
    setView((v) => {
      const m = v.month + 1;
      return m > 11 ? { year: v.year + 1, month: 0 } : { ...v, month: m };
    });
  }

  const monthName = first.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <button
          onClick={prev}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          aria-label="Previous month"
        >
          <ChevronLeft size={18} />
        </button>
        <p className="text-sm font-bold text-slate-900">{monthName}</p>
        <button
          onClick={next}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          aria-label="Next month"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1 text-[11px] font-bold uppercase text-slate-400">
            {d}
          </div>
        ))}
        {cells.map((key, i) =>
          key == null ? (
            <div key={`blank-${i}`} />
          ) : (
            <button
              key={key}
              disabled={isPast(key) || isRented(key)}
              onClick={() =>
                selected.from && !selected.to
                  ? onSelect(selected.from, key)
                  : onSelect(key)
              }
              onDoubleClick={onClear}
              title={isRented(key) ? 'Rented' : 'Available'}
              className={cn(
                'relative flex h-9 items-center justify-center rounded-lg text-sm font-medium transition',
                isPast(key)
                  ? 'text-slate-300'
                  : isRented(key)
                    ? 'cursor-not-allowed bg-red-50 text-red-400 line-through'
                    : selected.from === key || selected.to === key
                      ? 'bg-brand-600 text-white shadow'
                      : 'text-slate-700 hover:bg-brand-50'
              )}
            >
              {Number(key.slice(8))}
            </button>
          )
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-red-100 ring-1 ring-red-300" /> Rented
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-brand-600" /> Selected
          </span>
        </div>
        <button
          onClick={onClear}
          className="text-xs font-semibold text-brand-600 hover:text-brand-700"
        >
          Clear dates
        </button>
      </div>
    </div>
  );
}
