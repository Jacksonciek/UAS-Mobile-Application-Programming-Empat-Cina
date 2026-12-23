"use client";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/providers";
import { Note, PageTitle, Photo, Stepper } from "@/components/ui";
import { api } from "@/lib/api";
import { rupiah } from "@/lib/format";
import { useCart, type CartLine } from "@/lib/hooks";

export default function Cart() {
  const cart = useCart();
  const toast = useToast();
  async function change({ item, quantity }: CartLine, next: number) {
    if (next < quantity) return cart.setQuantity(item, next);
    try {
      const fresh = await api.getItem(item.id);
      if (!fresh) return toast("Item not found");
      if (next > fresh.stock) return toast("Cannot exceed available stock");
      cart.setQuantity(fresh, next);
    } catch {
      toast("Failed to fetch stock");
    }
  }
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle title="My Cart" back="/order" />
      {cart.lines.length === 0 ? <Note>Your cart is empty. <Link href="/order" className="font-bold text-forest underline">See the menu</Link></Note> : (
        <>
          <ul className="grid gap-3">
            {cart.lines.map((line) => (
              <li key={line.item.id} className="card flex flex-wrap items-center gap-4 p-3">
                <Photo src={line.item.imageUrl} alt="" className="size-20 rounded-xl" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold break-words">{line.item.name}</p>
                  <p className="text-muted">{rupiah(line.item.price)}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Stepper label={`quantity of ${line.item.name}`} value={line.quantity} min={1} onChange={(n) => change(line, n)} />
                  <button aria-label={`Remove ${line.item.name}`} className="icon-btn text-danger hover:bg-danger/10" onClick={() => cart.setQuantity(line.item, 0)}><Trash2 size={18} /></button>
                </div>
              </li>
            ))}
          </ul>
          <div className="card mt-6 flex flex-wrap items-center gap-4 p-5">
            <div className="mr-auto"><p className="text-muted">Total quantity: {cart.count}</p><p className="text-2xl font-bold">{rupiah(cart.total)}</p></div>
            <Link href="/checkout" className="btn">Checkout</Link>
          </div>
        </>
      )}
    </div>
  );
}
