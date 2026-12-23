"use client";
import { useAuth } from "@/components/providers";
import { PageTitle } from "@/components/ui";
import { useLocal } from "@/lib/hooks";
import { PAYMENT_METHODS } from "@/lib/types";

export default function Payment() {
  const [method, setMethod] = useLocal<string>(`payment:${useAuth().user!.uid}`, PAYMENT_METHODS[0]);
  return (
    <div className="mx-auto max-w-xl">
      <PageTitle title="Payment Method" back="/profile" />
      <fieldset className="grid gap-3">
        <legend className="mb-3 text-muted">Used first at checkout. You can still change it for each order.</legend>
        {PAYMENT_METHODS.map((m) => (
          <label key={m} className="card flex min-h-16 cursor-pointer items-center gap-4 px-5 font-bold has-checked:border-forest has-checked:bg-white">
            <input type="radio" name="method" checked={method === m} onChange={() => setMethod(() => m)} className="size-5 accent-forest" />{m}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
