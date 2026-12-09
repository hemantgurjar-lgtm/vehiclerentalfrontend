import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Clock,
  MapPin,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Button } from '../../components/common/Button';

const STATS = [
  { value: '4,000+', label: 'Vehicles' },
  { value: '25', label: 'Cities' },
  { value: '12k+', label: 'Happy renters' },
  { value: '4.8★', label: 'Average rating' },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Safety first',
    text: 'Every vehicle is document-verified, insured, and serviced before it ever reaches a renter.',
  },
  {
    icon: Wallet,
    title: 'Radical transparency',
    text: 'The price you see is the price you pay. No hidden fees, no surprise add-ons, no fine print.',
  },
  {
    icon: Clock,
    title: 'Built for convenience',
    text: 'Book in two minutes, get it delivered to your door, and extend your rental whenever you need to.',
  },
  {
    icon: Users,
    title: 'Owner-friendly',
    text: 'We make it easy for owners to earn from their vehicles with minimal hassle and fast payouts.',
  },
];

export function About() {
  return (
    <div>
      {/* Intro */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1502877328560-277651c80d3e?auto=format&fit=crop&w=1600&q=80')",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 to-ink-950" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-400">
            Our story
          </span>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Rental, the way it should be.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            DriveNest started with a simple idea: renting a car or a bike should be as
            easy, transparent, and reliable as renting a hotel room. We connect
            verified owners with people who need wheels — on their own terms.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission + values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="What we stand for"
          title="Built on trust, powered by flexibility"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{v.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{v.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission strip */}
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Our mission"
              title="Wheels for everyone, on their own terms."
              subtitle=""
            />
            <p className="max-w-xl leading-relaxed text-slate-600">
              Whether it's a weekend in a sports car, a scooter for the coast, or a
              reliable sedan for the office week, we want the right ride to always be
              one simple booking away. For owners, we're turning idle vehicles into
              steady income.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <Truck size={16} className="text-brand-600" /> Doorstep delivery
              </span>
              <span className="flex items-center gap-2">
                <BadgeCheck size={16} className="text-brand-600" /> Verified fleet
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={16} className="text-brand-600" /> Nationwide reach
              </span>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1449426463-9f7c282c1d8d?auto=format&fit=crop&w=1000&q=80"
              alt="Motorcycle on an open road"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-8 py-12 text-center text-white">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Ready to ride with us?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-brand-100">
            Join thousands of renters and hundreds of owners already on DriveNest.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/browse">
              <Button variant="accent" size="lg">Browse vehicles</Button>
            </Link>
            <Link to="/register">
              <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                Create account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
