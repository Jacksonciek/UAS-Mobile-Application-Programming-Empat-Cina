"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";
import { useLocal } from "@/lib/hooks";
import { useAuth, useToast } from "./providers";
import { Icon, IconLink, Photo, PillHeader } from "./ui";

function LogoutIcon() {
  return <button aria-label="Log out" onClick={() => api.signOut()} className="relative after:absolute after:-inset-3"><Icon name="exit" size={32} /></button>;
}

export function ProfileView({ mail, rows }: { mail: string; rows: [href: string, title: string, text: string][] }) {
  const { user, profile } = useAuth();
  return (
    <div className="flex min-h-full flex-col bg-mint p-4">
      <PillHeader title="Profile" left={<IconLink href={mail} name="mail" label="Notifications" />} right={<LogoutIcon />} />
      <div className="mt-4 grid justify-items-center text-[#707070]">
        {profile?.avatarUrl ? <Photo src={profile.avatarUrl} alt="Your avatar" className="size-20" /> : <Icon name="baseline_person_24" size={80} />}
        <p className="mt-2 text-lg font-bold text-[#2a2a2a]">{profile?.name || "No name available"}</p>
        <p className="mt-1">{user?.email}</p>
        <p className="mt-1">{profile?.phone || "No phone available"}</p>
      </div>
      {rows.map(([href, title, text]) => (
        <Link key={href} href={href} className="mx-auto mt-3 flex h-20 w-[300px] shrink-0 items-center justify-between rounded-[30px] bg-forest p-3 font-bold text-mint">
          <span><span className="block text-base">{title}</span><span className="block text-xs">{text}</span></span>
          <Icon name="baseline_arrow_forward_ios_24" />
        </Link>
      ))}
    </div>
  );
}

const ROW = "mt-2 flex h-[65px] w-full items-center rounded-[30px] bg-forest px-3 text-mint";
function GreenField({ label, ...input }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`${ROW} focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest`}>
      <input aria-label={label} placeholder={label} {...input} className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-mint/50" /><Icon name="edit" />
    </label>
  );
}

export function SettingsView({ back }: { back: string }) {
  const { user, profile } = useAuth();
  return (
    <div className="min-h-full bg-[#f6f6e9] p-4">
      <PillHeader title="Settings" left={<IconLink href={back} name="baseline_arrow_back_ios_24" label="Back" />} right={<LogoutIcon />} />
      {user && profile && <SettingsForm key={user.uid} back={back} />}
    </div>
  );
}

function SettingsForm({ back }: { back: string }) {
  const { user, profile, refreshProfile } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [avatar, setAvatar] = useState(profile?.avatarUrl ?? null);
  async function save(d: FormData) {
    const password = String(d.get("password"));
    if (password && password.length < 6) return toast("Password needs at least 6 characters");
    if (password !== d.get("confirm")) return toast("The two passwords are not the same");
    try {
      await api.saveProfile(user!.uid, { name: String(d.get("name")).trim(), phone: String(d.get("phone")).trim(), avatarUrl: avatar });
      if (password) await api.changePassword(password);
      await refreshProfile();
      toast("User info updated successfully");
      router.push(back);
    } catch (e) {
      toast((e as Error).message);
    }
  }
  const button = "btn mx-auto mt-3 h-[65px] w-[300px] rounded-[30px] bg-forest text-base font-bold text-mint";
  return (
    <form className="flex flex-col" onSubmit={(e) => { e.preventDefault(); save(new FormData(e.currentTarget)); }}>
      <span className="mt-[50px] self-center">{avatar ? <Photo src={avatar} alt="Your avatar" className="size-[100px]" /> : <Icon name="baseline_rounded_corner_24" size={100} />}</span>
      <h2 className="mt-4 text-base font-bold">Personal Information</h2>
      <GreenField label="Name" name="name" required defaultValue={profile?.name} autoComplete="name" />
      <GreenField label="Phone Number" name="phone" type="tel" maxLength={12} defaultValue={profile?.phone} autoComplete="tel" />
      <GreenField label="Email" value={user?.email} readOnly />
      <h2 className="mt-4 text-base font-bold">Change Password</h2>
      <GreenField label="Password" name="password" type="password" autoComplete="new-password" />
      <GreenField label="Confirm Password" name="confirm" type="password" autoComplete="new-password" />
      <button className={button}>Save Changes</button>
      <label className={`${button} cursor-pointer focus-within:outline-2`}>Select Avatar
        <input type="file" accept="image/*" className="sr-only" onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) api.imageToUrl(file).then(setAvatar, (err: Error) => toast(err.message));
        }} />
      </label>
      <button type="button" className={button} onClick={() => api.signOut()}>Logout</button>
    </form>
  );
}

