"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth, useToast } from "@/components/providers";
import { CartScreen } from "@/components/ui";
import { api } from "@/lib/api";
import { useCart } from "@/lib/hooks";
import { PAYMENT_METHODS } from "@/lib/types";

export default function Checkout() {
  const { user } = useAuth();
  const cart = useCart();
  const router = useRouter();
  const toast = useToast();
  const [method, setMethod] = useState<string>(PAYMENT_METHODS[0]);
  const [busy, setBusy] = useState(false);
  async function pay() {
    setBusy(true);
    try {
      // One order for the whole cart. The Android app saves the full order once per cart line.
      await api.addOrder({
        userId: user!.uid,
        items: cart.lines.map((l) => ({ name: l.item.name, price: l.item.price, quantity: l.quantity })),
        totalPrice: cart.total,
        totalQuantity: cart.count,
        paymentMethod: method,
        timestamp: Date.now(),
      });
      router.replace("/success");
      cart.clear();
    } catch (e) {
      toast((e as Error).message);
      setBusy(false);
    }
  }
  return (
    <CartScreen title="My Cart" back="/cart">
      <div className="mx-4 mt-2 mb-4 flex flex-col items-center rounded-xl bg-mint p-4 text-ink shadow-[0_4px_12px_rgb(0_0_0/0.3)]">
        <h2 className="mb-4 text-2xl font-bold">Checkout</h2>
        <p>Total Quantity : {cart.count}</p>
        <label className="mt-2 w-full text-center text-lg font-bold">Select Payment Method:
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="mt-2 block h-8 w-full bg-transparent px-2 text-base font-normal text-black">{PAYMENT_METHODS.map((m) => <option key={m}>{m}</option>)}</select>
        </label>
      </div>
      <p className="flex justify-between text-2xl font-bold text-[#a9bfb4]"><span>Total : </span><span className="text-mint">${cart.total.toFixed(2)}</span></p>
      <button className="btn-order mx-auto mt-4 shrink-0" disabled={busy || !cart.count} onClick={pay}>Checkout</button>
    </CartScreen>
  );
}
