"use client";
import Link from "next/link";
import { useState } from "react";
import { PasswordField } from "@/components/password";
import { useAuth } from "@/components/providers";
import { api } from "@/lib/api";

export default function SignUp() {
  const { refreshProfile } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(d: FormData) {
    const text = (k: string) => String(d.get(k)).trim();
    setBusy(true);
    setError("");
    try {
      await api.signUp(text("email"), String(d.get("password")), text("name"), text("phone"));
      await refreshProfile();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <h1 className="text-4xl">Sign Up</h1>
      <p className="mt-1 mb-6 text-muted">Please sign up to continue</p>
      <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); submit(new FormData(e.currentTarget)); }}>
        <label className="field">Email<input name="email" type="email" required autoComplete="email" className="input" /></label>
        <label className="field">Full name<input name="name" required autoComplete="name" className="input" /></label>
        <label className="field">Phone number<input name="phone" type="tel" required autoComplete="tel" className="input" /></label>
        <PasswordField autoComplete="new-password" />
        {error && <p role="alert" className="text-danger">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Creating account…" : "Sign Up"}</button>
      </form>
      <p className="mt-6 text-center text-muted">Joined us before? <Link href="/login" className="font-bold text-forest underline">Sign In</Link></p>
    </>
  );
}
