import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
} from 'lucide-react';
import { useBookings } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency, formatDate } from '../../utils';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/booking/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';

interface ConfState {
  total?: number;
  delivery?: string;
  payment?: string;
}

export function BookingConfirmation() {
  const { bookingId } = useParams();
  const { get } = useBookings();
  const { user } = useAuth();
  const location = useLocation();
  const extras = (location.state as ConfState | null) ?? {};

  const booking = bookingId ? get(bookingId) : undefined;

  if (!booking) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20">
        <EmptyState
          title="Booking not found"
          description="We couldn't find this booking. It may have just been created — check your dashboard."
          action={
            <Link to="/dashboard/bookings">
              <Button leftIcon={<ArrowRight size={16} />}>Go to my bookings</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const v = booking.vehicle;

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Success header */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 px-8 py-10 text-center text-white">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
              <CheckCircle2 size={34} />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold">Booking request confirmed!</h1>
            <p className="mt-1 text-emerald-50">
              Reference <b className="font-mono">{booking.id.toUpperCase()}</b> — the
              owner has been notified.
            </p>
          </div>

          <div className="px-6 py-6 sm:px-8">
            {/* Vehicle */}
            <div className="flex items-center gap-4">
              <img
                src={v.image}
                alt={v.name}
                className="h-20 w-28 rounded-xl object-cover"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900">{v.name}</h2>
                  <StatusBadge status={booking.status} />
                </div>
                <p className="text-sm text-slate-500">
                  {v.make} {v.model} · {v.category === 'car' ? 'Car' : 'Bike'}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin size={13} /> {v.location}
                </p>
              </div>
            </div>

            {/* Schedule */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <CalendarDays size={13} /> Pick-up
                </p>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  {formatDate(booking.pickupDate)}
                </p>
                <p className="flex items-center gap-1 text-sm text-slate-500">
                  <Clock size={12} /> {booking.pickupTime}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <CalendarDays size={13} /> Return
                </p>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  {formatDate(booking.dropDate)}
                </p>
                <p className="flex items-center gap-1 text-sm text-slate-500">
                  <Clock size={12} /> {booking.dropTime}
                </p>
              </div>
            </div>

            {/* Charges */}
            <div className="mt-6 space-y-2 rounded-xl border border-slate-200 p-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Rental ({booking.days} days)</span>
                <span>{formatCurrency(booking.charges.base)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Taxes &amp; fees</span>
                <span>{formatCurrency(booking.charges.taxes)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery &amp; pickup</span>
                <span>{formatCurrency(booking.charges.delivery)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
                <span>Total paid</span>
                <span>{formatCurrency(extras.total ?? booking.charges.total)}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
              <Mail size={15} />
              A confirmation was sent to{' '}
              <b className="text-slate-700">{booking.customerEmail}</b>
              {extras.payment && (
                <>
                  {' '}· paid via <b className="text-slate-700">{extras.payment.toUpperCase()}</b>
                </>
              )}
            </div>
            {user?.licenseNumber && (
              <p className="mt-3 text-xs text-slate-400">
                Driver licence on file: {user.licenseNumber}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/dashboard/bookings" className="flex-1">
                <Button className="w-full" variant="primary">
                  View my bookings
                </Button>
              </Link>
              <Link to="/browse" className="flex-1">
                <Button className="w-full" variant="secondary">
                  Book another vehicle
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
