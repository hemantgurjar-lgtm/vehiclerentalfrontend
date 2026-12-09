import { Badge } from '../common/Badge';
import type { BookingStatus, DocumentStatus, Vehicle } from '../../types';

export const BOOKING_TONE: Record<
  BookingStatus,
  'success' | 'warning' | 'danger' | 'info' | 'neutral'
> = {
  pending: 'warning',
  confirmed: 'info',
  active: 'success',
  completed: 'neutral',
  cancelled: 'danger',
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge tone={BOOKING_TONE[status]}>
      <span className="capitalize">{status}</span>
    </Badge>
  );
}

const DOC_TONE: Record<
  DocumentStatus,
  'success' | 'warning' | 'danger' | 'neutral'
> = {
  verified: 'success',
  pending: 'warning',
  rejected: 'danger',
  expired: 'danger',
};

export function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  return (
    <Badge tone={DOC_TONE[status]}>
      <span className="capitalize">{status}</span>
    </Badge>
  );
}

export function VehicleStatusPill({ vehicle }: { vehicle: Vehicle }) {
  const tone =
    vehicle.status === 'available'
      ? 'success'
      : vehicle.status === 'maintenance'
        ? 'warning'
        : 'danger';
  return (
    <Badge tone={tone}>
      <span className="capitalize">{vehicle.status}</span>
    </Badge>
  );
}
