"use client";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import { useAuth } from "@/components/providers";
import { Note, PageTitle } from "@/components/ui";
import { useLocal } from "@/lib/hooks";

type Address = { id: string; label: string; street: string; postal: string; note: string };
const NONE: Address[] = [];

export default function Shipping() {
  const [list, setList] = useLocal<Address[]>(`addresses:${useAuth().user!.uid}`, NONE);
  return (
    <div className="mx-auto max-w-4xl">
      <PageTitle title="Shipping Address" back="/profile" />
      <div className="grid items-start gap-6">
        <div className="grid gap-3">
          {list.length === 0 && <Note>No address yet. Addresses are saved in this browser.</Note>}
          {list.map((a) => (
            <div key={a.id} className="card flex items-start gap-3 p-4">
              <div className="min-w-0 flex-1 break-words"><p className="font-bold">{a.label}</p><p className="text-muted">{a.street}, {a.postal}</p>{a.note && <p className="text-sm text-muted">{a.note}</p>}</div>
              <button aria-label={`Delete ${a.label}`} className="icon-btn text-danger hover:bg-danger/10" onClick={() => setList((p) => p.filter((x) => x.id !== a.id))}><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
        <form className="card grid gap-4 overflow-hidden p-5" onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          const text = (k: string) => String(d.get(k)).trim();
          setList((p) => [...p, { id: crypto.randomUUID(), label: text("label"), street: text("street"), postal: text("postal"), note: text("note") }]);
          e.currentTarget.reset();
        }}>
          <Image src="/map2.png" alt="" width={411} height={333} className="-mx-5 -mt-5 h-40 w-[calc(100%+2.5rem)] max-w-none object-cover" />
          <label className="field">Address<input name="street" required autoComplete="street-address" className="input" /></label>
          <label className="field">Label name<input name="label" required placeholder="Home" className="input" /></label>
          <label className="field">Postal code<input name="postal" required inputMode="numeric" autoComplete="postal-code" className="input" /></label>
          <label className="field">Description<input name="note" className="input" /></label>
          <button className="btn">Add New Address</button>
        </form>
      </div>
    </div>
  );
}
