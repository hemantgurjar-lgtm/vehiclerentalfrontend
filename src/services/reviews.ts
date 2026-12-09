import type { Review } from '../types';
import { REVIEWS } from '../data/reviews';

// ---------------------------------------------------------------------------
// Reviews service — Phase 1: mock data; Phase 4: `api` endpoints.
// ---------------------------------------------------------------------------

export function getReviewsForVehicle(vehicleId: string): Review[] {
  return REVIEWS.filter((r) => r.vehicleId === vehicleId);
}

export function addReview(
  input: Omit<Review, 'id' | 'createdAt'>
): Review {
  return {
    ...input,
    id: `r-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
}

export function ratingDistribution(reviews: Review[]): number[] {
  const dist = [0, 0, 0, 0, 0];
  for (const r of reviews) {
    dist[Math.max(0, Math.min(4, Math.round(r.rating) - 1))] += 1;
  }
  return dist; // index 0 = 1 star … index 4 = 5 stars
}
