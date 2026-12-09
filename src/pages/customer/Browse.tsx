import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Car, Search, SlidersHorizontal } from 'lucide-react';
import {
  getVehicles,
  type VehicleFilters as Filters,
} from '../../services/vehicles';
import type { VehicleCategory } from '../../types';
import { VehicleCard } from '../../components/vehicles/VehicleCard';
import { VehicleFiltersPanel } from '../../components/vehicles/VehicleFilters';
import { SearchBar } from '../../components/vehicles/SearchBar';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { LoadingBlock } from '../../components/common/Spinner';
import { cn } from '../../utils/cn';

const EMPTY_FILTERS: Filters = {};

type Tab = 'all' | VehicleCategory;

const TABS: { key: Tab; label: string; icon: typeof Car }[] = [
  { key: 'all', label: 'All vehicles', icon: Car },
  { key: 'car', label: 'Cars', icon: Car },
  { key: 'bike', label: 'Bikes', icon: Car },
];

export function Browse({ initialCategory }: { initialCategory?: VehicleCategory }) {
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);

  // Seed the filter state from URL query params so the hero SearchBar
  // deep-links into the right results.
  const [filters, setFilters] = useState<Filters>(() => {
    const f: Filters = {
      search: params.get('q') ?? undefined,
      location: params.get('location') ?? undefined,
      category: (params.get('category') as VehicleCategory | null) ?? initialCategory,
      sortBy: undefined,
    };
    return f;
  });

  const [showFilters, setShowFilters] = useState(false);

  const category = filters.category;

  // Simulate an async fetch for a realistic loading state (Phase 4: real call).
  useEffect(() => {
    setLoading(true);
    const t = window.setTimeout(() => setLoading(false), 350);
    return () => window.clearTimeout(t);
  }, [filters]);

  // Reflect active query-ish filters back to the URL so links stay shareable.
  useEffect(() => {
    const p = new URLSearchParams();
    if (filters.search) p.set('q', filters.search);
    if (filters.location) p.set('location', filters.location);
    if (filters.category) p.set('category', filters.category);
    setParams(p, { replace: true });
  }, [filters.search, filters.location, filters.category, setParams]);

  const results = useMemo(
    () =>
      getVehicles({
        ...filters,
        category: category,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filters, category]
  );

  function patch(p: Partial<Filters>) {
    setFilters((prev) => ({ ...prev, ...p }));
  }

  function reset() {
    setFilters(EMPTY_FILTERS);
  }

  const activeCount =
    (filters.search ? 1 : 0) +
    (filters.location ? 1 : 0) +
    (filters.type ? 1 : 0) +
    (filters.fuel ? 1 : 0) +
    (filters.transmission ? 1 : 0) +
    (filters.minPrice != null ? 1 : 0) +
    (filters.maxPrice != null ? 1 : 0);

  return (
    <div className="bg-slate-50">
      {/* Header band */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {category === 'car'
              ? 'Browse cars'
              : category === 'bike'
                ? 'Browse bikes'
                : 'Browse vehicles'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Transparent pricing · Instant confirmation · No hidden fees
          </p>
          <div className="mt-5 max-w-3xl">
            <SearchBar />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Tabs + mobile filter toggle */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {TABS.map((t) => {
              const active = t.key === category;
              const Icon = t.icon;
              return (
                <button
                  key={t.key}
                  onClick={() => patch({ category: t.key === 'all' ? undefined : t.key })}
                  className={cn(
                    'flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition',
                    active
                      ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/25'
                      : 'bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-50'
                  )}
                >
                  <Icon size={16} />
                  {t.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setShowFilters((s) => !s)}
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 lg:hidden"
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-xs text-white">
                {activeCount}
              </span>
            )}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* Sidebar filters */}
          <aside className={cn('lg:block', showFilters ? 'block' : 'hidden')}>
            <div className="sticky top-24">
              <VehicleFiltersPanel value={filters} category={category} onChange={patch} onReset={reset} />
            </div>
          </aside>

          {/* Results */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-600">
                <b className="text-slate-900">{loading ? '…' : results.length}</b>{' '}
                vehicles found
              </p>
            </div>

            {loading ? (
              <LoadingBlock label="Loading vehicles…" />
            ) : results.length === 0 ? (
              <EmptyState
                icon={<Search size={24} />}
                title="No vehicles match your filters"
                description="Try widening your price range, clearing a filter, or searching in another location."
                action={
                  <Button onClick={reset} leftIcon={<SlidersHorizontal size={16} />}>
                    Clear filters
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((v) => (
                  <VehicleCard key={v.id} vehicle={v} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
