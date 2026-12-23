"use client";
import { ArrowLeft, ImagePlus, Minus, Plus, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function PageTitle({ title, back, children }: { title: string; back?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      {back && <Link href={back} aria-label="Back" className="icon-btn border border-forest/30 text-forest hover:bg-forest/10"><ArrowLeft size={20} /></Link>}
      <h1 className="mr-auto text-3xl">{title}</h1>
      {children}
    </div>
  );
}

export function Note({ children, error }: { children: React.ReactNode; error?: boolean }) {
  return <div role={error ? "alert" : undefined} className={`card p-6 ${error ? "text-danger" : "text-muted"}`}>{children}</div>;
}

export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [broken, setBroken] = useState("");
  if (!src || broken === src) {
    return <div role="img" aria-label={alt} className={`grid place-items-center bg-line text-forest ${className}`}><ImagePlus aria-hidden /></div>;
  }
  // Photos are data URLs or local previews, which next/image does not optimise.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} onError={() => setBroken(src)} className={`object-cover ${className}`} />;
}

export function Avatar({ src, className = "size-20" }: { src: string | null | undefined; className?: string }) {
  return src
    ? <Photo src={src} alt="Your avatar" className={`rounded-full ${className}`} />
    : <span className={`grid place-items-center rounded-full bg-forest text-mint ${className}`}><UserRound size={36} aria-hidden /></span>;
}

export function Stepper({ value, onChange, min = 0, max = Infinity, label }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-xl border border-forest/30 bg-white">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="icon-btn text-forest hover:bg-forest/10 disabled:opacity-30"><Minus size={18} /></button>
      <output className="min-w-10 text-center font-bold tabular-nums">{value}</output>
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="icon-btn text-forest hover:bg-forest/10 disabled:opacity-30"><Plus size={18} /></button>
    </div>
  );
}

export function ImagePicker({ file, onPick, label }: { file: File | null; onPick: (f: File | null) => void; label: string }) {
  const [preview, setPreview] = useState<{ file: File; url: string } | null>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url); }, [preview]);
  return (
    <label className="relative grid aspect-4/3 cursor-pointer place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-forest/40 bg-leaf text-forest focus-within:outline-2 focus-within:outline-forest hover:bg-white">
      {file && preview?.file === file
        ? <Photo src={preview.url} alt="Selected image" className="absolute inset-0 size-full" />
        : <span className="grid justify-items-center gap-2 font-bold"><ImagePlus aria-hidden />{label}</span>}
      <input type="file" accept="image/*" className="sr-only"
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (!picked) return;
          setPreview({ file: picked, url: URL.createObjectURL(picked) });
          onPick(picked);
        }} />
    </label>
  );
}
