import type { Booking, Vehicle } from '../types';
import { addDays, todayISO } from '../utils';
import { VEHICLES } from './vehicles';

// Booking records reference vehicles/users by id and carry a flattened
// `vehicle` snapshot so lists render without a second lookup.

const T = todayISO();

const vehicleSnap = (v: Vehicle): Booking['vehicle'] => ({
  id: v.id,
  name: v.name,
  make: v.make,
  model: v.model,
  category: v.category,
  image: v.image,
  pricePerDay: v.pricePerDay,
  location: v.location,
});

function mk(
  id: string,
  vehicleId: string,
  vehicle: Booking['vehicle'],
  customer: { id: string; name: string; email: string },
  pickupOffset: number,
  days: number,
  status: Booking['status'],
  extra?: Partial<Booking>
): Booking {
  const basePrice = vehicle.pricePerDay * days;
  const taxes = Math.round(basePrice * 0.12);
  const delivery = 250;
  return {
    id,
    vehicleId,
    vehicle,
    customerId: customer.id,
    customerName: customer.name,
    customerEmail: customer.email,
    pickupDate: addDays(T, pickupOffset),
    pickupTime: '10:00',
    dropDate: addDays(T, pickupOffset + days),
    dropTime: '18:00',
    days,
    basePrice,
    charges: { base: basePrice, taxes, delivery, total: basePrice + taxes + delivery },
    status,
    createdAt: addDays(T, pickupOffset - 2),
    paymentMethod: 'Razorpay (demo)',
    ...extra,
  } as Booking;
}

export const BOOKINGS: Booking[] = [
  mk('bk1', 'v2', vehicleSnap(VEHICLES[1]), { id: 'u-cust', name: 'Ananya Iyer', email: 'customer@demo.com' }, 5, 4, 'confirmed'),
  mk('bk2', 'v1', vehicleSnap(VEHICLES[0]), { id: 'u-cust', name: 'Ananya Iyer', email: 'customer@demo.com' }, -3, 3, 'active'),
  mk('bk3', 'b1', vehicleSnap(VEHICLES[8]), { id: 'u-cust', name: 'Ananya Iyer', email: 'customer@demo.com' }, -40, 7, 'completed'),
  mk('bk4', 'v6', vehicleSnap(VEHICLES[5]), { id: 'u-cust', name: 'Ananya Iyer', email: 'customer@demo.com' }, -80, 2, 'cancelled', { cancellationReason: 'Schedule change', refundAmount: 1800 }),
  mk('bk5', 'v4', vehicleSnap(VEHICLES[3]), { id: 'u-cust2', name: 'Karan Mehta', email: 'karan@example.com' }, 2, 6, 'pending'),
  mk('bk6', 'b2', vehicleSnap(VEHICLES[9]), { id: 'u-cust2', name: 'Karan Mehta', email: 'karan@example.com' }, -10, 3, 'completed'),
  mk('bk7', 'v3', vehicleSnap(VEHICLES[2]), { id: 'u-cust3', name: 'Sneha Kapoor', email: 'sneha@example.com' }, 1, 5, 'confirmed'),
  mk('bk8', 'v5', vehicleSnap(VEHICLES[4]), { id: 'u-cust3', name: 'Sneha Kapoor', email: 'sneha@example.com' }, -5, 2, 'active'),
  mk('bk9', 'b3', vehicleSnap(VEHICLES[10]), { id: 'u-cust', name: 'Ananya Iyer', email: 'customer@demo.com' }, 12, 3, 'pending'),
  mk('bk10', 'v7', vehicleSnap(VEHICLES[6]), { id: 'u-cust2', name: 'Karan Mehta', email: 'karan@example.com' }, -60, 4, 'completed'),
  mk('bk11', 'b4', vehicleSnap(VEHICLES[11]), { id: 'u-cust3', name: 'Sneha Kapoor', email: 'sneha@example.com' }, -20, 5, 'cancelled', { cancellationReason: 'Found a better vehicle', refundAmount: 2100 }),
];

export function bookingsForCustomer(customerId: string): Booking[] {
  return BOOKINGS.filter((b) => b.customerId === customerId);
}

export function bookingsForVehicle(vehicleId: string): Booking[] {
  return BOOKINGS.filter((b) => b.vehicleId === vehicleId);
}

export function bookingsForOwner(ownerId: string): Booking[] {
  const owned = new Set(VEHICLES.filter((v) => v.ownerId === ownerId).map((v) => v.id));
  return BOOKINGS.filter((b) => owned.has(b.vehicleId));
}
