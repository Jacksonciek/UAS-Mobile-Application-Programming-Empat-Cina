"use client";
import { MapPin, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/api";
import { rupiah } from "@/lib/format";
import { useLoad } from "@/lib/hooks";
import { CATEGORIES } from "@/lib/types";
import { Note, PageTitle, Photo } from "./ui";

export function Catalog({ title, base }: { title: string; base: string }) {
  const { data, error, loading } = useLoad("items", api.listItems);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();
  const items = (data ?? []).filter(
    (i) => (category === "All" || i.category === category) && (i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)),
  );
  return (
    <>
      <PageTitle title={title}>
        <label className="relative w-full">
          <span className="sr-only">Search food</span>
          <Search size={18} aria-hidden className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search food" className="input pl-10" />
        </label>
      </PageTitle>
      <div role="group" aria-label="Category" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}
            className="min-h-11 shrink-0 rounded-xl border border-forest/30 px-4 font-bold text-forest transition-colors hover:bg-forest/10 aria-pressed:bg-forest aria-pressed:text-mint">{c}</button>
        ))}
      </div>
      {loading ? <Note>Loading food…</Note>
        : error ? <Note error>Could not load the menu: {error}</Note>
        : items.length === 0 ? <Note>{q || category !== "All" ? "No food matches this search." : "There is no food on the menu yet."}</Note>
        : (
          <ul className="grid grid-cols-2 gap-3">
            {items.map((i) => (
              <li key={i.id}>
                <Link href={`${base}/${i.id}`} className="card group flex h-full flex-col overflow-hidden hover:border-forest/50">
                  <Photo src={i.imageUrl} alt="" className="aspect-square w-full" />
                  <div className="grid gap-1 p-3">
                    <h2 className="font-sans text-base leading-snug break-words group-hover:underline">{i.name}</h2>
                    <p className="font-bold">{rupiah(i.price)}</p>
                    <p className="flex items-center gap-1 text-sm text-muted"><MapPin size={14} aria-hidden className="shrink-0" /><span className="truncate">{i.location}</span></p>
                    <p className={`text-sm ${i.stock ? "text-muted" : "font-bold text-danger"}`}>{i.stock ? `${i.stock} left` : "Sold out"}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
    </>
  );
}
