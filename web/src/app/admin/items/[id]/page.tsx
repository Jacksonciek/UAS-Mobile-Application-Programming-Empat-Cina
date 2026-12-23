"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers";
import { Note, PageTitle, Photo, Stepper } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/hooks";
import type { FoodItem } from "@/lib/types";

export default function AdminItem() {
  const { id } = useParams<{ id: string }>();
  const { data: item, error, loading } = useLoad(`item:${id}`, () => api.getItem(id));
  return (
    <>
      <PageTitle title="Update Item" back="/admin/items" />
      {loading ? <Note>Loading…</Note> : error ? <Note error>{error}</Note> : !item ? <Note>This item no longer exists.</Note> : <Editor item={item} />}
    </>
  );
}

function Editor({ item }: { item: FoodItem }) {
  const router = useRouter();
  const toast = useToast();
  const [stock, setStock] = useState(item.stock);
  const [price, setPrice] = useState(String(item.price));
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");
  async function run(action: () => Promise<void>, message: string) {
    setError("");
    try {
      await action();
      toast(message);
      router.push("/admin/items");
    } catch (e) {
      setError((e as Error).message);
    }
  }
  return (
    <div className="grid gap-6">
      <Photo src={item.imageUrl} alt={item.name} className="aspect-4/3 w-full rounded-2xl" />
      <form className="grid content-start gap-4" onSubmit={(e) => { e.preventDefault(); run(() => api.updateItem(item.id, { stock, price: Number(price) }), "Item updated"); }}>
        <div><h2 className="text-2xl">{item.name}</h2><p className="text-muted">{item.category}, {item.location}</p></div>
        <p>{item.description}</p>
        <label className="field">Price (Rp)<input type="number" min={1} required value={price} onChange={(e) => setPrice(e.target.value)} className="input" /></label>
        <div className="field">Stock<div><Stepper label="stock" value={stock} onChange={setStock} /></div></div>
        {error && <p role="alert" className="text-danger">{error}</p>}
        <button className="btn">Save changes</button>
        {confirming ? (
          <div className="card grid gap-3 p-4">
            <p>Remove {item.name} from the menu for good?</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn bg-danger hover:bg-danger/85" onClick={() => run(() => api.deleteItem(item.id), "Item removed")}>Remove item</button>
              <button type="button" className="btn-ghost" onClick={() => setConfirming(false)}>Keep it</button>
            </div>
          </div>
        ) : <button type="button" className="btn-ghost" onClick={() => setConfirming(true)}>Remove item…</button>}
      </form>
    </div>
  );
}
