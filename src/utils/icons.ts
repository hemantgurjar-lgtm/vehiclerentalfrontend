import {
  Calendar,
  Car,
  Gauge,
  Key,
  ShieldCheck,
  Star,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

// Maps the icon-name strings used in data modules to Lucide components.
const REGISTRY: Record<string, LucideIcon> = {
  users: Users,
  shield: ShieldCheck,
  car: Car,
  calendar: Calendar,
  wallet: Wallet,
  key: Key,
  gauge: Gauge,
  star: Star,
};

export function resolveIcon(name: string): LucideIcon {
  return REGISTRY[name] ?? Car;
}
