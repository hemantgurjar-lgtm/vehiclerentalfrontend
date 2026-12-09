import { LayoutDashboard, TrendingUp, Users } from 'lucide-react';
import { DashboardLayout, type DashboardNavItem } from '../../components/layout/DashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { StatCard } from '../../components/common/StatCard';
import { ActivityFeed } from '../../components/dashboard/ActivityFeed';
import { Card, CardHeader } from '../../components/common/Card';
import { DataTable, type Column } from '../../components/dashboard/DataTable';
import {
  DonutChart,
  RankingBars,
  RevenueTrendChart,
} from '../../components/dashboard/Charts';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import {
  ADMIN_ACTIVITY,
  ADMIN_STATS,
  BOOKINGS_BY_CATEGORY,
  REVENUE_TREND,
} from '../../data/dashboard';
import { customers, owners, userById } from '../../data/users';
import { getVehicles } from '../../services/vehicles';
import { formatCurrency } from '../../utils';
import { Badge } from '../../components/common/Badge';
import type { Vehicle } from '../../types';

const NAV: DashboardNavItem[] = [
  { to: '/admin/dashboard', label: 'Overview', icon: <LayoutDashboard size={18} />, end: true },
  { to: '/admin/dashboard', label: 'Fleet', icon: <TrendingUp size={18} /> },
  { to: '/admin/dashboard', label: 'Users', icon: <Users size={18} /> },
];

export function AdminDashboard() {
  return (
    <DashboardLayout accent="admin" roleLabel="Admin" nav={NAV}>
      <AdminDashboardBody />
    </DashboardLayout>
  );
}

function AdminDashboardBody() {
  const { user } = useAuth();
  const { bookings } = useBookings();

  const vehicles = getVehicles();
  const custs = customers();
  const ownrs = owners();

  const vehicleColumns: Column<Vehicle>[] = [
    {
      key: 'vehicle',
      header: 'Vehicle',
      render: (v) => (
        <div className="flex items-center gap-3">
          <img src={v.image} alt={v.name} className="h-10 w-14 rounded-lg object-cover" />
          <div>
            <p className="font-bold text-slate-900">{v.name}</p>
            <p className="text-xs text-slate-500">
              {v.category === 'car' ? 'Car' : 'Bike'} · {v.location}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'owner',
      header: 'Owner',
      render: (v) => (
        <p className="text-slate-700">{userById(v.ownerId)?.name ?? v.ownerName}</p>
      ),
    },
    {
      key: 'price',
      header: 'Rate / day',
      align: 'right',
      render: (v) => (
        <span className="font-semibold text-slate-900">{formatCurrency(v.pricePerDay)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'center',
      render: (v) => (
        <Badge
          tone={
            v.status === 'available' ? 'success' : v.status === 'maintenance' ? 'warning' : 'danger'
          }
          className="capitalize"
        >
          {v.status}
        </Badge>
      ),
    },
  ];

  const userColumns: Column<
    { id: string; name: string; email: string; role: 'customer' | 'owner'; detail: string }
  >[] = [
    {
      key: 'user',
      header: 'User',
      render: (u) => (
        <div>
          <p className="font-bold text-slate-900">{u.name}</p>
          <p className="text-xs text-slate-500">{u.email}</p>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      align: 'center',
      render: (u) => (
        <Badge tone={u.role === 'owner' ? 'accent' : 'brand'} className="capitalize">
          {u.role}
        </Badge>
      ),
    },
    {
      key: 'detail',
      header: 'Detail',
      render: (u) => <p className="text-slate-500">{u.detail}</p>,
    },
  ];

  const userRows = [
    ...ownrs.map((o) => ({
      id: o.id,
      name: o.businessName ?? o.name,
      email: o.email,
      role: 'owner' as const,
      detail: o.location ? `${o.location} fleet` : 'Owner',
    })),
    ...custs.map((c) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      role: 'customer' as const,
      detail: c.licenseNumber ? `Licence ${c.licenseNumber.slice(0, 2)}…` : 'Customer',
    })),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform overview"
        description={`${user?.name ?? ''} · monitoring bookings, fleet, and users.`}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ADMIN_STATS.map((s) => (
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
                <TrendingUp size={17} className="text-brand-600" /> Platform revenue
              </span>
            }
            subtitle="Gross rental volume and booking count by month."
          />
          <RevenueTrendChart data={REVENUE_TREND} />
        </Card>
        <Card>
          <CardHeader
            title={<span className="flex items-center gap-2"><TrendingUp size={17} className="text-violet-500" /> Bookings by segment</span>}
            subtitle="Share of total rentals."
          />
          <DonutChart data={BOOKINGS_BY_CATEGORY} />
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader title="Popular segments" subtitle="Booking volume ranking." />
          <RankingBars data={BOOKINGS_BY_CATEGORY} />
        </Card>
        <Card padded={false}>
          <div className="px-5 pt-5">
            <h3 className="text-base font-bold text-slate-900">Recent activity</h3>
          </div>
          <ActivityFeed items={ADMIN_ACTIVITY} title="" />
        </Card>
        <Card>
          <CardHeader
            title="Live booking pipeline"
            subtitle={`${bookings.length} bookings in the current period.`}
          />
          <div className="space-y-2.5">
            {bookings.slice(0, 5).map((b) => (
              <div key={b.id} className="flex items-center gap-3 text-sm">
                <img
                  src={b.vehicle.image}
                  alt={b.vehicle.name}
                  className="h-9 w-12 rounded-md object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-800">
                    {b.vehicle.name} · {b.customerName}
                  </p>
                  <p className="text-xs text-slate-400">{b.days} day{b.days > 1 ? 's' : ''}</p>
                </div>
                <Badge
                  tone={
                    b.status === 'active'
                      ? 'success'
                      : b.status === 'pending'
                        ? 'warning'
                        : b.status === 'cancelled'
                          ? 'danger'
                          : 'neutral'
                  }
                  className="capitalize"
                >
                  {b.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Fleet */}
      <div>
        <h3 className="mb-3 text-base font-bold text-slate-900">Fleet inventory</h3>
        <DataTable columns={vehicleColumns} rows={vehicles} keyFor={(v) => v.id} />
      </div>

      {/* Users */}
      <div>
        <h3 className="mb-3 text-base font-bold text-slate-900">Registered users</h3>
        <DataTable
          columns={userColumns}
          rows={userRows}
          keyFor={(u) => u.id}
          emptyLabel="No users yet."
        />
      </div>
    </div>
  );
}
