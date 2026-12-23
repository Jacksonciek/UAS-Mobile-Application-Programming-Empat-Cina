"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth, useToast } from "@/components/providers";
import { ImagePicker, PageTitle, Stepper } from "@/components/ui";
import { api } from "@/lib/api";
import { toStoredDate } from "@/lib/format";

export default function AddFood() {
  const { user } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [stock, setStock] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save(d: FormData) {
    if (!file) return setError("Please select an image.");
    const text = (k: string) => String(d.get(k)).trim();
    setBusy(true);
    setError("");
    try {
      const imageUrl = await api.upload(`user_items/${user!.uid}/${crypto.randomUUID()}`, file);
      await api.addMyFood(user!.uid, { name: text("name"), location: text("location"), expireDate: toStoredDate(text("date")), description: text("description"), stock, imageUrl });
      toast("Item added successfully");
      router.push("/home");
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }
  return (
    <div className="mx-auto max-w-4xl">
      <PageTitle title="Add Item" />
      <form className="grid items-start gap-6" onSubmit={(e) => { e.preventDefault(); save(new FormData(e.currentTarget)); }}>
        <ImagePicker file={file} onPick={setFile} label="Select image" />
        <div className="grid gap-4">
          <label className="field">Item name<input name="name" required className="input" /></label>
          <label className="field">Location<input name="location" required placeholder="Fridge, pantry…" className="input" /></label>
          <label className="field">Expiration date<input name="date" type="date" required className="input" /></label>
          <div className="field">Stock<div><Stepper label="stock" value={stock} min={1} onChange={setStock} /></div></div>
          <label className="field">Description<textarea name="description" required rows={3} className="input" /></label>
          {error && <p role="alert" className="text-danger">{error}</p>}
          <button className="btn" disabled={busy}>{busy ? "Saving…" : "Save Changes"}</button>
        </div>
      </form>
    </div>
  );
}
