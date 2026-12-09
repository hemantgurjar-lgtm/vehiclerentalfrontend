import { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNotifications } from '../../context/NotificationContext';
import { Button } from '../../components/common/Button';
import { Input, Select, Textarea } from '../../components/common/input';

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const CONTACT = [
  { icon: Phone, label: 'Call us', value: '+91 80 4000 1234' },
  { icon: Mail, label: 'Email us', value: 'support@drivenest.in' },
  { icon: MapPin, label: 'Visit us', value: '100, MG Road, Bengaluru 560001' },
  { icon: Clock, label: 'Support hours', value: '24 × 7, all year' },
];

export function Contact() {
  const { notify } = useNotifications();
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: '', email: '', topic: 'General', message: '' },
  });

  function onSubmit(values: FormValues) {
    notify(`Thanks ${values.name.split(' ')[0]}! We'll get back to you within one business day.`, 'success');
    setSent(true);
    reset();
  }

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-600">
            Get in touch
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How can we help?
          </h1>
          <p className="mt-2 text-slate-500">
            Questions about a booking, becoming an owner, or anything else — send us a
            message and our team will reply.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Send size={28} />
                </div>
                <h2 className="mt-4 text-xl font-bold text-slate-900">Message sent!</h2>
                <p className="mt-1 max-w-sm text-sm text-slate-500">
                  We've received your message and will get back to you shortly.
                </p>
                <Button className="mt-5" variant="secondary" onClick={() => setSent(false)}>
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Your name"
                    placeholder="Full name"
                    error={errors.name?.message}
                    {...register('name', { required: 'Name is required' })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="you@example.com"
                    error={errors.email?.message}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' },
                    })}
                  />
                </div>
                <Select
                  label="Topic"
                  {...register('topic')}
                >
                  <option>General</option>
                  <option>My booking</option>
                  <option>Become an owner</option>
                  <option>Refund / cancellation</option>
                  <option>Report a problem</option>
                </Select>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Message
                  </label>
                  <Textarea
                    placeholder="How can we help?"
                    error={errors.message?.message}
                    {...register('message', {
                      required: 'Please write a message',
                      minLength: { value: 10, message: 'Message is too short' },
                    })}
                  />
                </div>
                <div>
                  <Button type="submit" leftIcon={<Send size={16} />}>
                    Send message
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Contact cards */}
          <div className="space-y-4">
            {CONTACT.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.label}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {c.label}
                    </p>
                    <p className="text-sm font-semibold text-slate-900">{c.value}</p>
                  </div>
                </div>
              );
            })}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f82d4b?auto=format&fit=crop&w=800&q=80"
                alt="Map of Bengaluru"
                className="h-40 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
