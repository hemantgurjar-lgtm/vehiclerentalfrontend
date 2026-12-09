import { useForm } from 'react-hook-form';
import { IdCard, Mail, Phone, Save, User as UserIcon } from 'lucide-react';
import { CustomerShell } from './CustomerShell';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Card, CardHeader } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/input';
import { initials } from '../../utils';

interface ProfileForm {
  name: string;
  email: string;
  phone: string;
  licenseNumber: string;
}

export function CustomerProfile() {
  return (
    <CustomerShell>
      <CustomerProfileBody />
    </CustomerShell>
  );
}

function CustomerProfileBody() {
  const { user, updateProfile } = useAuth();
  const { notify } = useNotifications();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileForm>({
    defaultValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
      licenseNumber: user?.licenseNumber ?? '',
    },
  });

  function onSubmit(values: ProfileForm) {
    updateProfile({
      name: values.name,
      phone: values.phone,
      licenseNumber: values.licenseNumber,
    });
    notify('Profile updated.', 'success');
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Keep your details and driving licence up to date."
      />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Identity card */}
        <Card padded={false}>
          <div className="flex flex-col items-center gap-3 bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-8 text-center text-white">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-xl font-extrabold ring-2 ring-white/30">
              {user ? initials(user.name) : '?'}
            </span>
            <div>
              <p className="text-lg font-bold">{user?.name}</p>
              <p className="text-sm text-brand-100">{user?.email}</p>
            </div>
            <span className="mt-1 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              {user?.role}
            </span>
          </div>
          <div className="space-y-3 p-5">
            <p className="flex items-center gap-2 text-sm text-slate-600">
              <Mail size={15} className="text-slate-400" /> {user?.email}
            </p>
            <p className="flex items-center gap-2 text-sm text-slate-600">
              <Phone size={15} className="text-slate-400" />
              {user?.phone || 'No phone on file'}
            </p>
            <p className="flex items-center gap-2 text-sm text-slate-600">
              <IdCard size={15} className="text-slate-400" />
              {user?.licenseNumber ? (
                <span className="font-mono text-xs">{user.licenseNumber}</span>
              ) : (
                <span className="text-slate-400">No licence on file</span>
              )}
            </p>
          </div>
        </Card>

        {/* Edit form */}
        <Card>
          <CardHeader
            title="Edit details"
            subtitle="Your contact info is shared with owners when you book."
          />
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Full name"
                error={errors.name?.message}
                {...register('name', {
                  required: 'Name is required',
                  minLength: { value: 3, message: 'Enter at least 3 characters' },
                })}
              />
              <Input
                label="Phone"
                placeholder="+91 90000 00000"
                error={errors.phone?.message}
                {...register('phone', {
                  required: 'Phone is required',
                  minLength: { value: 8, message: 'Enter a valid phone number' },
                })}
              />
            </div>
            <Input
              label="Email (cannot be changed in the demo)"
              type="email"
              disabled
              {...register('email', { required: 'Email is required' })}
            />
            <Input
              label="Driving licence no."
              placeholder="KA-0120200012345"
              error={errors.licenseNumber?.message}
              {...register('licenseNumber', {
                required: 'A licence number is required to rent a vehicle',
              })}
            />
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-xs text-slate-400">
                <UserIcon size={13} /> Changes are saved locally for this demo.
              </p>
              <Button type="submit" leftIcon={<Save size={15} />} disabled={isSubmitting}>
                Save changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
