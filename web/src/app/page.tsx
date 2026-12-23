"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/providers";
import { ADMIN_EMAIL } from "@/lib/types";

const ALT = [
  "Welcome to Eco Food. Between 2000 and 2019, Indonesia generated an estimated 23-48 million tons of food waste annually",
  "Eco Food. Empowering you to make sustainable food choices that benefit your health and the environment",
  "Pay half the price, same taste, and become an agent of change to save food!",
];

export default function Welcome() {
  const { user } = useAuth();
  const router = useRouter();
  const [splash, setSplash] = useState(true);
  const [page, setPage] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1500);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!splash && user) router.replace(user.email === ADMIN_EMAIL ? "/admin" : "/home");
  }, [splash, user, router]);

  if (splash || user) return <main data-status="light" className="grid h-full place-items-center bg-forest"><Image src="/logo.png" alt="Eco Food" width={230} height={142} priority className="rise" /></main>;
  return (
    <main data-status={page ? "light" : "dark"} className={`flex h-full flex-col pt-[var(--top)] ${page ? "bg-forest" : "bg-mint"}`}>
      <div className="relative min-h-0 flex-1">
        <Image key={page} src={`/intro/${page + 1}.png`} alt={ALT[page]} fill priority sizes="440px" className="object-fill" />
        {page === 2 && <Link href="/login" className="absolute bottom-24 left-1/2 grid h-[50px] w-[320px] -translate-x-1/2 place-items-center rounded-[30px] bg-mint text-lg font-bold text-forest">Get Started</Link>}
        <div className="absolute inset-x-6 bottom-5 flex h-[50px] items-center justify-between">
          <button aria-label="Previous" onClick={() => setPage(page - 1)} className={`stretch size-[50px] bg-[url(/android/ic_arrow_left.png)] ${page ? "" : "invisible"}`} />
          <span aria-hidden className="flex gap-2.5">{ALT.map((a, i) => <i key={a} className={`size-2.5 rounded-full border-2 ${i === page ? "border-mint" : "border-[#123e32]"}`} />)}</span>
          <button aria-label="Next" onClick={() => setPage(page + 1)} className={`stretch size-[50px] bg-[url(/android/ic_arrow_right.png)] ${page < 2 ? "" : "invisible"}`} />
        </div>
      </div>
    </main>
  );
}
