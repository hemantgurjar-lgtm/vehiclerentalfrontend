import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Car, ShieldCheck, User } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/input';
import { cn } from '../../utils/cn';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
}

type Role = 'customer' | 'owner';

export function Register() {
  const [role, setRole] = useState<Role>('customer');
  const [show, setShow] = useState(false);
  const { register } = useAuth();
  const { notify } = useNotifications();
  const navigate = useNavigate();

  const {
    register: rh,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirm: '',
    },
  });

  function onSubmit(values: FormValues) {
    if (values.password !== values.confirm) {
      notify('Passwords do not match.', 'error');
      return;
    }
    const res = register({
      name: values.name,
      email: values.email,
      password: values.password,
      role,
    });
    if (res.ok) {
      notify(res.message, 'success');
      navigate(role === 'owner' ? '/owner/dashboard' : '/dashboard');
    } else {
      notify(res.message, 'error');
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-900 text-accent-400">
            <Car size={24} />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Create your account</h1>
          <p className="mt-1 text-sm text-slate-500">
            Start renting in under two minutes.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {/* Role toggle */}
          <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={cn(
                'flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition',
                role === 'customer'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              <User size={15} /> I rent
            </button>
            <button
              type="button"
              onClick={() => setRole('owner')}
              className={cn(
                'flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition',
                role === 'owner'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              <Building2 size={15} /> I own
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full name"
              placeholder={role === 'owner' ? 'Your business name' : 'Your name'}
              error={errors.name?.message}
              {...rh('name', {
                required: 'Name is required',
                minLength: { value: 3, message: 'Enter at least 3 characters' },
              })}
            />
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...rh('email', {
                required: 'Email is required',
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: 'Enter a valid email address',
                },
              })}
            />
            <Input
              label="Phone"
              placeholder="+91 90000 00000"
              error={errors.phone?.message}
              {...rh('phone', {
                required: 'Phone number is required',
                minLength: { value: 8, message: 'Enter a valid phone number' },
              })}
            />
            <div className="relative">
              <Input
                label="Password"
                type={show ? 'text' : 'password'}
                placeholder="Minimum 6 characters"
                error={errors.password?.message}
                {...rh('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'At least 6 characters' },
                })}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-7 text-slate-400 hover:text-slate-600"
                aria-label="Toggle password"
              >
                {show ? <ShieldCheck size={16} /> : <ShieldCheck size={16} />}
              </button>
            </div>
            <Input
              label="Confirm password"
              type={show ? 'text' : 'password'}
              placeholder="Re-enter password"
              error={
                watch('confirm') && watch('confirm') !== watch('password')
                  ? 'Passwords do not match'
                  : errors.confirm?.message
              }
              {...rh('confirm', { required: 'Please confirm your password' })}
            />

            <Button type="submit" size="lg" className="w-full">
              {role === 'owner' ? 'Register as owner' : 'Create account'}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
