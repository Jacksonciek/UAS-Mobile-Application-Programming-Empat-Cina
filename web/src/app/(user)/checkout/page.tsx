"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/components/providers";
import { Note, PageTitle } from "@/components/ui";
import { api } from "@/lib/api";
import { rupiah } from "@/lib/format";
import { useCart, useLocal } from "@/lib/hooks";
import { PAYMENT_METHODS } from "@/lib/types";

export default function Checkout() {
  const { user } = useAuth();
  const cart = useCart();
  const router = useRouter();
  const [preferred] = useLocal<string>(`payment:${user!.uid}`, PAYMENT_METHODS[0]);
  const [chosen, setChosen] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const method = chosen || preferred;

  async function pay() {
    setBusy(true);
    setError("");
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
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <PageTitle title="Checkout" back="/cart" />
      {cart.lines.length === 0 ? <Note>{busy ? "Order placed." : "Your cart is empty."}</Note> : (
        <div className="card grid gap-5 p-5">
          <ul className="grid gap-2">
            {cart.lines.map((l) => (
              <li key={l.item.id} className="flex justify-between gap-4"><span>{l.quantity} × {l.item.name}</span><span className="tabular-nums">{rupiah(l.quantity * l.item.price)}</span></li>
            ))}
          </ul>
          <p className="flex justify-between gap-4 border-t border-line pt-4 text-xl font-bold"><span>Total</span><span className="tabular-nums">{rupiah(cart.total)}</span></p>
          <label className="field">Payment method
            <select className="input" value={method} onChange={(e) => setChosen(e.target.value)}>{PAYMENT_METHODS.map((m) => <option key={m}>{m}</option>)}</select>
          </label>
          {error && <p role="alert" className="text-danger">{error}</p>}
          <button className="btn" disabled={busy} onClick={pay}>{busy ? "Placing order…" : "Pay & Confirm"}</button>
        </div>
      )}
    </div>
  );
}
