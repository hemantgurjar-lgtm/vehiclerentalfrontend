import { LayoutDashboard, CalendarDays, Car, Star, TrendingUp } from 'lucide-react';
import { DashboardLayout, type DashboardNavItem } from '../../components/layout/DashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { StatCard } from '../../components/common/StatCard';
import { ActivityFeed } from '../../components/dashboard/ActivityFeed';
import { Card, CardHeader } from '../../components/common/Card';
import { DataTable, type Column } from '../../components/dashboard/DataTable';
import { StatusBadge, VehicleStatusPill } from '../../components/booking/StatusBadge';
import {
  DonutChart,
  RankingBars,
  RevenueTrendChart,
} from '../../components/dashboard/Charts';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { useVehicles } from '../../context/VehicleContext';
import {
  OWNER_ACTIVITY,
  OWNER_EARNINGS,
  OWNER_STATS,
  OWNER_VEHICLE_SPLIT,
  TOP_VEHICLES_RANKING,
} from '../../data/dashboard';
import { formatCurrency, formatMonth, todayISO } from '../../utils';
import type { Booking, Vehicle } from '../../types';

const NAV: DashboardNavItem[] = [
  { to: '/owner/dashboard', label: 'Overview', icon: <LayoutDashboard size={18} />, end: true },
  { to: '/owner/dashboard', label: 'Bookings', icon: <CalendarDays size={18} /> },
  { to: '/owner/dashboard', label: 'Vehicles', icon: <Car size={18} /> },
];

export function OwnerDashboard() {
  return (
    <DashboardLayout accent="owner" roleLabel="Owner" nav={NAV}>
      <OwnerDashboardBody />
    </DashboardLayout>
  );
}

function OwnerDashboardBody() {
  const { user } = useAuth();
  const { byOwner } = useBookings();
  const { forOwner } = useVehicles();

  // Demo mapping: the seeded owner account manages the "o1" fleet so the
  // dashboard shows live data. Phase 4 ties this to the real user.
  const DEMO_OWNER_ID = 'o1';
  const fleet = forOwner(DEMO_OWNER_ID);
  const ownerBookings = byOwner(DEMO_OWNER_ID);
  const active = ownerBookings.filter((b) => b.status === 'active');
  const today = todayISO();
  const upcoming = ownerBookings.filter(
    (b) => b.status === 'confirmed' && b.pickupDate >= today
  );

  const fleetColumns: Column<Vehicle>[] = [
    {
      key: 'vehicle',
      header: 'Vehicle',
      render: (v) => (
        <div className="flex items-center gap-3">
          <img src={v.image} alt={v.name} className="h-10 w-14 rounded-lg object-cover" />
          <div>
            <p className="font-bold text-slate-900">{v.name}</p>
            <p className="text-xs text-slate-500">{v.location}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Rate / day',
      align: 'right',
      render: (v) => (
        <span className="font-semibold text-slate-900">
          {formatCurrency(v.pricePerDay)}
        </span>
      ),
    },
    {
      key: 'rating',
      header: 'Rating',
      align: 'center',
      render: (v) => (
        <span className="inline-flex items-center gap-1 text-sm text-slate-700">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          {v.rating}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'center',
      render: (v) => <VehicleStatusPill vehicle={v} />,
    },
  ];

  const bookingColumns: Column<Booking>[] = [
    {
      key: 'vehicle',
      header: 'Vehicle',
      render: (b) => (
        <div>
          <p className="font-bold text-slate-900">{b.vehicle.name}</p>
          <p className="text-xs text-slate-500">Ref {b.id.toUpperCase()}</p>
        </div>
      ),
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (b) => <p className="text-slate-700">{b.customerName}</p>,
    },
    {
      key: 'dates',
      header: 'Pickup',
      render: (b) => (
        <p className="text-slate-700">
          {formatMonth(b.pickupDate)} · {b.days} days
        </p>
      ),
    },
    {
      key: 'amount',
      header: 'Your share',
      align: 'right',
      render: (b) => (
        <span className="font-semibold text-slate-900">
          {formatCurrency(Math.round(b.charges.base * 0.7))}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'center',
      render: (b) => <StatusBadge status={b.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${user?.businessName ?? user?.name ?? 'Owner'} · Overview`}
        description="Earnings, occupancy, and what's coming down the pipeline."
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {OWNER_STATS.map((s) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            delta={s.delta}
            icon={s.icon}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <TrendingUp size={17} className="text-brand-600" /> Earnings trend
              </span>
            }
            subtitle="Your cut of rental revenue over the last 6 months."
          />
          <RevenueTrendChart data={OWNER_EARNINGS} />
        </Card>
        <Card>
          <CardHeader
            title={<span className="flex items-center gap-2"><Car size={17} className="text-accent-500" /> Fleet mix</span>}
            subtitle="Share of bookings by vehicle."
          />
          <DonutChart data={OWNER_VEHICLE_SPLIT} />
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader title="Top vehicles" subtitle="By booking share." />
          <RankingBars data={TOP_VEHICLES_RANKING} />
        </Card>
        <Card padded={false}>
          <div className="px-5 pt-5">
            <h3 className="text-base font-bold text-slate-900">Recent activity</h3>
          </div>
          <ActivityFeed items={OWNER_ACTIVITY} title="" />
        </Card>
        <Card padded={false}>
          <CardHeader
            title="Upcoming pickups"
            subtitle={`${upcoming.length} confirmed · ${active.length} active now`}
          />
          <div className="px-5 pb-5">
            {upcoming.length === 0 ? (
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                No confirmed pickups scheduled. New booking requests will appear here.
              </p>
            ) : (
              <ul className="space-y-3">
                {upcoming.map((b) => (
                  <li key={b.id} className="flex items-center gap-3">
                    <img
                      src={b.vehicle.image}
                      alt={b.vehicle.name}
                      className="h-10 w-14 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {b.vehicle.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatMonth(b.pickupDate)} · {b.customerName}
                      </p>
                    </div>
                    <StatusBadge status={b.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      {/* Fleet table */}
      <div>
        <h3 className="mb-3 text-base font-bold text-slate-900">Your vehicles</h3>
        <DataTable columns={fleetColumns} rows={fleet} keyFor={(v) => v.id} />
      </div>

      {/* Bookings table */}
      <div>
        <h3 className="mb-3 text-base font-bold text-slate-900">Vehicle bookings</h3>
        <DataTable
          columns={bookingColumns}
          rows={ownerBookings}
          keyFor={(b) => b.id}
          emptyLabel="No bookings for your vehicles yet."
        />
      </div>

      <p className="text-xs text-slate-400">
        Demo data: this view is wired to the seeded owner fleet so you can explore the
        dashboard before the backend lands.
      </p>
    </div>
  );
}
