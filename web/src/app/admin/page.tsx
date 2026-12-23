"use client";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useIncome } from "@/components/income";
import { Note } from "@/components/ui";
import { rupiah } from "@/lib/format";

const COLORS: Record<string, string> = { "Main Course": "#135040", Drinks: "#2f7fb8", Desserts: "#d9822b", Snacks: "#8a4fa3", Appetizers: "#7fb04a", Other: "#8a938c" };

export default function AdminHome() {
  const { data, error, loading } = useIncome();
  const [shown, setShown] = useState(false);
  const sum = data?.byCategory.reduce((n, c) => n + c.value, 0) ?? 0;
  const stops = (data?.byCategory ?? []).map((c, i, all) => {
    const from = all.slice(0, i).reduce((n, x) => n + x.value, 0);
    return `${COLORS[c.name]} ${(from / sum) * 100}% ${((from + c.value) / sum) * 100}%`;
  });
  return (
    <div className="grid gap-8">
      <h1 className="text-3xl">Hello Admin</h1>
      <section className="flex flex-wrap items-center gap-4 rounded-2xl bg-forest p-6 text-mint">
        <div className="mr-auto">
          <p>Total income</p>
          <p className="flex items-center gap-1 text-3xl font-bold tabular-nums">
            {!shown ? "Rp ******" : data ? rupiah(data.total) : error ? "Unavailable" : "Loading…"}
            <button aria-label={shown ? "Hide amount" : "Show amount"} onClick={() => setShown(!shown)} className="icon-btn hover:bg-white/10">{shown ? <EyeOff size={22} /> : <Eye size={22} />}</button>
          </p>
        </div>
        <Link href="/admin/stats" className="inline-flex min-h-11 items-center rounded-xl bg-mint px-5 font-bold text-forest hover:bg-white">See orders</Link>
      </section>
      <section>
        <h2 className="mb-4 text-2xl">Income by category</h2>
        {loading ? <Note>Loading…</Note> : error ? <Note error>Error fetching data: {error}</Note> : !sum ? <Note>No orders yet, so there is no income to show.</Note> : (
          <div className="card flex flex-wrap items-center justify-center gap-8 p-6">
            <div aria-hidden className="size-52 shrink-0 rounded-full" style={{ background: `conic-gradient(${stops.join(",")})` }} />
            <ul className="grid min-w-60 flex-1 gap-3">
              {data!.byCategory.map((c) => (
                <li key={c.name} className="flex items-center gap-3">
                  <span aria-hidden className="size-4 shrink-0 rounded" style={{ background: COLORS[c.name] }} />
                  <span className="mr-auto">{c.name}</span><span className="text-muted tabular-nums">{rupiah(c.value)}</span><span className="w-12 text-right font-bold tabular-nums">{Math.round((c.value / sum) * 100)}%</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
