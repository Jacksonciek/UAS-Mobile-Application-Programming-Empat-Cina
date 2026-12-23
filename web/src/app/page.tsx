"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/providers";
import { ADMIN_EMAIL } from "@/lib/types";

const SLIDES = [
  { title: "Welcome to Eco Food", text: "Between 2000 and 2019, Indonesia generated an estimated 23–48 million tons of food waste annually.", focus: "0% 100%", zoom: 1.25 },
  { title: "Good food, kept out of the bin", text: "Empowering you to make sustainable food choices that benefit your health and the environment.", focus: "50% 0%" },
  { title: "Half the price, same taste", text: "Pay half the price, same taste, and become an agent of change to save food!", focus: "50% 0%" },
];

export default function Welcome() {
  const { user } = useAuth();
  const router = useRouter();
  const [splash, setSplash] = useState(true);
  const [page, setPage] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1300);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!splash && user) router.replace(user.email === ADMIN_EMAIL ? "/admin" : "/home");
  }, [splash, user, router]);

  if (splash || user) {
    return <main className="grid h-full place-items-center bg-forest"><Image src="/logo.png" alt="Eco Food" width={230} height={142} priority className="rise" /></main>;
  }
  const slide = SLIDES[page];
  const last = page === SLIDES.length - 1;
  return (
    <main className="grid h-full grid-rows-[1fr_auto]">
      <div className="relative overflow-hidden bg-forest">
        <Image key={page} src={`/intro/${page + 1}.png`} alt="" fill priority sizes="440px" className="object-cover" style={{ objectPosition: slide.focus, transformOrigin: slide.focus, scale: slide.zoom }} />
      </div>
      <section aria-live="polite" className="flex min-h-96 flex-col justify-center gap-4 p-6 pb-10">
        <h1 className="text-4xl leading-tight">{slide.title}</h1>
        <p className="max-w-prose text-lg text-muted">{slide.text}</p>
        <div className="flex gap-2">
          {SLIDES.map((s, i) => (
            <button key={s.title} aria-label={`Page ${i + 1}`} aria-current={i === page} onClick={() => setPage(i)} className="grid h-11 w-10 place-items-center">
              <span className={`h-2 w-full rounded-full ${i === page ? "bg-forest" : "bg-forest/25"}`} />
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {last ? <Link href="/login" className="btn">Get Started</Link> : <button className="btn" onClick={() => setPage(page + 1)}>Next</button>}
          {page > 0 && <button className="btn-ghost" onClick={() => setPage(page - 1)}>Previous</button>}
          {!last && <Link href="/login" className="btn-ghost">Sign In</Link>}
        </div>
      </section>
    </main>
  );
}
