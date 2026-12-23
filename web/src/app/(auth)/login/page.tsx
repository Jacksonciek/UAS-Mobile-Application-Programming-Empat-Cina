"use client";
import Link from "next/link";
import { useState } from "react";
import { PasswordField } from "@/components/password";
import { api } from "@/lib/api";

export default function Login() {
  const [error, setError] = useState("");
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
        {error && <p role="alert" className="text-danger">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Signing in…" : "Sign In"}</button>
      </form>
      <p className="mt-6 text-center text-muted">Never joined us before? <Link href="/signup" className="font-bold text-forest underline">Sign Up</Link></p>

    </>
  );
}
