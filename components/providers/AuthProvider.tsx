'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

// Front-only mock auth: no backend. Any non-empty credentials sign in;
// there is also a one-click demo account. State persists in localStorage,
// so it works on a static Vercel deployment.

export interface AuthUser {
  name: string;
  email: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  ready: boolean; // hydrated from localStorage
  login: (email: string, password: string) => AuthUser;
  register: (name: string, email: string, password: string) => AuthUser;
  loginDemo: () => AuthUser;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = 'unimate.auth';

export const DEMO_USER: AuthUser = { name: 'Awa Diop', email: 'awa@email.com' };

function nameFromEmail(email: string): string {
  const base = email.split('@')[0] ?? 'Étudiant';
  return base
    .split(/[._-]+/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as AuthUser);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = useCallback((u: AuthUser | null) => {
    setUser(u);
    try {
      if (u) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const login = useCallback(
    (email: string, _password: string): AuthUser => {
      const u: AuthUser = { name: nameFromEmail(email), email };
      persist(u);
      return u;
    },
    [persist],
  );

  const register = useCallback(
    (name: string, email: string, _password: string): AuthUser => {
      const u: AuthUser = { name: name.trim() || nameFromEmail(email), email };
      persist(u);
      return u;
    },
    [persist],
  );

  const loginDemo = useCallback((): AuthUser => {
    persist(DEMO_USER);
    return DEMO_USER;
  }, [persist]);

  const logout = useCallback(() => persist(null), [persist]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, ready, login, register, loginDemo, logout }),
    [user, ready, login, register, loginDemo, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    return {
      user: null,
      ready: false,
      login: () => DEMO_USER,
      register: () => DEMO_USER,
      loginDemo: () => DEMO_USER,
      logout: () => undefined,
    };
  }
  return ctx;
}
