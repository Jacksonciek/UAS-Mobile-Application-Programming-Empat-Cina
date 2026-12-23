"use client";
import { useState } from "react";
import { Icon } from "./ui";

export function AuthField({ icon, label, ...input }: { icon: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <label className="field mt-5 h-[60px] rounded-[30px] text-base"><Icon name={icon} /><input aria-label={label} placeholder={label} required {...input} /></label>;
}

export function PasswordField({ autoComplete }: { autoComplete: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="mt-5 flex">
      <label className="field h-[60px] min-w-0 flex-1 rounded-[30px] text-base"><Icon name="baseline_lock_24" /><input name="password" aria-label="Password" placeholder="Password" required minLength={6} type={visible ? "text" : "password"} autoComplete={autoComplete} /></label>
      <button type="button" onClick={() => setVisible(!visible)} className="btn h-[55px] min-w-[88px] rounded-[50px] bg-forest px-2.5 font-bold text-white">{visible ? "Hide" : "Show"}</button>
    </div>
  );
}
