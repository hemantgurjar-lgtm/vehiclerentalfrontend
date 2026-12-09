import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Star, Truck, Wallet } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { StatCard } from '../../components/common/StatCard';
import { ActivityFeed } from '../../components/dashboard/ActivityFeed';
import { Card, CardHeader } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/booking/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { formatCurrency, formatDate, todayISO } from '../../utils';
import type { ActivityItem } from '../../types';

export function CustomerOverview() {
  const { user } = useAuth();
  const { byCustomer } = useBookings();

  const mine = user ? byCustomer(user.id) : [];

  const stats = useMemo(() => {
    const active = mine.filter((b) => b.status === 'active').length;
    const today = todayISO();
    const upcoming = mine.filter(
      (b) => b.pickupDate > today && (b.status === 'pending' || b.status === 'confirmed')
    ).length;
    const spend = mine
      .filter((b) => b.status !== 'cancelled')
      .reduce((sum, b) => sum + b.charges.total, 0);
    return { total: mine.length, active, upcoming, spend };
  }, [mine]);

  const recent = useMemo(
    () =>
      [...mine]
        .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
        .slice(0, 4),
    [mine]
  );

  const activity: ActivityItem[] = useMemo(
    () =>
      recent.map((b) => ({
        id: `act-${b.id}`,
        title:
          b.status === 'cancelled'
            ? `Booking ${b.id.toUpperCase()} cancelled`
            : `${b.vehicle.name} · ${b.days} day${b.days > 1 ? 's' : ''}`,
        detail: `${formatDate(b.pickupDate)} → ${formatDate(b.dropDate)} · ${formatCurrency(
          b.charges.total
        )}`,
        time: b.createdAt,
        kind: b.status === 'cancelled' ? 'payment' : 'booking',
      })),
    [recent]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Hi ${user?.name?.split(' ')[0] ?? 'there'} 👋`}
        description="Here's what's happening across your rentals."
        action={
          <Link to="/browse">
            <Button leftIcon={<Truck size={16} />}>Book a vehicle</Button>
          </Link>
        }
      />

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total bookings" value={String(stats.total)} icon={Calendar} />
        <StatCard
          label="Active rentals"
          value={String(stats.active)}
          icon={Clock}
          iconClass="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Upcoming pickups"
          value={String(stats.upcoming)}
          icon={Truck}
          iconClass="bg-sky-50 text-sky-600"
        />
        <StatCard
          label="Total spend"
          value={formatCurrency(stats.spend, { compact: true })}
          icon={Wallet}
          iconClass="bg-accent-50 text-accent-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Recent bookings */}
        <Card padded={false}>
          <CardHeader
            title="Recent bookings"
            subtitle="Your latest rental activity."
            action={
              <Link to="/dashboard/bookings">
                <Button variant="ghost" size="sm">
                  View all
                </Button>
              </Link>
            }
          />
          <div className="px-5 pb-5">
            {recent.length === 0 ? (
              <EmptyState
                icon={<Calendar size={22} />}
                title="No bookings yet"
                description="Once you book a vehicle, it will show up here."
                action={
                  <Link to="/browse">
                    <Button leftIcon={<Truck size={16} />}>Browse vehicles</Button>
                  </Link>
                }
              />
            ) : (
              <div className="space-y-3">
                {recent.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5"
                  >
                    <img
                      src={b.vehicle.image}
                      alt={b.vehicle.name}
                      className="h-14 w-20 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {b.vehicle.name}
                        </p>
                        <StatusBadge status={b.status} />
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {formatDate(b.pickupDate)} → {formatDate(b.dropDate)} ·{' '}
                        {b.days} day{b.days > 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-extrabold text-slate-900">
                        {formatCurrency(b.charges.total)}
                      </p>
                      <p className="text-xs text-slate-400">total</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Activity */}
        <Card padded={false}>
          <div className="px-5 pt-5">
            <p className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
              <Star size={16} className="text-accent-500" /> Activity
            </p>
          </div>
          {activity.length > 0 ? (
            <ActivityFeed items={activity} title="" />
          ) : (
            <div className="px-5 pb-5">
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                No recent activity.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