type Address = { id: string; label: string; street: string; postal: string };
const SAMPLE: Address[] = [
  { id: "home", label: "HOME", street: "2464 Royal Ln. Mesa, New Jersey", postal: "45463" },
  { id: "work", label: "WORK", street: "2464 Royal Ln. Mesa, New Jersey", postal: "45463" },
];
const useAddresses = () => useLocal<Address[]>(`addresses:${useAuth().user!.uid}`, SAMPLE);

export function ShippingView({ back }: { back: string }) {
  const [list, setList] = useAddresses();
  return (
    <div className="min-h-full bg-[#1f5939] p-4">
      <header className="relative mb-4 flex h-8 items-center justify-center"><span className="absolute left-2"><IconLink href={back} name="backshipping" label="Back" size={16} h={32} /></span><h1 className="text-[22px] font-bold text-mint">Shipping Address</h1></header>
      <div className="flex flex-col items-center">
        {list.map((a) => (
          <div key={a.id} className="elevated my-2 flex w-[300px] items-center rounded-2xl bg-mint p-4">
            <Icon name={a.label.toUpperCase() === "WORK" ? "work" : "home"} size={48} />
            <div className="mx-2 min-w-0 flex-1 break-words text-[#707070]"><p className="text-base font-bold text-black">{a.label}</p>{a.street}<br />{a.postal}</div>
            <span className="mr-2"><IconLink href={`${back}/shipping/new?id=${a.id}`} name="edit" label={`Edit ${a.label}`} size={24} /></span>
            <button aria-label={`Delete ${a.label}`} onClick={() => setList((p) => p.filter((x) => x.id !== a.id))}><Icon name="trash" /></button>
          </div>
        ))}
        <Link href={`${back}/shipping/new`} className="btn mt-10 rounded-[50px] bg-forest px-6 py-3 text-base font-bold text-mint">Add New Address</Link>
      </div>
    </div>
  );
}

export function AddressForm({ back }: { back: string }) {
  const [list, setList] = useAddresses();
  const router = useRouter();
  const [id] = useState(() => new URLSearchParams(window.location.search).get("id"));
  const old = list.find((a) => a.id === id);
  const input = "bg-field text-lg text-black";
  return (
    <form className="flex min-h-full flex-col bg-mint" onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      const text = (k: string) => String(d.get(k)).trim();
      const next = { id: old?.id ?? crypto.randomUUID(), label: text("label"), street: text("street"), postal: text("postal") };
      setList((p) => (old ? p.map((a) => (a.id === old.id ? next : a)) : [...p, next]));
      router.push(back);
    }}>
      <span className="mt-1 ml-5 self-start"><IconLink href={`${back}/shipping`} name="backbutton" label="Back" size={20} h={30} /></span>
      <div className="relative mt-4 min-h-40 flex-1"><Image src="/map2.png" alt="" fill priority sizes="440px" className="object-contain" /></div>
      <input name="street" aria-label="Address" required defaultValue={old?.street} placeholder="Malibu Village filare no 20" className={`${input} m-4 p-4`} />
      <label className="mx-4 mt-2 flex items-center gap-4 text-forest">Label Name<input name="label" required defaultValue={old?.label ?? "HOME"} className={`${input} min-w-0 flex-1 p-3`} /></label>
      <label className="mx-4 mt-2 flex items-center gap-4 text-forest">Postal Code<input name="postal" required inputMode="numeric" defaultValue={old?.postal ?? "15810"} className={`${input} min-w-0 flex-1 p-3`} /></label>
      <label className="mx-4 mt-4 mb-4 block text-forest">Description<textarea placeholder="Enter description" className={`${input} block h-[100px] w-full resize-none p-3`} /></label>
      <button className="btn mx-auto mb-6 h-[35px] w-[200px] shrink-0 rounded-[30px] bg-forest text-mint">Done</button>
    </form>
  );
}

export function ReviewsView({ back }: { back: string }) {
  return (
    <div className="min-h-full bg-[#164a41] p-4">
      <header className="flex items-center p-4"><IconLink href={back} name="backshipping" label="Back" size={8} h={16} /><h1 className="flex-1 text-center text-lg font-bold text-white">My Reviews</h1></header>
      <div className="mx-auto mt-5 flex h-[90px] w-[340px] rounded-[30px] bg-[#f1f9e8] p-3 text-[#707070]">
        <Icon name="profile" size={40} className="mr-4" />
        <div><p className="text-base font-bold text-[#164a41]">Ayam Bakar Pak Gendut</p><p role="img" aria-label="4 out of 5 stars" className="text-[#ffbb33]">★★★★☆</p><p>Wah, tempat ini bagus sangat lo</p></div>
      </div>
    </div>
  );
}
