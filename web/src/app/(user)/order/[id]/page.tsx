"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import { FoodCard } from "@/components/food-card";
import { useToast } from "@/components/providers";
import { CartScreen } from "@/components/ui";
import { api } from "@/lib/api";
import { useCart, useLoad } from "@/lib/hooks";

export default function FoodDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: item, loading } = useLoad(`item:${id}`, () => api.getItem(id));
  const cart = useCart();
  const toast = useToast();
  const [quantity, setQuantity] = useState(1);
  return (
    <CartScreen title="Add Item" back="/order">
      {item ? (
        <div className="my-auto">
          <FoodCard item={item} value={quantity} onChange={setQuantity} max={item.stock} />
          <button className="btn-order mx-auto flex" disabled={quantity < 1 || quantity > item.stock} onClick={() => {
            const next = cart.quantityOf(item.id) + quantity;
            if (next > item.stock) return toast("Quantity exceeds stock");
            cart.setQuantity(item, next);
            toast(`${item.name} added to cart`);
          }}>Add to Cart</button>
        </div>
      ) : !loading && <p className="p-10 text-center text-mint">Item not found</p>}
    </CartScreen>
  );
}
