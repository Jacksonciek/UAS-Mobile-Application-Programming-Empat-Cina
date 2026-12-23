"use client";
import Image from "next/image";
import Link from "next/link";
import { AuthField, PasswordField } from "@/components/auth-field";
import { useAuth, useToast } from "@/components/providers";
import { api } from "@/lib/api";

export default function SignUp() {
  const { refreshProfile } = useAuth();
  const toast = useToast();
  async function submit(d: FormData) {
    const text = (k: string) => String(d.get(k)).trim();
    try {
      await api.signUp(text("email"), String(d.get("password")), text("name"), text("phone"));
      await refreshProfile();
      toast("SignUp Successful");
    } catch (e) {
      toast(`SignUp Failed: ${(e as Error).message}`);
    }
  }
  return (
    <>
      <Image src="/logo.png" alt="Eco Food" width={230} height={142} priority className="mx-auto -mb-10 -translate-y-[30px]" />
      <form className="flex translate-y-10 flex-col p-6" onSubmit={(e) => { e.preventDefault(); submit(new FormData(e.currentTarget)); }}>
        <h1 className="text-4xl font-bold text-black">Sign Up</h1>
        <p className="font-bold text-black">Please sign up to continue</p>
        <AuthField icon="baseline_alternate_email_24" label="Email" name="email" type="email" autoComplete="email" />
        <AuthField icon="baseline_person_24" label="Full Name" name="name" autoComplete="name" />
        <AuthField icon="baseline_phone_24" label="Phone Number" name="phone" type="tel" autoComplete="tel" />
        <PasswordField autoComplete="new-password" />
        <button className="btn elevated mt-[15px] h-[60px] rounded-[20px] bg-forest text-lg text-mint">Sign Up</button>
        <Link href="/login" className="mt-[5px] self-center p-2 text-[15px] font-bold text-[#5f6368]">Joined us before? Sign In</Link>
      </form>
    </>
  );
}
