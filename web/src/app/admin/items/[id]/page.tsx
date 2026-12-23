"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { FoodCard } from "@/components/food-card";
import { useToast } from "@/components/providers";
import { CartScreen } from "@/components/ui";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/hooks";

/** The number is the stock, saved with "Save changes". */
export default function UpdateItem() {
  const { id } = useParams<{ id: string }>();
  const { data: item, loading } = useLoad(`item:${id}`, () => api.getItem(id));
  const [stock, setStock] = useState<number | null>(null);
  const toast = useToast();
  const router = useRouter();
  return (
    <CartScreen title="Update Item" back="/admin/items">
      {item ? (
        <div className="my-auto">
          <FoodCard item={item} value={stock ?? item.stock} onChange={setStock} />
          <button className="btn-order mx-auto flex" onClick={() => api.updateItem(item.id, { stock: stock ?? item.stock }).then(() => { toast("Item updated"); router.push("/admin/items"); }, (e: Error) => toast(e.message))}>Save changes</button>
        </div>
      ) : !loading && <p className="p-10 text-center text-mint">Item not found</p>}
    </CartScreen>
  );
}
