"use client";
import { Eye, EyeOff, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useAuth, useToast } from "@/components/providers";
import { Note, Photo } from "@/components/ui";
import { api } from "@/lib/api";
import { daysLabel, daysLeft, rupiah } from "@/lib/format";
import { useLoad } from "@/lib/hooks";

export default function Home() {
  const { user, profile } = useAuth();
  const toast = useToast();
  const uid = user!.uid;
  const food = useLoad(`food:${uid}`, () => api.listMyFood(uid));
  const orders = useLoad(`orders:${uid}`, () => api.listOrders(uid));
  const [shown, setShown] = useState(false);
  const soon = (food.data ?? [])
    .map((f) => ({ ...f, left: daysLeft(f.expireDate) }))
    .filter((f): f is typeof f & { left: number } => f.left !== null && f.left >= 0)
    .sort((a, b) => a.left - b.left);

  async function remove(id: string) {
    try {
      await api.deleteMyFood(uid, id);
      food.reload();
    } catch (e) {
      toast((e as Error).message);
    }
  }

  return (
    <div className="grid gap-8">
      <h1 className="text-3xl">Hello {profile?.name || "there"}</h1>
      <section className="flex flex-wrap items-center gap-4 rounded-2xl bg-forest p-6 text-mint">
        <div className="mr-auto">
          <p>Total spent</p>
          <p className="flex items-center gap-1 text-3xl font-bold tabular-nums">
            {!shown ? "Rp ******" : orders.data ? rupiah(orders.data.reduce((n, o) => n + o.totalPrice, 0)) : orders.error ? "Unavailable" : "Loading…"}
            <button aria-label={shown ? "Hide amount" : "Show amount"} onClick={() => setShown(!shown)} className="icon-btn hover:bg-white/10">{shown ? <EyeOff size={22} /> : <Eye size={22} />}</button>
          </p>
        </div>
        <Link href="/order" className="inline-flex min-h-11 items-center rounded-xl bg-mint px-5 font-bold text-forest hover:bg-white">Order food</Link>
      </section>
      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-2xl">Almost Expired</h2>
          <Link href="/add" className="btn-ghost">Add item</Link>
        </div>
        {food.loading ? <Note>Loading your food…</Note>
          : food.error ? <Note error>Could not load your food: {food.error}</Note>
          : soon.length === 0 ? <Note>Nothing to use up. Add the food you have at home to see what expires first.</Note>
          : (
            <ul className="grid grid-cols-2 gap-3">
              {soon.map((f) => (
                <li key={f.id} className="card overflow-hidden">
                  <Photo src={f.imageUrl} alt="" className="aspect-4/3 w-full" />
                  <div className="flex items-start gap-1 p-3 pr-1">
                    <div className="min-w-0 flex-1">
                      <p className="font-bold break-words">{f.name}</p>
                      <p className={`text-sm ${f.left <= 3 ? "font-bold text-danger" : "text-muted"}`}>{daysLabel(f.left)}</p>
                      <p className="text-sm text-muted">Stock: {f.stock}</p>
                    </div>
                    <button aria-label={`Remove ${f.name}`} onClick={() => remove(f.id)} className="icon-btn text-muted hover:bg-forest/10"><Trash2 size={18} /></button>
                  </div>
                </li>
              ))}
            </ul>
          )}
      </section>
    </div>
  );
}
