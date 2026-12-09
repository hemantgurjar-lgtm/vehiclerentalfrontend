import type { Vehicle, VehicleCategory, VehicleDocument } from '../types';
import { VEHICLES } from '../data/vehicles';

// ---------------------------------------------------------------------------
// Vehicle service — Phase 1 returns mock data; Phase 4 swaps bodies for
// `api.get(...)` calls without changing call sites.
// ---------------------------------------------------------------------------

export interface VehicleFilters {
  search?: string;
  category?: VehicleCategory;
  location?: string;
  type?: string;
  fuel?: string;
  transmission?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

function matches(v: Vehicle, f: VehicleFilters): boolean {
  if (f.search) {
    const q = f.search.toLowerCase();
    if (
      !v.name.toLowerCase().includes(q) &&
      !v.make.toLowerCase().includes(q) &&
      !v.type.toLowerCase().includes(q)
    )
      return false;
  }
  if (f.category && v.category !== f.category) return false;
  if (f.location && v.location !== f.location) return false;
  if (f.type && v.type !== f.type) return false;
  if (f.fuel && v.fuel !== f.fuel) return false;
  if (f.transmission && v.transmission !== f.transmission) return false;
  if (f.minPrice != null && v.pricePerDay < f.minPrice) return false;
  if (f.maxPrice != null && v.pricePerDay > f.maxPrice) return false;
  return true;
}

function sort(list: Vehicle[], by: VehicleFilters['sortBy']): Vehicle[] {
  const arr = [...list];
  switch (by) {
    case 'price-asc':
      return arr.sort((a, b) => a.pricePerDay - b.pricePerDay);
    case 'price-desc':
      return arr.sort((a, b) => b.pricePerDay - a.pricePerDay);
    case 'rating':
      return arr.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return arr.sort((a, b) => b.year - a.year);
    default:
      return arr.sort((a, b) => a.distanceKm - b.distanceKm);
  }
}

export function getVehicles(filters: VehicleFilters = {}): Vehicle[] {
  const filtered = VEHICLES.filter((v) => matches(v, filters));
  return sort(filtered, filters.sortBy ?? 'relevance');
}

export function getVehicle(id: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.id === id);
}

export function popularVehicles(category?: VehicleCategory, limit = 4): Vehicle[] {
  const list = VEHICLES.filter((v) => !category || v.category === category);
  return [...list].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, limit);
}

// Owner-side CRUD operates in-memory; the provider keeps its own copy so
// Add/Edit/Delete reflect in the UI during a session.
export function documentLabel(d: VehicleDocument): string {
  return d.type;
}

export function vehiclesForOwner(ownerId: string): Vehicle[] {
  return VEHICLES.filter((v) => v.ownerId === ownerId);
}
