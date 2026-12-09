import type { Review, Testimonial } from '../types';

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    vehicleId: 'v1',
    customerName: 'Vikram R',
    customerEmail: 'vikram@example.com',
    rating: 5,
    title: 'Flawless experience',
    body: 'Car was spotless, pickup was on time and the paperwork took five minutes. Would book again.',
    createdAt: '2025-01-18',
  },
  {
    id: 'r2',
    vehicleId: 'v1',
    customerName: 'Ishaan K',
    customerEmail: 'ishaan@example.com',
    rating: 4,
    title: 'Great drive, minor ding',
    body: 'Handled beautifully on the highway. Docking a star for a pre-existing scratch that wasn’t disclosed.',
    createdAt: '2025-02-03',
  },
  {
    id: 'r3',
    vehicleId: 'v2',
    customerName: 'Neha S',
    customerEmail: 'neha@example.com',
    rating: 5,
    title: 'Perfect for the family trip',
    body: 'The Fortuner was comfortable with all seven of us plus luggage. AC worked great even in traffic.',
    createdAt: '2025-01-29',
  },
  {
    id: 'r4',
    vehicleId: 'v3',
    customerName: 'Arjun P',
    customerEmail: 'arjun@example.com',
    rating: 4,
    title: 'Reliable and affordable',
    body: 'Best value SUV in the list. Good mileage, easy to drive. Suggest the manual if you know your way around.',
    createdAt: '2025-02-11',
  },
  {
    id: 'r5',
    vehicleId: 'b1',
    customerName: 'Tanvi M',
    customerEmail: 'tanvi@example.com',
    rating: 5,
    title: 'Adventure done right',
    body: 'Took the Himalayan 450 out to the Western Ghats. Absorbed every bump and still had plenty of torque left.',
    createdAt: '2025-02-05',
  },
  {
    id: 'r6',
    vehicleId: 'b2',
    customerName: 'Devraj',
    customerEmail: 'devraj@example.com',
    rating: 5,
    title: 'Pure fun',
    body: 'The quickshifter is addictive. Well maintained, full tank, zero rattles.',
    createdAt: '2025-01-22',
  },
  {
    id: 'r7',
    vehicleId: 'b3',
    customerName: 'Zoya',
    customerEmail: 'zoya@example.com',
    rating: 4,
    title: 'My daily ride for a week',
    body: 'Great bike for zipping through the city. A touch stiff on the suspension but otherwise lovely.',
    createdAt: '2025-02-14',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rahul Vardhan',
    role: 'Frequent Renter, Bengaluru',
    quote:
      'I’ve used a lot of car rental services. This is the first one that feels genuinely premium — the vehicles are well-maintained and the whole process is refreshingly smooth.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: 't2',
    name: 'Aisha Khan',
    role: 'Weekend Traveller, Goa',
    quote:
      'Renting a Vespa and gliding through the coastal roads was a dream come true. The booking took less than five minutes and delivery was right on schedule.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: 't3',
    name: 'Mohammed Faisal',
    role: 'Corporate Account, Hyderabad',
    quote:
      'We rent SUVs for our client drives monthly. Consistent quality, transparent pricing, and the team has always been quick to respond.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a3dddeb5f7a?auto=format&fit=crop&w=120&q=80',
  },
];

export function reviewsForVehicle(vehicleId: string): Review[] {
  return REVIEWS.filter((r) => r.vehicleId === vehicleId);
}

export function averageRatingFor(vehicleId: string): number {
  const list = reviewsForVehicle(vehicleId);
  if (list.length === 0) return 0;
  return Math.round((list.reduce((sum, r) => sum + r.rating, 0) / list.length) * 10) / 10;
}
