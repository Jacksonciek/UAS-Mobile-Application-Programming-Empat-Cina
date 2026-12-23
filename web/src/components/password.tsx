"use client";
import { useState } from "react";

export function PasswordField({ autoComplete }: { autoComplete: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="grid gap-1.5">
      <label htmlFor="password" className="text-sm font-bold text-forest">Password</label>
      <div className="relative">
        <input id="password" name="password" required minLength={6} type={visible ? "text" : "password"} autoComplete={autoComplete} className="input pr-20" />
        <button type="button" onClick={() => setVisible(!visible)} className="absolute inset-y-0 right-0 min-w-16 px-3 text-sm font-bold text-forest">{visible ? "Hide" : "Show"}</button>
      </div>
    </div>
  );
}
