import type { Booking, CancellationReason } from '../types';
import { BOOKINGS } from '../data/bookings';
import { VEHICLES } from '../data/vehicles';

// ---------------------------------------------------------------------------
// Booking service — Phase 1: local-state + mock data; Phase 4: `api` calls.
// ---------------------------------------------------------------------------

export interface CreateBookingInput {
  vehicleId: string;
  vehicle: Booking['vehicle'];
  customerId: string;
  customerName: string;
  customerEmail: string;
  pickupDate: string;
  pickupTime: string;
  dropDate: string;
  dropTime: string;
  days: number;
}

export function getBookings(): Booking[] {
  return BOOKINGS;
}

export function getBooking(id: string): Booking | undefined {
  return BOOKINGS.find((b) => b.id === id);
}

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

export function createBooking(input: CreateBookingInput): Booking {
  const basePrice = input.vehicle.pricePerDay * input.days;
  const taxes = Math.round(basePrice * 0.12);
  const delivery = 250;
  return {
    id: `bk-${Date.now()}`,
    vehicleId: input.vehicleId,
    vehicle: input.vehicle,
    customerId: input.customerId,
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    pickupDate: input.pickupDate,
    pickupTime: input.pickupTime,
    dropDate: input.dropDate,
    dropTime: input.dropTime,
    days: input.days,
    basePrice,
    charges: {
      base: basePrice,
      taxes,
      delivery,
      total: basePrice + taxes + delivery,
    },
    status: 'pending',
    createdAt: new Date().toISOString(),
    paymentMethod: 'Razorpay (demo)',
  };
}

export function cancelBooking(
  booking: Booking,
  reason: CancellationReason
): Booking {
  // Refund heuristic: full refund for cancellations > 48h before pickup.
  const hoursUntilPickup =
    (new Date(booking.pickupDate + 'T' + booking.pickupTime).getTime() -
      Date.now()) /
    3_600_000;
  const refund = hoursUntilPickup > 48 ? booking.charges.total : 0;
  return {
    ...booking,
    status: 'cancelled',
    cancellationReason: reason,
    refundAmount: refund,
  };
}

export function extendBooking(booking: Booking, extraDays: number): Booking {
  const basePrice = booking.vehicle.pricePerDay * extraDays;
  const taxes = Math.round(basePrice * 0.12);
  const delivery = 250;
  const total = booking.charges.total + basePrice + taxes + delivery;
  return {
    ...booking,
    days: booking.days + extraDays,
    basePrice: booking.basePrice + basePrice,
    charges: {
      ...booking.charges,
      delivery: booking.charges.delivery + delivery,
      total,
    },
  };
}
