import type { User } from '../types';

// Demo accounts for the local-state login/register flow.
// (Real auth will be replaced by Laravel Sanctum in a later phase.)
export const USERS: User[] = [
  {
    id: 'u-cust',
    name: 'Ananya Iyer',
    email: 'customer@demo.com',
    phone: '+91 98400 11223',
    role: 'customer',
    licenseNumber: 'KA-0120200012345',
  },
  {
    id: 'u-owner',
    name: 'Rohit Sharma',
    email: 'owner@demo.com',
    phone: '+91 98110 44556',
    role: 'owner',
    businessName: 'Rohit Cars & Bikes',
    location: 'Bengaluru',
  },
  {
    id: 'u-admin',
    name: 'Meera Nair',
    email: 'admin@demo.com',
    phone: '+91 98880 77889',
    role: 'admin',
    title: 'Platform Admin',
  },
  // a couple more customers/owners so admin tables have data
  {
    id: 'u-cust2',
    name: 'Karan Mehta',
    email: 'karan@example.com',
    phone: '+91 90000 22334',
    role: 'customer',
    licenseNumber: 'MH-0520190054321',
  },
  {
    id: 'u-cust3',
    name: 'Sneha Kapoor',
    email: 'sneha@example.com',
    phone: '+91 90000 55667',
    role: 'customer',
    licenseNumber: 'DL-0320180098765',
  },
  {
    id: 'u-owner2',
    name: 'Aarav Motors',
    email: 'aarav@example.com',
    phone: '+91 90101 66778',
    role: 'owner',
    businessName: 'Aarav Motors',
    location: 'Hyderabad',
  },
  {
    id: 'u-owner3',
    name: 'Priya Deshmukh',
    email: 'priya@example.com',
    phone: '+91 90202 88990',
    role: 'owner',
    businessName: 'PD Rentals',
    location: 'Mumbai',
  },
];

export function userById(id: string): User | undefined {
  return USERS.find((u) => u.id === id);
}

export function customers(): User[] {
  return USERS.filter((u) => u.role === 'customer');
}
export function owners(): User[] {
  return USERS.filter((u) => u.role === 'owner');
}
export function admins(): User[] {
  return USERS.filter((u) => u.role === 'admin');
}
