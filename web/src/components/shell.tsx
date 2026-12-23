"use client";
import { Bell, ChartNoAxesColumn, CirclePlus, History, House, Package, ShoppingBag, ShoppingCart, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { DEMO } from "@/lib/api";
import { useCart } from "@/lib/hooks";
import { ADMIN_EMAIL } from "@/lib/types";
import { useAuth } from "./providers";

const NAV = {
  user: [
    { href: "/home", label: "Home", Icon: House },
    { href: "/order", label: "Order", Icon: ShoppingBag },
    { href: "/add", label: "Add Item", Icon: CirclePlus },
    { href: "/history", label: "History", Icon: History },
    { href: "/profile", label: "Profile", Icon: UserRound },
  ],
  admin: [
    { href: "/admin", label: "Home", Icon: House },
    { href: "/admin/stats", label: "Stats", Icon: ChartNoAxesColumn },
    { href: "/admin/add", label: "Add Item", Icon: CirclePlus },
    { href: "/admin/items", label: "Items", Icon: Package },
    { href: "/admin/profile", label: "Profile", Icon: UserRound },
  ],
};

export function Shell({ role, children }: { role: "user" | "admin"; children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const path = usePathname();
  const { count } = useCart();
  const actual = user?.email === ADMIN_EMAIL ? "admin" : "user";
  const allowed = !!user && actual === role;

  useEffect(() => {
    if (user === null) router.replace("/login");
    else if (user && !allowed) router.replace(actual === "admin" ? "/admin" : "/home");
  }, [user, allowed, actual, router]);

  if (!allowed) {
    return (
      <div className="grid h-full place-items-center bg-forest">
        <Image src="/logo.png" alt="Loading Eco Food" width={230} height={142} priority />
      </div>
    );
  }

  const nav = NAV[role];
  const active = (href: string) => path === href || (href !== "/admin" && path.startsWith(`${href}/`));
  return (
    <div className="flex h-full flex-col">
      <header className="-mt-px shrink-0 bg-forest text-mint">
        <div className="flex h-16 items-center gap-2 px-4">
          <Link href={nav[0].href} className="mr-auto font-serif text-2xl font-bold">Eco Food</Link>
          {role === "user" && (
            <>
              <Link href="/notifications" aria-label="Notifications" className="icon-btn hover:bg-white/10"><Bell size={22} /></Link>
              <Link href="/cart" aria-label={`Cart, ${count} items`} className="icon-btn relative hover:bg-white/10">
                <ShoppingCart size={22} />
                {count > 0 && <span className="absolute top-0.5 right-0 min-w-5 rounded-full bg-mint px-1 text-center text-xs leading-5 font-bold text-forest">{count}</span>}
              </Link>
            </>
          )}
        </div>
      </header>
      {DEMO && <p className="bg-ink px-4 py-1.5 text-center text-sm text-mint">Demo mode: data is saved only in this browser.</p>}
      <main key={path} className="min-h-0 flex-1 overflow-y-auto px-4 py-6">{children}</main>
      <nav aria-label="Main" className="grid shrink-0 grid-cols-5 border-t border-line bg-leaf framed:pb-5">
        {nav.map(({ href, label, Icon }) => (
          <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
            className="flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-muted aria-[current=page]:font-bold aria-[current=page]:text-forest">
            <Icon size={22} aria-hidden />{label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
