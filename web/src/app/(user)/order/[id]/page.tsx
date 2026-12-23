"use client";
import { MapPin } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers";
import { Note, PageTitle, Photo, Stepper } from "@/components/ui";
import { api } from "@/lib/api";
import { rupiah } from "@/lib/format";
import { useCart, useLoad } from "@/lib/hooks";

export default function FoodDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: item, error, loading } = useLoad(`item:${id}`, () => api.getItem(id));
  const cart = useCart();
  const toast = useToast();
  const [quantity, setQuantity] = useState(1);
  if (loading) return <Note>Loading…</Note>;
  if (error) return <Note error>Could not load this item: {error}</Note>;
  if (!item) return <Note>This item is no longer on the menu. <Link href="/order" className="font-bold text-forest underline">Back to the menu</Link></Note>;

  const available = item.stock - cart.quantityOf(item.id);
  return (
    <>
      <PageTitle title={item.name} back="/order" />
      <div className="grid gap-6">
        <Photo src={item.imageUrl} alt={item.name} className="aspect-4/3 w-full rounded-2xl" />
        <div className="grid content-start gap-4">
          <p className="text-3xl font-bold">{rupiah(item.price)}<span className="text-base font-normal text-muted"> / pcs</span></p>
          <p className="flex items-center gap-1.5 text-muted"><MapPin size={18} aria-hidden />{item.location}</p>
          <p className="max-w-prose">{item.description}</p>
          <p className="text-muted">{item.stock} in stock{cart.quantityOf(item.id) > 0 && `, ${cart.quantityOf(item.id)} in your cart`}</p>
          <div className="flex flex-wrap gap-3">
            <Stepper label="quantity" value={Math.min(quantity, Math.max(available, 1))} min={1} max={Math.max(available, 1)} onChange={setQuantity} />
            <button className="btn flex-1" disabled={available < 1} onClick={() => {
              const n = Math.min(quantity, available);
              cart.setQuantity(item, cart.quantityOf(item.id) + n);
              setQuantity(1);
              toast(`${item.name} added to cart`);
            }}>{available < 1 ? "No more stock" : "Add to Cart"}</button>
          </div>
          <Link href="/cart" className="btn-ghost">View cart</Link>
        </div>
      </div>
    </>
  );
}
