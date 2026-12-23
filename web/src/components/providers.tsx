"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Profile, User } from "@/lib/types";

type Auth = { user: User | null | undefined; profile: Profile | null; refreshProfile: () => Promise<void> };
const AuthContext = createContext<Auth>({ user: undefined, profile: null, refreshProfile: async () => {} });
const ToastContext = createContext<(message: string) => void>(() => {});
export const useAuth = () => useContext(AuthContext);
export const useToast = () => useContext(ToastContext);

export function Providers({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const uid = user?.uid;

  useEffect(() => api.onUser(setUser), []);
  const refreshProfile = useCallback(async () => {
    setProfile(uid ? await api.getProfile(uid).catch(() => null) : null);
  }, [uid]);
  useEffect(() => {
    let alive = true;
    (uid ? api.getProfile(uid) : Promise.resolve(null)).then((p) => alive && setProfile(p), () => alive && setProfile(null));
    return () => void (alive = false);
  }, [uid]);

  const show = useCallback((message: string) => setToast({ id: Date.now(), message }), []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <AuthContext value={{ user, profile, refreshProfile }}>
      <ToastContext value={show}>
        {children}
        <div role="status" className="pointer-events-none absolute inset-x-4 bottom-28 z-50 flex justify-center">
          {toast && <p key={toast.id} className="rise max-w-md rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-mint">{toast.message}</p>}
        </div>
      </ToastContext>
    </AuthContext>
  );
}
