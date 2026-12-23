"use client";
import { ChevronRight, LogOut } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { api } from "@/lib/api";
import { useAuth, useToast } from "./providers";
import { Avatar, Note, PageTitle } from "./ui";

export function ProfileView({ links }: { links: { href: string; title: string; text: string }[] }) {
  const { user, profile } = useAuth();
  return (
    <div className="mx-auto max-w-2xl">
      <PageTitle title="Profile">
        <button className="btn-ghost" onClick={() => api.signOut()}><LogOut size={18} aria-hidden />Log out</button>
      </PageTitle>
      <div className="card mb-6 flex items-center gap-4 p-5">
        <Avatar src={profile?.avatarUrl} />
        <div className="min-w-0">
          <p className="truncate text-xl font-bold">{profile?.name || "No name yet"}</p>
          <p className="truncate text-muted">{user?.email}</p>
          <p className="text-muted">{profile?.phone || "No phone number yet"}</p>
        </div>
      </div>
      <ul className="grid gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="flex items-center justify-between gap-4 rounded-2xl bg-forest px-5 py-4 text-mint transition-colors hover:bg-forest-deep">
              <span><span className="block font-bold">{l.title}</span><span className="text-sm">{l.text}</span></span>
              <ChevronRight aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SettingsView({ back }: { back: string }) {
  const { user, profile } = useAuth();
  return (
    <div className="mx-auto max-w-xl">
      <PageTitle title="Settings" back={back} />
      {user && profile ? <SettingsForm key={user.uid} /> : <Note>Loading your details…</Note>}
    </div>
  );
}

function SettingsForm() {
  const { user, profile, refreshProfile } = useAuth();
  const toast = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(data: FormData) {
    const password = String(data.get("password"));
    if (password && password !== data.get("confirm")) return setError("The two passwords are not the same.");
    if (password && password.length < 6) return setError("Use at least 6 characters for the password.");
    setError("");
    setBusy(true);
    try {
      const avatarUrl = avatar ? await api.upload(`avatars/${user!.uid}.jpg`, avatar) : (profile?.avatarUrl ?? null);
      await api.saveProfile(user!.uid, { name: String(data.get("name")).trim(), phone: String(data.get("phone")).trim(), avatarUrl });
      if (password) await api.changePassword(password);
      await refreshProfile();
      form.current?.querySelectorAll<HTMLInputElement>("[type=password]").forEach((i) => (i.value = ""));
      toast("Changes saved");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form ref={form} className="card grid gap-4 p-5" onSubmit={(e) => { e.preventDefault(); save(new FormData(e.currentTarget)); }}>
      <div className="flex items-center gap-4">
        <Avatar src={profile?.avatarUrl} />
        <label className="field min-w-0 flex-1">New avatar
          <input type="file" accept="image/*" onChange={(e) => setAvatar(e.target.files?.[0] ?? null)} className="w-full text-sm font-normal" />
        </label>
      </div>
      <label className="field">Name<input name="name" required defaultValue={profile?.name} autoComplete="name" className="input" /></label>
      <label className="field">Phone number<input name="phone" type="tel" defaultValue={profile?.phone} autoComplete="tel" className="input" /></label>
      <label className="field">Email<input value={user?.email} readOnly className="input bg-mint" /></label>
      <label className="field">New password<input name="password" type="password" autoComplete="new-password" placeholder="Leave empty to keep the current one" className="input" /></label>
      <label className="field">Confirm new password<input name="confirm" type="password" autoComplete="new-password" className="input" /></label>
      {error && <p role="alert" className="text-danger">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
      <button type="button" className="btn-ghost" onClick={() => api.signOut()}>Log out</button>
    </form>
  );
}
