import { Link } from 'react-router-dom';
import { Car, Globe, Mail, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';

const COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Browse all', to: '/browse' },
      { label: 'Cars', to: '/cars' },
      { label: 'Bikes', to: '/bikes' },
      { label: 'How it works', to: '/#how-it-works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Become an owner', to: '/register' },
      { label: 'Owner dashboard', to: '/owner/dashboard' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'My bookings', to: '/dashboard/bookings' },
      { label: 'Reviews', to: '/browse' },
      { label: 'Refunds & cancellation', to: '/contact' },
      { label: 'FAQs', to: '/about' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                <Car size={20} />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">
                Drive<span className="text-accent-400">Nest</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Premium cars and bikes, delivered to your door. Rent with
              transparent pricing, instant confirmation, and 24×7 support.
            </p>
            <div className="mt-6 flex gap-3">
              {[Globe, MessageCircle, Share2, Car].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-300 transition hover:bg-brand-600 hover:text-white"
                  aria-label="social link"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) =>
                  l.to.startsWith('/#') ? (
                    <li key={l.label}>
                      <a
                        href={l.to}
                        className="text-sm text-slate-400 transition hover:text-accent-400"
                      >
                        {l.label}
                      </a>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-sm text-slate-400 transition hover:text-accent-400"
                      >
                        {l.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <MapPin size={18} className="text-accent-400" />
            <span className="text-sm text-slate-400">
              100, MG Road, Bengaluru, Karnataka 560001
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={18} className="text-accent-400" />
            <span className="text-sm text-slate-400">+91 80 4000 1234</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-accent-400" />
            <span className="text-sm text-slate-400">support@drivenest.in</span>
          </div>
          <div className="sm:text-right">
            <span className="text-sm text-slate-500">
              © {new Date().getFullYear()} DriveNest. Demo frontend.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
