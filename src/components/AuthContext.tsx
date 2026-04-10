'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import type { Session } from '@supabase/supabase-js';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'alumni' | 'admin';
  cohort: string;
}

/** `error` is a short message from Supabase or our demo mode. */
export type LoginResult = { ok: true } | { ok: false; error: string };

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<LoginResult>;
  logout: () => Promise<void>;
  isLoading: boolean;
  /** True when `NEXT_PUBLIC_SUPABASE_*` is set — real auth against Supabase. */
  usesSupabase: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => ({ ok: false, error: '' }),
  logout: async () => {},
  isLoading: true,
  usesSupabase: false,
});

function loadDemoUser(): User | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem('pm_user');
  if (!stored) return null;
  try {
    const u = JSON.parse(stored) as Partial<User>;
    return {
      id: u.id ?? 'local',
      name: u.name ?? 'Member',
      email: u.email ?? '',
      role: u.role ?? 'member',
      cohort: u.cohort ?? '',
    };
  } catch {
    return null;
  }
}

async function mapSessionToUser(
  supabase: NonNullable<ReturnType<typeof getSupabaseBrowserClient>>,
  session: Session | null
): Promise<User | null> {
  if (!session?.user) return null;
  const uid = session.user.id;
  const email = session.user.email ?? '';

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name, role, cohort')
    .eq('id', uid)
    .maybeSingle();

  const name =
    profile?.display_name ??
    email
      .split('@')[0]
      .replace(/\./g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

  const role = (profile?.role as User['role']) ?? 'member';

  return {
    id: uid,
    email,
    name,
    role: role === 'alumni' || role === 'admin' ? role : 'member',
    cohort: profile?.cohort ?? '',
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const usesSupabase = isSupabaseConfigured();
  const supabase = getSupabaseBrowserClient();

  useEffect(() => {
    if (!supabase) {
      queueMicrotask(() => {
        setUser(loadDemoUser());
        setIsLoading(false);
      });
      return;
    }

    let cancelled = false;

    // Single subscription only — avoids GoTrue auth-token lock contention with React Strict Mode
    // (do not also call getSession() here; INITIAL_SESSION covers the first load).
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (cancelled) return;
      const u = await mapSessionToUser(supabase, session);
      setUser(u);
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const login = useCallback(
    async (email: string, password: string): Promise<LoginResult> => {
      const trimmedEmail = email.trim();
      if (!supabase) {
        if (trimmedEmail.endsWith('@umich.edu') && password.length > 0) {
          const name = trimmedEmail
            .split('@')[0]
            .replace(/\./g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());
          const newUser: User = {
            id: 'local',
            name,
            email: trimmedEmail,
            role: 'member',
            cohort: 'Fall 2025',
          };
          setUser(newUser);
          localStorage.setItem('pm_user', JSON.stringify(newUser));
          return { ok: true };
        }
        if (trimmedEmail === 'demo' && password === 'demo') {
          const newUser: User = {
            id: 'demo',
            name: 'Demo User',
            email: 'demo@umich.edu',
            role: 'member',
            cohort: 'Fall 2025',
          };
          setUser(newUser);
          localStorage.setItem('pm_user', JSON.stringify(newUser));
          return { ok: true };
        }
        return {
          ok: false,
          error:
            'Invalid credentials. Use demo/demo or any @umich.edu email (Supabase not configured).',
        };
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });
      if (error) {
        return { ok: false, error: error.message };
      }
      return { ok: true };
    },
    [supabase]
  );

  const logout = useCallback(async () => {
    if (!supabase) {
      setUser(null);
      localStorage.removeItem('pm_user');
      return;
    }
    await supabase.auth.signOut();
  }, [supabase]);

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isLoading, usesSupabase }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
