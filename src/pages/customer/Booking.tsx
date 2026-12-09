import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, CalendarDays, Clock, CreditCard, ShieldCheck } from 'lucide-react';
import { useVehicles } from '../../context/VehicleContext';
import { useBookings } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { formatCurrency, daysBetween, todayISO } from '../../utils';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/input';
import { EmptyState } from '../../components/common/EmptyState';
import { getVehicle } from '../../services/vehicles';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  license: string;
  delivery: 'store' | 'doorstep';
  payment: 'card' | 'upi' | 'wallet';
  notes: string;
}

export function Booking() {
  const { vehicleId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { get } = useVehicles();
  const { create } = useBookings();
  const { user } = useAuth();
  const { notify } = useNotifications();

  const vehicle = vehicleId ? get(vehicleId) ?? getVehicle(vehicleId) : undefined;

  const from = params.get('from') ?? todayISO();
  const to = params.get('to') ?? from;
  const pickup = params.get('pickup') ?? '10:00';
  const drop = params.get('drop') ?? '18:00';
  const days = daysBetween(from, to);

  const [step, setStep] = useState<'details' | 'review' | 'processing'>('details');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
      license: user?.licenseNumber ?? '',
      delivery: 'doorstep',
      payment: 'upi',
      notes: '',
    },
  });

  const price = vehicle ? vehicle.pricePerDay * days : 0;
  const taxes = Math.round(price * 0.12);
  const deliveryFee = 250;
  const total = price + taxes + deliveryFee;

  const lineItems = useMemo(
    () =>
      vehicle
        ? [
            { label: `Rental (${days} day${days > 1 ? 's' : ''})`, amount: price },
            { label: 'Taxes & fees (12%)', amount: taxes },
            { label: 'Delivery & pickup', amount: deliveryFee },
          ]
        : [],
    [vehicle, days, price, taxes]
  );

  if (!vehicle) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20">
        <EmptyState
          title="No vehicle selected"
          description="Choose a vehicle from the listings, then come back to complete your booking."
          action={
            <Link to="/browse">
              <Button leftIcon={<ArrowLeft size={16} />}>Back to browse</Button>
            </Link>
          }
        />
      </div>
    );
  }

  function onSubmit(values: FormValues) {
    setStep('processing');
    const booking = create({
      vehicleId: vehicle!.id,
      vehicle: {
        id: vehicle!.id,
        name: vehicle!.name,
        make: vehicle!.make,
        model: vehicle!.model,
        category: vehicle!.category,
        image: vehicle!.image,
        pricePerDay: vehicle!.pricePerDay,
        location: vehicle!.location,
      },
      customerId: user?.id ?? 'guest',
      customerName: values.name,
      customerEmail: values.email,
      pickupDate: from,
      pickupTime: pickup,
      dropDate: to,
      dropTime: drop,
      days,
    });
    window.setTimeout(() => {
      notify('Booking request submitted successfully!', 'success');
      reset({ ...values });
      navigate(`/booking/confirmation/${booking.id}`, {
        state: {
          total,
          delivery: values.delivery,
          payment: values.payment,
        },
      });
    }, 900);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={15} /> Go back
        </button>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            {step === 'details' && (
              <form onSubmit={handleSubmit(onSubmit)}>
                <h1 className="text-xl font-extrabold text-slate-900">Booking details</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Tell us how to reach you and how you'd like to receive the vehicle.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Full name"
                    placeholder="Ananya Iyer"
                    error={errors.name?.message}
                    {...register('name', {
                      required: 'Full name is required',
                      minLength: { value: 3, message: 'Enter at least 3 characters' },
                    })}
                  />
                  <Input
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    error={errors.email?.message}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /\S+@\S+\.\S+/,
                        message: 'Enter a valid email address',
                      },
                    })}
                  />
                  <Input
                    label="Phone number"
                    placeholder="+91 90000 00000"
                    error={errors.phone?.message}
                    {...register('phone', {
                      required: 'Phone number is required',
                      minLength: { value: 8, message: 'Enter a valid phone number' },
                    })}
                  />
                  <Input
                    label="Driving licence no."
                    placeholder="KA-0120200012345"
                    error={errors.license?.message}
                    {...register('license', {
                      required: 'Licence number is required',
                    })}
                  />
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-sm font-semibold text-slate-700">
                    Delivery preference
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {(
                      [
                        {
                          value: 'doorstep',
                          title: 'Doorstep delivery',
                          sub: 'We bring it to you',
                          icon: <Clock size={16} />,
                        },
                        {
                          value: 'store',
                          title: 'Pick up in-store',
                          sub: 'Collect from the shop',
                          icon: <CalendarDays size={16} />,
                        },
                      ] as const
                    ).map((o) => (
                      <label
                        key={o.value}
                        className="flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50"
                      >
                        <input
                          type="radio"
                          value={o.value}
                          {...register('delivery')}
                          className="mt-1 accent-brand-600"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{o.title}</p>
                          <p className="text-xs text-slate-500">{o.sub}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-sm font-semibold text-slate-700">
                    Payment method
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {(
                      [
                        { value: 'upi', label: 'UPI' },
                        { value: 'card', label: 'Card' },
                        { value: 'wallet', label: 'Wallet' },
                      ] as const
                    ).map((o) => (
                      <label
                        key={o.value}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold text-slate-700 transition has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-700"
                      >
                        <input
                          type="radio"
                          value={o.value}
                          {...register('payment')}
                          className="accent-brand-600"
                        />
                        {o.label}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Special requests <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <Input
                    placeholder="e.g. child seat, extra driver, specific drop point…"
                    {...register('notes')}
                  />
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-1.5 text-xs text-slate-500">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    100% secure, cancel for free up to 48h before pickup
                  </p>
                  <Button size="lg" type="submit" disabled={isSubmitting}>
                    Review &amp; pay
                  </Button>
                </div>
              </form>
            )}

            {step === 'review' && (
              <div>
                <h1 className="text-xl font-extrabold text-slate-900">Review &amp; confirm</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Please double-check the details below before confirming.
                </p>

                <dl className="mt-6 space-y-4 rounded-xl bg-slate-50 p-5 text-sm">
                  {lineItems.map((l, i) => (
                    <div key={i} className="flex justify-between">
                      <dt className="text-slate-500">{l.label}</dt>
                      <dd className="font-semibold text-slate-900">{formatCurrency(l.amount)}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold">
                    <dt className="text-slate-900">Total</dt>
                    <dd className="text-brand-700">{formatCurrency(total)}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <Button variant="secondary" onClick={() => setStep('details')}>
                    Edit details
                  </Button>
                  <Button
                    onClick={() =>
                      notify('In Phase 1, payments are simulated — no charge made.', 'info')
                    }
                  >
                    Confirm &amp; pay {formatCurrency(total)}
                  </Button>
                </div>
              </div>
            )}

            {step === 'processing' && (
              <div className="flex flex-col items-center gap-4 py-16">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
                <p className="text-sm font-semibold text-slate-600">
                  Creating your booking…
                </p>
              </div>
            )}
          </div>

          {/* Summary */}
          <aside>
            <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex gap-4">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="h-20 w-24 rounded-xl object-cover"
                />
                <div>
                  <h2 className="text-sm font-bold text-slate-900">{vehicle.name}</h2>
                  <p className="text-xs text-slate-500">{vehicle.make} · {vehicle.year}</p>
                  <p className="mt-1 text-sm font-semibold text-brand-700">
                    {formatCurrency(vehicle.pricePerDay)}
                    <span className="text-xs font-normal text-slate-400">/day</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <CalendarDays size={15} className="text-slate-400" />
                  <span>
                    {from} → {to}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock size={15} className="text-slate-400" />
                  <span>
                    {pickup} → {drop}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <CreditCard size={15} className="text-slate-400" />
                  <span>{vehicle.location}</span>
                </div>
              </div>

              <div className="mt-4 space-y-2 rounded-xl bg-brand-50 p-4 text-sm text-brand-900">
                {lineItems.map((l, i) => (
                  <div key={i} className="flex justify-between">
                    <span>{l.label}</span>
                    <b>{formatCurrency(l.amount)}</b>
                  </div>
                ))}
                <div className="flex justify-between border-t border-brand-200 pt-2 text-base font-extrabold">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
