import type { User } from '../types';
import { USERS } from '../data/users';

// ---------------------------------------------------------------------------
// Auth service — Phase 1 is a local-state demo against seeded accounts.
// In Phase 4 this is replaced by Laravel Sanctum endpoints
// (`/sanctum/csrf-cookie`, POST /login, POST /register, …) via `api`.
// The signatures below stay identical so the UI code does not change.
// ---------------------------------------------------------------------------

export interface AuthResult {
  ok: boolean;
  user?: User;
  message: string;
}

export function login(email: string, password: string): AuthResult {
  const user = USERS.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase()
  );
  // Demo: any non-empty password passes. Real validation lives in the API.
  if (!user) {
    return {
      ok: false,
      message: 'No account found for that email. Try one of the demo accounts.',
    };
  }
  if (!password) {
    return { ok: false, message: 'Please enter your password.' };
  }
  return { ok: true, user, message: 'Signed in successfully.' };
}

export function register(input: {
  name: string;
  email: string;
  password: string;
  role?: 'customer' | 'owner';
}): AuthResult {
  const exists = USERS.some(
    (u) => u.email.toLowerCase() === input.email.trim().toLowerCase()
  );
  if (exists) {
    return { ok: false, message: 'An account with that email already exists.' };
  }
  const user: User = {
    id: `u-${Date.now()}`,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: '',
    role: input.role ?? 'customer',
  };
  return {
    ok: true,
    user,
    message: 'Account created — you are now signed in.',
  };
}
