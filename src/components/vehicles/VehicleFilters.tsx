import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Input, Select } from '../common/input';
import { Button } from '../common/Button';
import {
  CAR_TYPES,
  BIKE_TYPES,
  LOCATIONS,
} from '../../data/vehicles';
import type { VehicleCategory } from '../../types';
import type { VehicleFilters as Filters } from '../../services/vehicles';

const FUELS = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG', 'LPG'];

export function VehicleFiltersPanel({
  value,
  category,
  onChange,
  onReset,
}: {
  value: Filters;
  category?: VehicleCategory;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
}) {
  const types = category === 'bike' ? BIKE_TYPES : category ? CAR_TYPES : [...CAR_TYPES, ...BIKE_TYPES];
  const hasActive =
    value.search ||
    value.location ||
    value.type ||
    value.fuel ||
    value.transmission ||
    value.minPrice != null ||
    value.maxPrice != null ||
    value.sortBy;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <SlidersHorizontal size={16} /> Refine search
        </h3>
        {hasActive && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
          >
            <RotateCcw size={12} /> Reset
          </button>
        )}
      </div>

      <div className="grid gap-4">
        <Input
          id="search"
          placeholder="Search by name, make, or type…"
          value={value.search ?? ''}
          onChange={(e) => onChange({ search: e.target.value })}
        />

        <div className="grid grid-cols-2 gap-3">
          <Select
            id="location"
            value={value.location ?? ''}
            onChange={(e) => onChange({ location: e.target.value || undefined })}
          >
            <option value="">All locations</option>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>

          <Select
            id="type"
            value={value.type ?? ''}
            onChange={(e) => onChange({ type: e.target.value || undefined })}
          >
            <option value="">All types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>

          <Select
            id="fuel"
            value={value.fuel ?? ''}
            onChange={(e) => onChange({ fuel: e.target.value || undefined })}
          >
            <option value="">Any fuel</option>
            {FUELS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </Select>

          <Select
            id="transmission"
            value={value.transmission ?? ''}
            onChange={(e) => onChange({ transmission: e.target.value || undefined })}
          >
            <option value="">Any gearbox</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </Select>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Price per day
          </p>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={0}
              placeholder="Min"
              value={value.minPrice ?? ''}
              onChange={(e) =>
                onChange({
                  minPrice: e.target.value ? Number(e.target.value) : undefined,
                })
              }
            />
            <span className="text-slate-400">—</span>
            <Input
              type="number"
              min={0}
              placeholder="Max"
              value={value.maxPrice ?? ''}
              onChange={(e) =>
                onChange({
                  maxPrice: e.target.value ? Number(e.target.value) : undefined,
                })
              }
            />
          </div>
        </div>

        <Select
          id="sort"
          label="Sort by"
          value={value.sortBy ?? 'relevance'}
          onChange={(e) =>
            onChange({
              sortBy: e.target.value as NonNullable<Filters['sortBy']>,
            })
          }
        >
          <option value="relevance">Nearest to me</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="newest">Newest model</option>
        </Select>

        <Button
          variant="secondary"
          size="sm"
          className="w-full"
          onClick={onReset}
        >
          Clear all filters
        </Button>
      </div>
    </div>
  );
}
