import { Link } from 'react-router-dom';
import { Fuel, MapPin, Star, Users, Gauge } from 'lucide-react';
import type { Vehicle } from '../../types';
import { formatCurrency } from '../../utils';
import { Badge } from '../common/Badge';

const statusTone: Record<Vehicle['status'], 'success' | 'warning' | 'danger'> = {
  available: 'success',
  maintenance: 'warning',
  rented: 'danger',
};

export function VehicleCard({ vehicle, compact = false }: { vehicle: Vehicle; compact?: boolean }) {
  return (
    <Link
      to={`/vehicles/${vehicle.id}`}
      className="card-lift group block overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <Badge tone="neutral" className="bg-white/90 backdrop-blur">
            {vehicle.category === 'car' ? 'Car' : 'Bike'} · {vehicle.type}
          </Badge>
        </div>
        <div className="absolute right-3 top-3">
          <Badge tone={statusTone[vehicle.status]} className="capitalize">
            {vehicle.status}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
          <span className="rounded-lg bg-black/55 px-2 py-1 text-xs font-semibold backdrop-blur">
            {vehicle.year}
          </span>
          <span className="flex items-center gap-1 rounded-lg bg-black/55 px-2 py-1 text-xs font-semibold backdrop-blur">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            {vehicle.rating}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-slate-900">{vehicle.name}</h3>
            <p className="text-xs text-slate-500">{vehicle.make} {vehicle.model}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-extrabold text-brand-700">
              {formatCurrency(vehicle.pricePerDay)}
            </p>
            <p className="text-xs text-slate-400">/day</p>
          </div>
        </div>

        {!compact && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Users size={13} /> {vehicle.seats} seats
            </span>
            <span className="flex items-center gap-1">
              <Fuel size={13} /> {vehicle.fuel}
            </span>
            <span className="flex items-center gap-1">
              <Gauge size={13} /> {vehicle.mileage}
            </span>
          </div>
        )}

        <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
          <MapPin size={13} />
          <span>{vehicle.location}</span>
          <span className="ml-1 text-slate-300">·</span>
          <span className="ml-1">{vehicle.ownerName}</span>
        </div>
      </div>
    </Link>
  );
}
