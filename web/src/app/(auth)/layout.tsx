"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/providers";
import { ADMIN_EMAIL } from "@/lib/types";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (user) router.replace(user.email === ADMIN_EMAIL ? "/admin" : "/home");
  }, [user, router]);
  return (
    <main className="min-h-full">
      <div className="grid place-items-center rounded-b-[2.5rem] bg-forest py-10">
        <Image src="/logo.png" alt="Eco Food" width={230} height={142} priority />
      </div>
      <div className="mx-auto w-full max-w-md p-6 pb-12">
        {children}
        <p className="card mt-6 p-4 text-sm text-muted">Demo app: accounts are saved only in this browser. Sign up with any email, or open the admin side with <b>admin@gmail.com</b> and <b>demo1234</b>.</p>
      </div>
    </main>
  );
}
