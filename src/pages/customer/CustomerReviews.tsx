import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Send, Star, Trash2 } from 'lucide-react';
import { CustomerShell } from './CustomerShell';
import { useAuth } from '../../context/AuthContext';
import { useVehicles } from '../../context/VehicleContext';
import { useNotifications } from '../../context/NotificationContext';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Input, Select, Textarea } from '../../components/common/input';
import { RatingStars } from '../../components/common/RatingStars';
import { EmptyState } from '../../components/common/EmptyState';
import { timeAgo } from '../../utils';
import type { Review } from '../../types';

interface MyReview extends Review {
  vehicleName: string;
  vehicleImage: string;
}

export function CustomerReviews() {
  return (
    <CustomerShell>
      <CustomerReviewsBody />
    </CustomerShell>
  );
}

function CustomerReviewsBody() {
  const { user } = useAuth();
  const { vehicles } = useVehicles();
  const { notify } = useNotifications();

  const [written, setWritten] = useState<MyReview[]>([]);
  const [vehicleId, setVehicleId] = useState('');
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const vehicle = vehicles.find((v) => v.id === vehicleId);

  function reset() {
    setVehicleId('');
    setRating(0);
    setTitle('');
    setBody('');
  }

  function submit() {
    if (!vehicle) {
      notify('Pick a vehicle to review first.', 'error');
      return;
    }
    if (rating === 0) {
      notify('Tap a star to choose your rating.', 'error');
      return;
    }
    const review: MyReview = {
      id: `mr-${Date.now()}`,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      vehicleImage: vehicle.image,
      customerName: user?.name ?? 'You',
      customerEmail: user?.email ?? 'you',
      rating,
      title: title.trim() || `${vehicle.name} review`,
      body: body.trim(),
      createdAt: new Date().toISOString(),
    };
    setWritten((prev) => [review, ...prev]);
    notify('Thanks! Your review has been published.', 'success');
    reset();
  }

  function remove(id: string) {
    setWritten((prev) => prev.filter((r) => r.id !== id));
    notify('Review removed.', 'info');
  }

  const avg =
    written.length > 0
      ? Math.round(
          (written.reduce((s, r) => s + r.rating, 0) / written.length) * 10
        ) / 10
      : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reviews"
        description="Rate the vehicles you've driven and read back on what you've written."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Write a review */}
        <Card>
          <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Star size={16} className="text-accent-500" /> Write a review
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Share how the vehicle was — it helps other drivers.
          </p>

          <div className="mt-5 space-y-4">
            <Select
              label="Vehicle"
              value={vehicleId}
              onChange={(e) => setVehicleId(e.target.value)}
            >
              <option value="" disabled>
                Choose a vehicle…
              </option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} · {v.location}
                </option>
              ))}
            </Select>

            <div>
              <p className="mb-1.5 text-sm font-medium text-slate-700">Your rating</p>
              <RatingStars value={rating} onChange={setRating} size={28} />
            </div>

            <Input
              label="Headline"
              placeholder="e.g. Smooth highway cruiser"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <div>
              <Textarea
                label="Your review"
                placeholder="What stood out about the vehicle and the experience?"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </div>

            <Button leftIcon={<Send size={16} />} onClick={submit}>
              Publish review
            </Button>
          </div>
        </Card>

        {/* Your reviews */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <MessageSquare size={16} className="text-brand-600" /> Your reviews
            </p>
            {written.length > 0 && (
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <RatingStars value={avg} size={14} />
                <b className="text-slate-900">{avg.toFixed(1)}</b>
              </span>
            )}
          </div>

          {written.length === 0 ? (
            <EmptyState
              icon={<MessageSquare size={22} />}
              title="No reviews yet"
              description="Reviews you publish will appear here."
            />
          ) : (
            <div className="space-y-3">
              {written.map((r) => (
                <div
                  key={r.id}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <img
                    src={r.vehicleImage}
                    alt={r.vehicleName}
                    className="h-16 w-24 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/vehicles/${r.vehicleId}`}
                          className="truncate text-sm font-bold text-slate-900 hover:text-brand-600"
                        >
                          {r.vehicleName}
                        </Link>
                        <RatingStars value={r.rating} size={12} />
                      </div>
                      <button
                        onClick={() => remove(r.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"
                        aria-label="Delete review"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-800">{r.title}</p>
                    {r.body && (
                      <p className="mt-0.5 text-sm text-slate-500">{r.body}</p>
                    )}
                    <p className="mt-1 text-xs text-slate-400">{timeAgo(r.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* How ratings help */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-bold text-slate-900">Why we ask for reviews</p>
        <p className="mt-1 max-w-2xl text-sm text-slate-500">
          Reviews are the heart of a transparent marketplace. They keep owners honest, help
          renters pick the right vehicle, and feed straight into each vehicle's public
          rating on DriveNest.
        </p>
      </div>
    </div>
  );
}
