import { useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Car, Home, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { cn } from '../../utils/cn';
import { initials } from '../../utils';

export interface DashboardNavItem {
  to: string;
  label: string;
  icon: ReactNode;
  end?: boolean;
}

const ACCENTS = {
  customer: 'bg-brand-600',
  owner: 'bg-accent-500',
  admin: 'bg-violet-500',
} as const;

export function DashboardLayout({
  accent = 'customer',
  roleLabel,
  nav,
  children,
}: {
  accent?: keyof typeof ACCENTS;
  roleLabel: string;
  nav: DashboardNavItem[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { notify } = useNotifications();
  const navigate = useNavigate();
  const accentBar = ACCENTS[accent];

  function onLogout() {
    logout();
    notify('You have been signed out.', 'info');
    navigate('/');
  }

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-5 py-5">
        <span
          className={cn(
            'flex h-9 w-9 items-center justify-center rounded-xl text-white',
            accentBar
          )}
        >
          <Car size={19} />
        </span>
        <div>
          <p className="text-base font-extrabold tracking-tight text-slate-900">
            Drive<span className="text-brand-600">Nest</span>
          </p>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            {roleLabel}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                isActive
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-100 p-3">
        {user && (
          <div className="mb-2 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <span
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold text-white',
                accentBar
              )}
            >
              {initials(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {user.name}
              </p>
              <p className="truncate text-xs capitalize text-slate-500">
                {user.role}
              </p>
            </div>
          </div>
        )}
        <div className="flex flex-col gap-1">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <Home size={17} /> Back to site
          </Link>
          <button
            onClick={onLogout}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
          >
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink-900/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-white shadow-xl">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <button
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="text-sm font-bold text-slate-900">
              {roleLabel} dashboard
            </p>
            <p className="text-xs text-slate-500">
              {user ? `Signed in as ${user.email}` : 'Guest'}
            </p>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
