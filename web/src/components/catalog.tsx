"use client";
import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/api";
import { double } from "@/lib/format";
import { useLoad } from "@/lib/hooks";
import { CATEGORIES } from "@/lib/types";
import { Icon, IconLink, Photo } from "./ui";

export function Catalog({ base, icons }: { base: string; icons?: boolean }) {
  const { data } = useLoad("items", api.listItems);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();
  const items = data?.filter((i) => (category === "All" || i.category === category) && (i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)));
  return (
    <>
      <div className="flex items-center p-2.5">
        <label className={`stretch flex h-[70px] items-center gap-2 bg-[url(/android/search_order.svg)] pr-2.5 pb-3 pl-5 ${icons ? "w-[300px]" : "w-full"}`}>
          <Icon name="search" />
          <input type="search" aria-label="Search food" value={search} onChange={(e) => setSearch(e.target.value)} className="min-w-0 flex-1 bg-transparent text-lg text-black outline-none" />
        </label>
        {icons && <div className="ml-2.5 flex gap-2.5"><IconLink href="/cart" name="cart" label="Cart" size={25} /><IconLink href="/notifications" name="mail" label="Notifications" size={25} /></div>}
      </div>
      <div role="group" aria-label="Category" className="flex gap-4 overflow-x-auto px-2">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)} className="my-0.5 h-11 w-[100px] shrink-0 rounded-[50px] bg-forest text-sm font-bold text-mint aria-pressed:bg-mint aria-pressed:text-forest">{c}</button>
        ))}
      </div>
      {items?.length === 0 && <p className="p-10 text-center">No food found</p>}
      <ul className="mt-0.5 grid grid-cols-3">
        {items?.map((i) => (
          <li key={i.id} className="p-2">
            <Link href={`${base}/${i.id}`} className="elevated flex h-full flex-col items-center rounded-[20px] bg-[#f1f9e8] px-1.5 pb-1.5 text-center font-bold text-order">
              <span className="my-1 text-xs">{i.name}</span>
              <Photo src={i.imageUrl} alt="" className="size-[100px] rounded-xl" />
              <span className="mt-1 text-[10px] text-ink">Rp. {double(i.price)}/pcs</span>
              <span className="mt-0.5 text-[9px]">Stock : {i.stock} left</span>
              <span className="mt-[3px] text-[9px] text-[#5f6368]">{i.location}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
