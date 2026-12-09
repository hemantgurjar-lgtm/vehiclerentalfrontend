import type { ActivityItem, CategorySplit, RevenuePoint, StatCardData } from '../types';

// ------------------------------------------------------------------ ADMIN

export const ADMIN_STATS: StatCardData[] = [
  { label: 'Total Users', value: '12,480', delta: 8.2, icon: 'users' },
  { label: 'Vehicle Owners', value: '1,320', delta: 4.1, icon: 'shield' },
  { label: 'Vehicles', value: '3,964', delta: 12.5, icon: 'car' },
  { label: 'Total Bookings', value: '48,210', delta: 9.7, icon: 'calendar' },
];

export const REVENUE_TREND: RevenuePoint[] = [
  { month: 'Mar', revenue: 1820000, bookings: 1240 },
  { month: 'Apr', revenue: 2100000, bookings: 1420 },
  { month: 'May', revenue: 2450000, bookings: 1610 },
  { month: 'Jun', revenue: 2380000, bookings: 1580 },
  { month: 'Jul', revenue: 2760000, bookings: 1810 },
  { month: 'Aug', revenue: 3120000, bookings: 2050 },
];

export const BOOKINGS_BY_CATEGORY: CategorySplit[] = [
  { name: 'SUV', value: 38 },
  { name: 'Sedan', value: 27 },
  { name: 'Bikes', value: 21 },
  { name: 'Sports', value: 8 },
  { name: 'Other', value: 6 },
];

export const ADMIN_ACTIVITY: ActivityItem[] = [
  { id: 'a1', title: 'New owner onboarding', detail: 'Aarav Motors verified and approved', time: '2025-06-01T09:24:00', kind: 'user' },
  { id: 'a2', title: 'Booking confirmed', detail: 'Toyota Fortuner · Ananya Iyer', time: '2025-06-01T08:10:00', kind: 'booking' },
  { id: 'a3', title: 'Payment settled', detail: '₹17,500 · BMW 3 Series', time: '2025-05-31T17:45:00', kind: 'payment' },
  { id: 'a4', title: 'Document flagged', detail: 'Insurance expired · Tata Harrier', time: '2025-05-31T11:02:00', kind: 'vehicle' },
  { id: 'a5', title: 'New 5-star review', detail: 'KTM Duke 390 · Devraj', time: '2025-05-30T14:30:00', kind: 'review' },
];

// ------------------------------------------------------------------ OWNER

export const OWNER_STATS: StatCardData[] = [
  { label: 'Total Earnings', value: '₹2,41,500', delta: 6.4, icon: 'wallet' },
  { label: 'Active Rentals', value: '2', delta: 0, icon: 'key' },
  { label: 'Occupancy', value: '74%', delta: 3.2, icon: 'gauge' },
  { label: 'Ratings', value: '4.8', delta: 0.2, icon: 'star' },
];

export const OWNER_EARNINGS: RevenuePoint[] = [
  { month: 'Jan', revenue: 38200, bookings: 12 },
  { month: 'Feb', revenue: 41500, bookings: 14 },
  { month: 'Mar', revenue: 45800, bookings: 15 },
  { month: 'Apr', revenue: 40100, bookings: 13 },
  { month: 'May', revenue: 48900, bookings: 16 },
  { month: 'Jun', revenue: 52300, bookings: 18 },
];

export const OWNER_VEHICLE_SPLIT: CategorySplit[] = [
  { name: 'BMW 3 Series', value: 34 },
  { name: 'Tesla Model 3', value: 28 },
  { name: 'Royal Enfield', value: 21 },
  { name: 'Vespa', value: 17 },
];

export const OWNER_ACTIVITY: ActivityItem[] = [
  { id: 'oa1', title: 'Booking confirmed', detail: 'BMW 3 Series · 3 days · Ananya Iyer', time: '2025-06-01T10:00:00', kind: 'booking' },
  { id: 'oa2', title: 'Payout processed', detail: '₹9,600 to your bank account', time: '2025-05-30T09:00:00', kind: 'payment' },
  { id: 'oa3', title: 'New 5-star review', detail: 'Tesla Model 3 · Vikram R', time: '2025-05-29T18:20:00', kind: 'review' },
  { id: 'oa4', title: 'Maintenance logged', detail: 'Vespa Primavera · service due', time: '2025-05-28T12:40:00', kind: 'vehicle' },
];

export const TOP_VEHICLES_RANKING = [
  { name: 'BMW 3 Series', value: 100 },
  { name: 'Tesla Model 3', value: 86 },
  { name: 'Royal Enfield', value: 71 },
  { name: 'Vespa', value: 54 },
  { name: 'Fortuner', value: 38 },
];
