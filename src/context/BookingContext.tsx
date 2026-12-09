import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type { Booking, CancellationReason } from '../types';
import { BOOKINGS } from '../data/bookings';
import * as bookingsService from '../services/bookings';

interface BookingContextValue {
  bookings: Booking[];
  byCustomer: (customerId: string) => Booking[];
  byVehicle: (vehicleId: string) => Booking[];
  byOwner: (ownerId: string) => Booking[];
  get: (id: string) => Booking | undefined;
  create: (input: bookingsService.CreateBookingInput) => Booking;
  cancel: (id: string, reason: CancellationReason) => Booking | undefined;
  extend: (id: string, days: number) => Booking | undefined;
  setStatus: (id: string, status: Booking['status']) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(BOOKINGS);

  const get = useCallback(
    (id: string) => bookings.find((b) => b.id === id),
    [bookings]
  );

  const byCustomer = useCallback(
    (customerId: string) => bookings.filter((b) => b.customerId === customerId),
    [bookings]
  );

  const byVehicle = useCallback(
    (vehicleId: string) => bookings.filter((b) => b.vehicleId === vehicleId),
    [bookings]
  );

  const byOwner = useCallback(
    (ownerId: string) => bookingsService.bookingsForOwner(ownerId),
    []
  );

  const create = useCallback((input: bookingsService.CreateBookingInput) => {
    const booking = bookingsService.createBooking(input);
    setBookings((prev) => [booking, ...prev]);
    return booking;
  }, []);

  const cancel = useCallback(
    (id: string, reason: CancellationReason) => {
      let updated: Booking | undefined;
      setBookings((prev) =>
        prev.map((b) => {
          if (b.id !== id) return b;
          updated = bookingsService.cancelBooking(b, reason);
          return updated;
        })
      );
      return updated;
    },
    []
  );

  const extend = useCallback((id: string, days: number) => {
    let updated: Booking | undefined;
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        updated = bookingsService.extendBooking(b, days);
        return updated;
      })
    );
    return updated;
  }, []);

  const setStatus = useCallback(
    (id: string, status: Booking['status']) => {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status } : b))
      );
    },
    []
  );

  return (
    <BookingContext.Provider
      value={{
        bookings,
        byCustomer,
        byVehicle,
        byOwner,
        get,
        create,
        cancel,
        extend,
        setStatus,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBookings() {
  const ctx = useContext(BookingContext);
  if (!ctx)
    throw new Error('useBookings must be used within a BookingProvider');
  return ctx;
}
