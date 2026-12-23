"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "./providers";

/** A drawable converted from the Android app. */
export function Icon({ name, size = 24, h, alt = "", className = "" }: { name: string; size?: number; h?: number; alt?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/android/${name}.svg`} alt={alt} width={size} height={h ?? size} style={{ width: size, height: h ?? size }} className={`shrink-0 ${className}`} />;
}

export function IconLink({ href, name, label, size = 32, h }: { href: string; name: string; label: string; size?: number; h?: number }) {
  return <Link href={href} aria-label={label} className="relative inline-grid place-items-center after:absolute after:-inset-3"><Icon name={name} size={size} h={h} /></Link>;
}

export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [broken, setBroken] = useState("");
  if (!src || broken === src) return <div role="img" aria-label={alt} className={`bg-line ${className}`} />;
  // Photos are data URLs or local files, which next/image does not optimise.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} onError={() => setBroken(src)} className={`object-cover ${className}`} />;
}

/** Green curved background with a centred title: cart, checkout and item detail. */
export function CartScreen({ title, back, children }: { title: string; back: string; children: React.ReactNode }) {
  return (
    <div className="stretch flex h-full flex-col bg-[url(/android/cartbg.png)] p-4">
      <header className="relative mt-2.5 flex h-12 shrink-0 items-center justify-center">
        <span className="absolute left-6"><IconLink href={back} name="backbuttonreversed" label="Back" size={12} h={19} /></span>
        <h1 className="text-2xl font-bold text-mint">{title}</h1>
      </header>
      {children}
    </div>
  );
}

export function PillHeader({ title, left, right }: { title: string; left: React.ReactNode; right: React.ReactNode }) {
  return <header className="flex shrink-0 items-center justify-evenly">{left}<h1 className="pill h-10 w-[150px] text-xl font-bold">{title}</h1>{right}</header>;
}

export function RoundStepper({ value, onChange, max }: { value: number; onChange: (n: number) => void; max?: number }) {
  const toast = useToast();
  return (
    <div className="mt-2 flex items-center">
      <button type="button" aria-label="Decrease quantity" onClick={() => value > 1 && onChange(value - 1)} className="size-10 rounded-full bg-order text-xl text-white">-</button>
      <input aria-label="Quantity" inputMode="numeric" value={value || ""} onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "").slice(0, 4)))} className="mx-2 h-10 w-[60px] border-b border-body bg-transparent text-center text-base text-black outline-none focus:border-b-2 focus:border-forest" />
      <button type="button" aria-label="Increase quantity" onClick={() => (max !== undefined && value >= max ? toast("Maximum stock reached") : onChange(value + 1))} className="size-10 rounded-full bg-order text-xl text-white">+</button>
    </div>
  );
}

export function StockStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const b = "relative size-5 rounded-[10px] bg-mint text-[13px] leading-none text-forest after:absolute after:-inset-3";
  return (
    <div className="flex h-[54px] items-center">
      <button type="button" aria-label="Decrease stock" onClick={() => value > 1 && onChange(value - 1)} className={b}>-</button>
      <output className="m-4 text-base text-white">{String(value).padStart(2, "0")}</output>
      <button type="button" aria-label="Increase stock" onClick={() => onChange(value + 1)} className={b}>+</button>
    </div>
  );
}

export function ImagePicker({ file, onPick }: { file: File | null; onPick: (f: File) => void }) {
  const [preview, setPreview] = useState<{ file: File; url: string } | null>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url); }, [preview]);
  return (
    <label aria-label="Insert image" className="relative grid size-[100px] cursor-pointer place-items-center overflow-hidden rounded-[15px] bg-field focus-within:outline-2 focus-within:outline-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {file && preview?.file === file ? <Photo src={preview.url} alt="Selected image" className="absolute inset-0 size-full" /> : <img src="/android/addimg.png" alt="" />}
      <input type="file" accept="image/*" className="sr-only" onChange={(e) => {
        const picked = e.target.files?.[0];
        if (!picked) return;
        setPreview({ file: picked, url: URL.createObjectURL(picked) });
        onPick(picked);
      }} />
    </label>
  );
}

export function PlusField({ label, icon, children }: { label: string; icon: string; children: React.ReactNode }) {
  return <label className="block font-bold text-mint">{label}<span className="field mt-[5px] h-10 w-[254px] rounded-[30px] text-xs font-normal"><Icon name={icon} />{children}</span></label>;
}
