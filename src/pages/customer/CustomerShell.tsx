import { type ReactNode } from 'react';
import { Calendar, LayoutDashboard, Star, User } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';

const NAV = [
  { to: '/dashboard', label: 'Overview', icon: <LayoutDashboard size={18} />, end: true },
  { to: '/dashboard/bookings', label: 'My bookings', icon: <Calendar size={18} /> },
  { to: '/dashboard/reviews', label: 'Reviews', icon: <Star size={18} /> },
  { to: '/dashboard/profile', label: 'Profile', icon: <User size={18} /> },
];

export function CustomerShell({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout accent="customer" roleLabel="Customer" nav={NAV}>
      {children}
    </DashboardLayout>
  );
}
