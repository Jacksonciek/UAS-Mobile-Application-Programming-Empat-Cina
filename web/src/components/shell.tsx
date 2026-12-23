"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ADMIN_EMAIL } from "@/lib/types";
import { useAuth } from "./providers";

const NAV = {
  user: [["/home", "Home", "home"], ["/order", "Order", "lets_icons_order"], ["/add", "", "plus"], ["/history", "History", "history"], ["/profile", "Profile", "profile"]],
  admin: [["/admin", "Home", "home"], ["/admin/stats", "Stats", "stats"], ["/admin/add", "Add Item", "plus"], ["/admin/items", "Items", "items"], ["/admin/profile", "Profile", "profile"]],
};
/** Separate activities on Android, so they have no bottom navigation. */
const FULL_SCREEN = ["/biometric", "/success", "/see-all"];

export function Shell({ role, children }: { role: "user" | "admin"; children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const path = usePathname();
  const actual = user?.email === ADMIN_EMAIL ? "admin" : "user";
  const allowed = !!user && actual === role;
  useEffect(() => {
    if (user === null) router.replace("/login");
    else if (user && !allowed) router.replace(actual === "admin" ? "/admin" : "/home");
  }, [user, allowed, actual, router]);

  if (!allowed) return <div data-status="light" className="grid h-full place-items-center bg-forest"><Image src="/logo.png" alt="Loading Eco Food" width={230} height={142} priority /></div>;
  if (FULL_SCREEN.includes(path)) return children;
  const active = (href: string) => path === href || (href !== "/admin" && path.startsWith(`${href}/`));
  return (
    <div className="flex h-full flex-col bg-mint pt-[var(--top)]">
      <main key={path} className="min-h-0 flex-1 overflow-y-auto">{children}</main>
      <nav aria-label="Main" className={`mx-5 mb-[25px] grid shrink-0 grid-cols-5 rounded-[40px] bg-field ${role === "user" ? "h-[71px]" : "h-[60px]"}`}>
        {NAV[role].map(([href, label, icon]) => (
          <Link key={href} href={href} aria-label={label || "Add Item"} aria-current={active(href) ? "page" : undefined} className="group flex flex-col items-center justify-center gap-1 text-xs text-forest">
            <span aria-hidden className="size-6 bg-forest" style={{ mask: `url(/android/${icon}.svg) center / contain no-repeat` }} />
            {label && <span className="hidden group-aria-[current=page]:block">{label}</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
}
