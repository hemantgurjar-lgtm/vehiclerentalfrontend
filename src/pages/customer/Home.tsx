import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  Truck,
  Wallet,
  Wrench,
} from 'lucide-react';
import { popularVehicles } from '../../services/vehicles';
import { TESTIMONIALS } from '../../data/reviews';
import { SearchBar } from '../../components/vehicles/SearchBar';
import { VehicleCard } from '../../components/vehicles/VehicleCard';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Button } from '../../components/common/Button';
import { RatingScore } from '../../components/common/RatingStars';
import { formatCurrency } from '../../utils';

const STEPS = [
  { icon: MapPin, title: 'Pick a vehicle', text: 'Browse cars & bikes near you and filter by type, price, and dates.' },
  { icon: Clock, title: 'Choose your dates', text: 'Select a pick-up and return slot on the live availability calendar.' },
  { icon: Wallet, title: 'Pay securely', text: 'Transparent pricing with no hidden fees. Pay online in seconds.' },
  { icon: Truck, title: 'Collect & drive', text: 'We deliver to your door, or pick up in-store. Just sign and go.' },
];

const PERKS = [
  { icon: BadgeCheck, title: 'Verified vehicles', text: 'Every vehicle is document-checked and regularly serviced.' },
  { icon: ShieldCheck, title: 'No deposit, no drama', text: 'Trust-based rentals with flexible, fair cancellation.' },
  { icon: Clock, title: '24×7 assistance', text: 'Roadside help and human support around the clock.' },
  { icon: Wrench, title: 'Well-maintained', text: 'Regular inspections keep the ride safe and reliable.' },
  { icon: MapPin, title: 'Doorstep delivery', text: 'Get your vehicle delivered and collected at your convenience.' },
  { icon: Wallet, title: 'Best price promise', text: 'Competitive daily rates and volume discounts for long rentals.' },
];

export function Home() {
  const popularCars = popularVehicles('car', 4);
  const popularBikes = popularVehicles('bike', 4);
  const featured = [...popularCars.slice(0, 2), ...popularBikes.slice(0, 2)];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144533645-f319069a7d0a?auto=format&fit=crop&w=1600&q=80')",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/80 to-ink-950" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent-300 ring-1 ring-inset ring-white/20">
              <Star size={13} className="fill-accent-400 text-accent-400" />
              Rated 4.8 by 12,000+ drivers
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Rent the ride that{' '}
              <span className="text-accent-400">fits your trip.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              From weekend escapes to daily commutes — premium cars and
              two-wheelers, delivered to your door with transparent pricing.
            </p>
          </div>

          <div className="mt-10 max-w-4xl">
            <SearchBar />
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-white">4,000+</span>
              vehicles
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-white">25</span>
              cities
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-white">24×7</span>
              support
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-white">₹0</span>
              hidden fees
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR CARS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Trending now"
          title="Popular cars"
          subtitle="Loved by renters for the balance of comfort, style, and value."
          action={
            <Link to="/cars">
              <Button variant="ghost" rightIcon={<ArrowRight size={16} />}>
                View all cars
              </Button>
            </Link>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popularCars.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      </section>

      {/* POPULAR BIKES */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            eyebrow="Two wheels"
            title="Popular bikes"
            subtitle="From city scooters to weekend adventure bikes."
            action={
              <Link to="/bikes">
                <Button variant="ghost" rightIcon={<ArrowRight size={16} />}>
                  View all bikes
                </Button>
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularBikes.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Simple & fast"
          title="How it works"
          subtitle="Four steps between you and the keys."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="absolute right-5 top-5 text-5xl font-black text-slate-100">
                  {i + 1}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{s.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED + WHY CHOOSE US */}
      <section className="bg-ink-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent-400">
                Why DriveNest
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                A rental experience that actually feels premium.
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {PERKS.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="flex gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-accent-400">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{p.title}</p>
                        <p className="text-sm text-slate-400">{p.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Featured vehicles in a dark panel */}
            <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-inset ring-white/10">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Featured picks</h3>
                <RatingScore value={4.8} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {featured.map((v) => (
                  <Link
                    key={v.id}
                    to={`/vehicles/${v.id}`}
                    className="group overflow-hidden rounded-xl bg-white ring-1 ring-slate-200"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={v.image}
                        alt={v.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3 text-slate-900">
                      <p className="text-sm font-bold">{v.name}</p>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-xs text-slate-500">{v.location}</span>
                        <span className="text-sm font-extrabold text-brand-700">
                          {formatCurrency(v.pricePerDay)}
                          <span className="text-xs font-medium text-slate-400">/day</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Loved by drivers"
          title="What our renters say"
          subtitle="Real feedback from people on the road with us."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.id}
              className="card-lift flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <RatingScore value={t.rating} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-8 py-14 text-center sm:px-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to hit the road?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-100">
            Create a free account, browse thousands of vehicles, and reserve your
            next ride in under two minutes.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/browse">
              <Button size="lg" variant="accent">
                Browse vehicles
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="ghost" className="text-white hover:bg-white/10">
                Create an account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
