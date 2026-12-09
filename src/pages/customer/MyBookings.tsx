import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  Plus,
  RotateCcw,
  Truck,
  XCircle,
} from 'lucide-react';
import { CustomerShell } from './CustomerShell';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { useNotifications } from '../../context/NotificationContext';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Modal } from '../../components/common/Modal';
import { Input, Select } from '../../components/common/input';
import { StatusBadge } from '../../components/booking/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { formatCurrency, formatDate } from '../../utils';
import { cn } from '../../utils/cn';
import type { Booking, CancellationReason } from '../../types';

type Tab = 'all' | 'upcoming' | 'active' | 'completed' | 'cancelled';

const TABS: { key: Tab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
];

const REASONS: CancellationReason[] = [
  'Schedule change',
  'Found a better vehicle',
  'Price too high',
  'Not needed anymore',
  'Other',
];

export function MyBookings() {
  return (
    <CustomerShell>
      <MyBookingsBody />
    </CustomerShell>
  );
}

function MyBookingsBody() {
  const { user } = useAuth();
  const { byCustomer, cancel, extend } = useBookings();
  const { notify } = useNotifications();

  const [tab, setTab] = useState<Tab>('all');
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [reason, setReason] = useState<CancellationReason>('Schedule change');
  const [extendId, setExtendId] = useState<string | null>(null);
  const [extraDays, setExtraDays] = useState(1);

  const all = user ? byCustomer(user.id) : [];

  const visible = useMemo(() => {
    switch (tab) {
      case 'upcoming':
        return all.filter((b) => b.status === 'pending' || b.status === 'confirmed');
      case 'active':
        return all.filter((b) => b.status === 'active');
      case 'completed':
        return all.filter((b) => b.status === 'completed');
      case 'cancelled':
        return all.filter((b) => b.status === 'cancelled');
      default:
        return all;
    }
  }, [all, tab]);

  const counts = useMemo(
    () => ({
      all: all.length,
      upcoming: all.filter((b) => b.status === 'pending' || b.status === 'confirmed').length,
      active: all.filter((b) => b.status === 'active').length,
      completed: all.filter((b) => b.status === 'completed').length,
      cancelled: all.filter((b) => b.status === 'cancelled').length,
    }),
    [all]
  );

  const cancelTarget: Booking | undefined = all.find((b) => b.id === cancelId);
  const extendTarget: Booking | undefined = all.find((b) => b.id === extendId);

  function confirmCancel() {
    if (!cancelTarget) return;
    const updated = cancel(cancelTarget.id, reason);
    setCancelId(null);
    if (updated?.refundAmount) {
      notify(`Booking cancelled — ${formatCurrency(updated.refundAmount)} refund on the way.`, 'success');
    } else {
      notify('Booking cancelled. No refund is applicable for this window.', 'info');
    }
  }

  function confirmExtend() {
    if (!extendTarget) return;
    const updated = extend(extendTarget.id, extraDays);
    setExtendId(null);
    if (updated) {
      notify(
        `Rental extended by ${extraDays} day${extraDays > 1 ? 's' : ''} — new total ${formatCurrency(updated.charges.total)}.`,
        'success'
      );
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="My bookings"
        description="Track, manage, and extend your rentals in one place."
        action={
          <Link to="/browse">
            <Button leftIcon={<Truck size={16} />}>Book a vehicle</Button>
          </Link>
        }
      />

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              'flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition',
              tab === t.key
                ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/25'
                : 'bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50'
            )}
          >
            {t.label}
            <span
              className={cn(
                'rounded-full px-1.5 text-xs',
                tab === t.key ? 'bg-white/20' : 'bg-slate-100 text-slate-500'
              )}
            >
              {counts[t.key]}
            </span>
          </button>
        ))}
      </div>

      {/* List */}
      {visible.length === 0 ? (
        <EmptyState
          icon={<CalendarDays size={22} />}
          title={`No ${tab === 'all' ? '' : tab + ' '}bookings`}
          description="Book a vehicle to see it appear here."
          action={
            <Link to="/browse">
              <Button leftIcon={<Truck size={16} />}>Browse vehicles</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {visible.map((b) => (
            <Card key={b.id}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <img
                  src={b.vehicle.image}
                  alt={b.vehicle.name}
                  className="h-20 w-full rounded-xl object-cover sm:w-28"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">{b.vehicle.name}</h3>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Ref <b className="font-mono">{b.id.toUpperCase()}</b> · {b.vehicle.location}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={13} />
                      {formatDate(b.pickupDate)} → {formatDate(b.dropDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      {b.pickupTime} → {b.dropTime} · {b.days} day{b.days > 1 ? 's' : ''}
                    </span>
                  </div>
                  {b.status === 'cancelled' && b.cancellationReason && (
                    <p className="mt-2 text-xs text-red-600">
                      Cancellation reason: {b.cancellationReason}
                      {b.refundAmount ? ` · ${formatCurrency(b.refundAmount)} refunded` : ' · no refund'}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-col items-end gap-3 sm:min-w-40">
                  <div>
                    <p className="text-lg font-extrabold text-slate-900">
                      {formatCurrency(b.charges.total)}
                    </p>
                    <p className="text-xs text-slate-400">total · {b.paymentMethod}</p>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    {(b.status === 'pending' || b.status === 'confirmed') && (
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<XCircle size={14} />}
                        onClick={() => {
                          setReason('Schedule change');
                          setCancelId(b.id);
                        }}
                      >
                        Cancel
                      </Button>
                    )}
                    {(b.status === 'active' || b.status === 'completed') && (
                      <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={<Plus size={14} />}
                        onClick={() => {
                          setExtraDays(1);
                          setExtendId(b.id);
                        }}
                      >
                        Extend
                      </Button>
                    )}
                    {(b.status === 'completed' || b.status === 'cancelled') && (
                      <Button
                        variant="ghost"
                        size="sm"
                        leftIcon={<RotateCcw size={14} />}
                      >
                        <Link to={`/vehicles/${b.vehicleId}`} className="inline-flex items-center gap-1.5">
                          Book again
                          <ExternalLink size={12} />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Cancel modal */}
      <Modal
        open={cancelId != null}
        onClose={() => setCancelId(null)}
        size="sm"
        title="Cancel booking?"
      >
        {cancelTarget && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Cancelling <b>{cancelTarget.vehicle.name}</b> on {formatDate(cancelTarget.pickupDate)}.
              Bookings cancelled more than 48 hours before pickup get a full refund.
            </p>
            <Select
              label="Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value as CancellationReason)}
            >
              {REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
            <div className="flex gap-2">
              <Button variant="danger" className="flex-1" onClick={confirmCancel}>
                Confirm cancellation
              </Button>
              <Button variant="secondary" onClick={() => setCancelId(null)}>
                Keep it
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Extend modal */}
      <Modal
        open={extendId != null}
        onClose={() => setExtendId(null)}
        size="sm"
        title="Extend rental"
      >
        {extendTarget && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Add days to your <b>{extendTarget.vehicle.name}</b> rental ending on{' '}
              {formatDate(extendTarget.dropDate)}.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[1, 3, 7].map((d) => (
                <button
                  key={d}
                  onClick={() => setExtraDays(d)}
                  className={cn(
                    'rounded-xl px-3 py-2.5 text-sm font-semibold transition',
                    extraDays === d
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  +{d} day{d > 1 ? 's' : ''}
                </button>
              ))}
            </div>
            <Input
              label="Or a custom number of days"
              type="number"
              min={1}
              max={30}
              value={extraDays}
              onChange={(e) =>
                setExtraDays(Math.max(1, Math.min(30, Number(e.target.value) || 1)))
              }
            />
            <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
              Extending adds the daily rate, 12% taxes, and a delivery fee of {formatCurrency(250)}.
              Payments are simulated in this demo.
            </p>
            <Button className="w-full" leftIcon={<Plus size={16} />} onClick={confirmExtend}>
              Extend by {extraDays} day{extraDays > 1 ? 's' : ''}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
