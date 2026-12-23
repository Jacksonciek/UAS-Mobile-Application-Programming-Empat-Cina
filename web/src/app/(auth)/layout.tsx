"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/providers";
import { ADMIN_EMAIL } from "@/lib/types";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (user) router.replace(user.email === ADMIN_EMAIL ? "/admin" : "/biometric");
  }, [user, router]);
  return <main data-status="light" className="stretch flex min-h-full flex-col justify-center bg-[url(/android/loginbg.png)]">{children}</main>;
}
