"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AuthField, PasswordField } from "@/components/auth-field";
import { useToast } from "@/components/providers";
import { Icon } from "@/components/ui";
import { api } from "@/lib/api";

export default function Login() {
  const toast = useToast();
  const [resetting, setResetting] = useState(false);
  return (
    <div className="p-6">
      <Image src="/logo.png" alt="Eco Food" width={230} height={142} priority className="mx-auto mb-20" />
      <form className="flex h-[501px] -translate-y-5 flex-col" onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        api.signIn(String(d.get("email")).trim(), String(d.get("password"))).then(() => toast("Login Successful"), (err: Error) => toast(`Login Failed: ${err.message}`));
      }}>
        <h1 className="text-4xl font-bold text-black">Sign In</h1>
        <p className="font-bold text-black">Please sign in to continue</p>
        <AuthField icon="baseline_alternate_email_24" label="Email" name="email" type="email" autoComplete="email" />
        <PasswordField autoComplete="current-password" />
        <button type="button" onClick={() => setResetting(true)} className="mt-[5px] mr-6 self-end p-2 text-xs font-bold text-forest">Forgot Password?</button>
        <button className="btn elevated mt-2.5 h-[60px] shrink-0 rounded-[20px] bg-forest text-lg text-mint">Sign In</button>
        <Link href="/signup" className="mt-[5px] self-center p-2 text-[15px] font-bold text-[#5f6368]">Never joined us before? Sign Up</Link>
        <button type="button" onClick={() => toast("Google sign-in is not available in this demo")} className="mt-5 flex h-12 w-[233px] items-center justify-center gap-3 self-center rounded-[50px] bg-forest font-medium text-white">
          <svg aria-hidden width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.2 5.5-4.8 7.2l7.7 6C44.4 38 47 32 47 24.6z" /><path fill="#FBBC05" d="M10.5 28.6a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600l8-6.200z" /><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.400-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z" /></svg>
          Sign In with Google
        </button>
      </form>
      {resetting && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-black/50 p-5 backdrop-blur-md" onKeyDown={(e) => e.key === "Escape" && setResetting(false)}>
          <form role="dialog" aria-modal="true" aria-labelledby="reset" className="w-full overflow-hidden rounded-[20px] border-2 border-forest bg-white" onSubmit={(e) => { e.preventDefault(); setResetting(false); toast("Password reset is not available in this demo"); }}>
            <h2 id="reset" className="flex items-center gap-2 bg-forest p-2.5 text-[17px] font-bold text-mint"><Icon name="baseline_lock_popup" />Forgot Password</h2>
            <label className="mx-5 mt-2 block text-base font-bold text-forest">Enter your email address:<input type="email" required autoFocus className="mt-2 mb-6 block h-10 w-[300px] max-w-full border-b-2 border-[#8692f7] font-normal outline-none" /></label>
            <div className="mx-10 mb-[15px] flex gap-5"><button type="button" onClick={() => setResetting(false)} className="btn h-[50px] flex-1 rounded-[30px] bg-forest text-white">Cancel</button><button className="btn h-[50px] flex-1 rounded-[30px] bg-forest text-white">Reset</button></div>
          </form>
        </div>
      )}
    </div>
  );
}
