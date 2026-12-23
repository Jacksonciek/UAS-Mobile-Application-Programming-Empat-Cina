"use client";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/providers";
import { CartScreen, Icon, Photo } from "@/components/ui";
import { api } from "@/lib/api";
import { double } from "@/lib/format";
import { useCart, type CartLine } from "@/lib/hooks";

export default function Cart() {
  const cart = useCart();
  const toast = useToast();
  const router = useRouter();
  async function add({ item, quantity }: CartLine) {
    const fresh = await api.getItem(item.id);
    if (!fresh) return toast("Item not found");
    if (quantity >= fresh.stock) return toast("Cannot exceed available stock");
    cart.setQuantity(fresh, quantity + 1);
  }
  return (
    <CartScreen title="My Cart" back="/home">
      <ul className="mt-2 min-h-0 flex-1 overflow-y-auto">
        {cart.lines.map((line) => (
          <li key={line.item.id} className="relative mb-[5px] flex rounded-2xl border-4 border-forest bg-mint p-1">
            <Photo src={line.item.imageUrl} alt="" className="size-[100px] rounded-2xl" />
            <div className="ml-4 min-w-0 pr-8">
              <p className="text-base font-bold">{line.item.name}</p>
              <p>Price: ${double(line.item.price)}</p>
              <p>Quantity: {line.quantity}</p>
              <button onClick={() => add(line)} className="btn mt-1 h-[30px] w-[60px] rounded-[50px] bg-forest text-white">Add</button>
            </div>
            <button aria-label={`Remove one ${line.item.name}`} onClick={() => cart.setQuantity(line.item, line.quantity - 1)} className="absolute top-[9px] right-[9px] after:absolute after:-inset-3"><Icon name="tongsampah" size={20} /></button>
          </li>
        ))}
      </ul>
      <p className="mt-2 flex justify-between text-2xl font-bold"><span>Total : </span><span className="text-ink">${cart.total.toFixed(2)}</span></p>
      <button className="btn-order mx-auto mt-4 shrink-0" onClick={() => (cart.count ? router.push("/checkout") : toast("Your cart is empty"))}>Checkout</button>
    </CartScreen>
  );
}
