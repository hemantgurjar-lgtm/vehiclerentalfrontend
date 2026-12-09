import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Car, Eye, EyeOff, KeyRound } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/input';

interface FormValues {
  email: string;
  password: string;
  remember: boolean;
}

// Demo accounts are listed so reviewers can log in without the backend.
const DEMO = [
  { label: 'Customer', email: 'customer@demo.com' },
  { label: 'Owner', email: 'owner@demo.com' },
  { label: 'Admin', email: 'admin@demo.com' },
];

export function Login() {
  const { login } = useAuth();
  const { notify } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { email: '', password: '', remember: true },
  });

  function afterAuth() {
    const dest = from ?? '/dashboard';
    notify('Welcome back!', 'success');
    navigate(dest, { replace: true });
  }

  function onSubmit(values: FormValues) {
    const res = login(values.email, values.password);
    if (res.ok) {
      afterAuth();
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
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">Sign in to manage your rentals.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email', { required: 'Email is required' })}
            />
            <div className="relative">
              <Input
                label="Password"
                type={show ? 'text' : 'password'}
                placeholder="••••••••"
                error={errors.password?.message}
                {...register('password', { required: 'Password is required' })}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-7 text-slate-400 hover:text-slate-600"
                aria-label={show ? 'Hide password' : 'Show password'}
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  {...register('remember')}
                  className="accent-brand-600"
                />
                Remember me
              </label>
              <a href="#" className="font-semibold text-brand-600 hover:text-brand-700">
                Forgot password?
              </a>
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              Sign in
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-semibold text-slate-400">Quick demo login</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {DEMO.map((d) => (
              <button
                key={d.email}
                onClick={() => {
                  const res = login(d.email, 'demo1234');
                  if (res.ok) afterAuth();
                }}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
              >
                {d.label}
              </button>
            ))}
          </div>

          <p className="mt-5 text-center text-sm text-slate-500">
            <span className="mr-1 flex items-center justify-center gap-1 text-xs text-slate-400">
              <KeyRound size={12} /> Use any password for the demo
            </span>
            New here?{' '}
            <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
