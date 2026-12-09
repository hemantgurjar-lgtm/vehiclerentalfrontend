import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '../types';
import {
  login as loginService,
  register as registerService,
  type AuthResult,
} from '../services/auth';

const STORAGE_KEY = 'vrp:currentUser';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => AuthResult;
  register: (input: {
    name: string;
    email: string;
    password: string;
    role?: 'customer' | 'owner';
  }) => AuthResult;
  logout: () => void;
  updateProfile: (patch: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadStored(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => loadStored());

  const persist = useCallback((next: User | null) => {
    setUser(next);
    try {
      if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore quota errors */
    }
  }, []);

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const res = loginService(email, password);
      if (res.ok && res.user) persist(res.user);
      else persist(null);
      return res;
    },
    [persist]
  );

  const register = useCallback(
    (input: {
      name: string;
      email: string;
      password: string;
      role?: 'customer' | 'owner';
    }): AuthResult => {
      const res = registerService(input);
      if (res.ok && res.user) persist(res.user);
      return res;
    },
    [persist]
  );

  const logout = useCallback(() => persist(null), [persist]);

  const updateProfile = useCallback(
    (patch: Partial<User>) => {
      setUser((prev) => {
        if (!prev) return prev;
        const next = { ...prev, ...patch };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user != null,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
