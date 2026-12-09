// ---------------------------------------------------------------------------
// Domain types for the Vehicle Rental Platform (frontend, Phase 1)
// These model the data shapes the future Laravel API will return. Keeping
// them here decouples components from mock data and from any API client.
// ---------------------------------------------------------------------------

export type VehicleCategory = 'car' | 'bike';

export type FuelType =
  | 'Petrol'
  | 'Diesel'
  | 'Electric'
  | 'Hybrid'
  | 'CNG'
  | 'LPG';

export type Transmission = 'Automatic' | 'Manual';

export type SeatCount = 2 | 4 | 5 | 6 | 7;

export type DocumentStatus =
  | 'pending'
  | 'verified'
  | 'rejected'
  | 'expired';

export type OwnerDocumentType =
  | 'RC'
  | 'Insurance'
  | 'Fitness Certificate'
  | 'Owner ID Proof';

export interface VehicleDocument {
  id: string;
  type: OwnerDocumentType;
  status: DocumentStatus;
  submittedAt: string; // ISO date
  expiry?: string; // ISO date
}

export interface Vehicle {
  id: string;
  name: string;
  make: string;
  model: string;
  year: number;
  category: VehicleCategory;
  type: string; // e.g. SUV, Sedan, Hatchback, Motorcycle, Scooter
  image: string;
  gallery: string[];
  pricePerDay: number; // INR
  location: string;
  fuel: FuelType;
  transmission: Transmission;
  seats: number;
  mileage: string; // e.g. "8 km/l" or "1.6 L/100km"
  rating: number; // 0-5
  reviewCount: number;
  ownerId: string;
  ownerName: string;
  features: string[];
  description: string;
  status: 'available' | 'rented' | 'maintenance';
  documents: VehicleDocument[];
  distanceKm: number; // distance from user (for "near you" sorting)
}

export type UserRole = 'customer' | 'owner' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  // customer
  licenseNumber?: string;
  // owner
  businessName?: string;
  location?: string;
  // admin
  title?: string;
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'active'
  | 'completed'
  | 'cancelled';

export type CancellationReason =
  | 'Schedule change'
  | 'Found a better vehicle'
  | 'Price too high'
  | 'Not needed anymore'
  | 'Other';

export interface Booking {
  id: string;
  vehicleId: string;
  vehicle: Pick<
    Vehicle,
    'id' | 'name' | 'make' | 'model' | 'category' | 'image' | 'pricePerDay' | 'location'
  >;
  customerId: string;
  customerName: string;
  customerEmail: string;
  pickupDate: string; // ISO date
  pickupTime: string; // "HH:mm"
  dropDate: string; // ISO date
  dropTime: string;
  days: number;
  basePrice: number;
  charges: {
    base: number;
    taxes: number;
    delivery: number;
    total: number;
  };
  status: BookingStatus;
  createdAt: string;
  cancellationReason?: CancellationReason;
  refundAmount?: number;
  paymentMethod: string;
}

export interface Review {
  id: string;
  vehicleId: string;
  customerName: string;
  customerEmail: string;
  rating: number; // 1-5
  title: string;
  body: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface StatCardData {
  label: string;
  value: string;
  delta?: number; // % vs previous period
  icon: string; // lucide icon name
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  bookings: number;
}

export interface CategorySplit {
  name: string;
  value: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  kind: 'booking' | 'vehicle' | 'payment' | 'review' | 'user';
}
