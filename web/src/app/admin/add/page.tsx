"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers";
import { ImagePicker, PageTitle, Stepper } from "@/components/ui";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/types";

export default function AdminAdd() {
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
      const imageUrl = await api.upload(`items/${crypto.randomUUID()}.jpg`, file);
      await api.addItem({ name: text("name"), location: text("location"), price: Number(d.get("price")), description: text("description"), category: text("category"), stock, imageUrl });
      toast("Item successfully uploaded");
      router.push("/admin/items");
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }
  return (
    <div className="mx-auto max-w-4xl">
      <PageTitle title="Add Item" />
      <form className="grid items-start gap-6" onSubmit={(e) => { e.preventDefault(); save(new FormData(e.currentTarget)); }}>
        <ImagePicker file={file} onPick={setFile} label="Upload image" />
        <div className="grid gap-4">
          <label className="field">Item name<input name="name" required className="input" /></label>
          <label className="field">Location<input name="location" required className="input" /></label>
          <label className="field">Price (Rp)<input name="price" type="number" min={1} required className="input" /></label>
          <label className="field">Category
            <select name="category" required defaultValue="" className="input"><option value="" disabled>Choose category</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <div className="field">Stock<div><Stepper label="stock" value={stock} min={1} onChange={setStock} /></div></div>
          <label className="field">Description<textarea name="description" required rows={3} className="input" /></label>
          {error && <p role="alert" className="text-danger">{error}</p>}
          <button className="btn" disabled={busy}>{busy ? "Saving…" : "Save Changes"}</button>
        </div>
      </form>
    </div>
  );
}
