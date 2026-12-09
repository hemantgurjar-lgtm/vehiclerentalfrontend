import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  Fuel,
  Gauge,
  MapPin,
  ShieldCheck,
  Star,
  SteeringWheel,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';
import { useVehicles } from '../../context/VehicleContext';
import { getVehicles, getVehicle } from '../../services/vehicles';
import { reviewsForVehicle } from '../../data/reviews';
import { formatCurrency, daysBetween } from '../../utils';
import { AvailabilityCalendar } from '../../components/vehicles/AvailabilityCalendar';
import { VehicleCard } from '../../components/vehicles/VehicleCard';
import { ReviewsList } from '../../components/booking/ReviewsList';
import { RatingScore, RatingStars } from '../../components/common/RatingStars';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/input';
import { EmptyState } from '../../components/common/EmptyState';
import { cn } from '../../utils/cn';

export function VehicleDetails() {
  const { id } = useParams<{ id: string }>();
  const { get } = useVehicles();
  const vehicle = id ? get(id) ?? getVehicle(id) : undefined;

  const [activeImg, setActiveImg] = useState(0);
  const [cal, setCal] = useState<{ from?: string; to?: string }>({});
  const [pickupTime, setPickupTime] = useState('10:00');
  const [dropTime, setDropTime] = useState('18:00');

  const reviews = useMemo(
    () => (id ? reviewsForVehicle(id) : []),
    [id]
  );

  if (!vehicle) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <EmptyState
          title="Vehicle not found"
          description="This vehicle may have been removed. Head back to the listing to find something similar."
          action={
            <Link to="/browse">
              <Button leftIcon={<Truck size={16} />}>Browse vehicles</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const days =
    cal.from && cal.to ? daysBetween(cal.from, cal.to) + 1 : 1;
  const price = vehicle.pricePerDay * days;
  const related = getVehicles({ category: vehicle.category, type: vehicle.type })
    .filter((v) => v.id !== vehicle.id)
    .slice(0, 4);

  const specs = [
    { icon: Users, label: 'Seats', value: `${vehicle.seats}` },
    { icon: Fuel, label: 'Fuel', value: vehicle.fuel },
    { icon: SteeringWheel, label: 'Gearbox', value: vehicle.transmission },
    { icon: Gauge, label: 'Mileage', value: vehicle.mileage },
    { icon: Wrench, label: 'Year', value: `${vehicle.year}` },
    { icon: MapPin, label: 'Location', value: vehicle.location },
  ];

  function onCalSelect(from: string, to?: string) {
    setCal({ from, to });
  }

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-1.5 text-sm text-slate-500">
          <Link to="/" className="hover:text-slate-900">Home</Link>
          <span>/</span>
          <Link to={vehicle.category === 'car' ? '/cars' : '/bikes'} className="capitalize hover:text-slate-900">
            {vehicle.category === 'car' ? 'Cars' : 'Bikes'}
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-900">{vehicle.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* LEFT: media + info */}
          <div className="space-y-8">
            <div>
              <div className="overflow-hidden rounded-3xl bg-slate-200">
                <img
                  src={vehicle.gallery[activeImg] ?? vehicle.image}
                  alt={vehicle.name}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              {vehicle.gallery.length > 1 && (
                <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                  {vehicle.gallery.map((g, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={cn(
                        'relative h-20 w-28 shrink-0 overflow-hidden rounded-xl ring-2 transition',
                        activeImg === i ? 'ring-brand-600' : 'ring-transparent hover:ring-slate-300'
                      )}
                    >
                      <img src={g} alt={`${vehicle.name} ${i + 1}`} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title + rating */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                    {vehicle.name}
                  </h1>
                  <Badge tone="neutral" className="bg-white capitalize">
                    {vehicle.status}
                  </Badge>
                </div>
                <p className="mt-1 text-slate-500">
                  {vehicle.make} {vehicle.model} · {vehicle.type} · {vehicle.year}
                </p>
              </div>
              <div className="text-right">
                <RatingScore value={vehicle.rating} count={vehicle.reviewCount} />
                <p className="mt-1 flex items-center justify-end gap-1 text-xs text-slate-500">
                  <MapPin size={12} /> {vehicle.location} · {vehicle.ownerName}
                </p>
              </div>
            </div>

            {/* Specs grid */}
            <div>
              <h2 className="mb-4 text-lg font-bold text-slate-900">Vehicle details</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {specs.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={s.label}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        <Icon size={18} />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500">{s.label}</p>
                        <p className="text-sm font-bold text-slate-900">{s.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Description + features */}
            <div>
              <h2 className="mb-3 text-lg font-bold text-slate-900">About this vehicle</h2>
              <p className="max-w-3xl leading-relaxed text-slate-600">{vehicle.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {vehicle.features.map((f) => (
                  <Badge key={f} tone="success">
                    <Check size={12} /> {f}
                  </Badge>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-800">
                <ShieldCheck size={20} />
                <div className="text-sm">
                  <p className="font-semibold">Document-verified &amp; insured</p>
                  <p className="text-emerald-700/80">
                    This vehicle has been checked and is covered by a valid insurance policy.
                  </p>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div id="reviews">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  Reviews ({reviews.length})
                </h2>
                {vehicle.rating > 0 && (
                  <div className="flex items-center gap-2">
                    <RatingStars value={vehicle.rating} size={18} />
                    <span className="text-sm font-bold text-slate-900">
                      {vehicle.rating.toFixed(1)}
                    </span>
                  </div>
                )}
              </div>
              <ReviewsList reviews={reviews} />
            </div>
          </div>

          {/* RIGHT: booking panel */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-900">
                  {formatCurrency(vehicle.pricePerDay)}
                </span>
                <span className="text-slate-500">/day</span>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-sm font-semibold text-slate-700">Select dates</p>
                <AvailabilityCalendar
                  vehicleId={vehicle.id}
                  selected={cal}
                  onSelect={onCalSelect}
                  onClear={() => setCal({})}
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    Pickup time
                  </label>
                  <Input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    Drop-off time
                  </label>
                  <Input
                    type="time"
                    value={dropTime}
                    onChange={(e) => setDropTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>
                    {formatCurrency(vehicle.pricePerDay)} × {days} day{days > 1 ? 's' : ''}
                  </span>
                  <span>{formatCurrency(price)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Service &amp; delivery</span>
                  <span>{formatCurrency(250)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                  <span>Total</span>
                  <span>{formatCurrency(price + 250)}</span>
                </div>
              </div>

              <Link
                to={
                  cal.from
                    ? `/booking/${vehicle.id}?from=${cal.from}&to=${cal.to ?? cal.from}&pickup=${pickupTime}&drop=${dropTime}`
                    : '#'
                }
                className={cn(cal.from ? 'block' : 'pointer-events-none')}
              >
                <Button
                  size="lg"
                  className="mt-4 w-full"
                  variant={cal.from ? 'primary' : 'secondary'}
                  disabled={!cal.from}
                >
                  {cal.from ? 'Continue to booking' : 'Pick dates to continue'}
                </Button>
              </Link>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Star size={13} className="fill-amber-400 text-amber-400" /> Free cancellation
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-emerald-500" /> Insured
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-5 text-xl font-bold text-slate-900">
              More {vehicle.type.toLowerCase()}s you may like
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((v) => (
                <VehicleCard key={v.id} vehicle={v} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
