"use client";
import Link from "next/link";
import { useState } from "react";
import { PasswordField } from "@/components/password";
import { useToast } from "@/components/providers";
import { api } from "@/lib/api";

export default function Login() {
  const toast = useToast();
  const [resetting, setResetting] = useState(false);
  const [error, setError] = useState("");
  const [resetError, setResetError] = useState("");
  const [busy, setBusy] = useState(false);

  // The layout redirects as soon as the session appears.
  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function reset(email: string) {
    try {
      await api.resetPassword(email);
      setResetting(false);
      toast("Check your email");
    } catch (e) {
      setResetError((e as Error).message);
    }
  }

  return (
    <>
      <h1 className="text-4xl">Sign In</h1>
      <p className="mt-1 mb-6 text-muted">Please sign in to continue</p>
      <form className="grid gap-4" onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        run(() => api.signIn(String(d.get("email")).trim(), String(d.get("password"))));
      }}>
        <label className="field">Email<input name="email" type="email" required autoComplete="email" className="input" /></label>
        <PasswordField autoComplete="current-password" />
        <button type="button" className="min-h-11 justify-self-end font-bold text-forest underline" onClick={() => { setResetError(""); setResetting(true); }}>Forgot password?</button>
        {error && <p role="alert" className="text-danger">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Signing in…" : "Sign In"}</button>
        <button type="button" className="btn-ghost" disabled={busy} onClick={() => run(api.signInWithGoogle)}>Sign In with Google</button>
      </form>
      <p className="mt-6 text-center text-muted">Never joined us before? <Link href="/signup" className="font-bold text-forest underline">Sign Up</Link></p>

      {resetting && (
        <div className="absolute inset-0 z-40 grid place-items-center bg-ink/60 p-6 backdrop-blur-sm" onKeyDown={(e) => e.key === "Escape" && setResetting(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="reset-title" className="w-full rounded-2xl bg-leaf p-6">
        <h2 id="reset-title" className="text-2xl">Forgot Password</h2>
        <form className="mt-4 grid gap-4" onSubmit={(e) => { e.preventDefault(); reset(String(new FormData(e.currentTarget).get("email")).trim()); }}>
          <label className="field">Your registered email<input name="email" type="email" required autoFocus className="input" /></label>
          {resetError && <p role="alert" className="text-danger">{resetError}</p>}
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="btn-ghost" onClick={() => setResetting(false)}>Cancel</button>
            <button className="btn">Reset</button>
          </div>
        </form>
          </div>
        </div>
      )}
    </>
  );
}
