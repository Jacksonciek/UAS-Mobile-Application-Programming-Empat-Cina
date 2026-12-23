"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers";
import { ImagePicker, PlusField, StockStepper } from "@/components/ui";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/types";

export default function AdminAdd() {
  const toast = useToast();
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [stock, setStock] = useState(1);
  async function save(d: FormData) {
    const text = (k: string) => String(d.get(k) ?? "").trim();
    const price = Number(text("price"));
    if (!text("name") || !text("location") || !text("price") || !text("description") || !text("category")) return toast("Please fill all fields");
    if (!(price > 0)) return toast("Please enter a valid price");
    if (!file) return toast("Please select an image");
    try {
      await api.addItem({ name: text("name"), location: text("location"), price, description: text("description"), category: text("category"), stock, imageUrl: await api.imageToUrl(file) });
      toast("Item successfully uploaded");
      router.push("/admin/items");
    } catch (e) {
      toast((e as Error).message);
    }
  }
  return (
    <div className="stretch grid min-h-full place-items-center bg-[url(/android/plusbg.png)] py-10">
      <form noValidate className="ml-3.5 w-[294px]" onSubmit={(e) => { e.preventDefault(); save(new FormData(e.currentTarget)); }}>
        <h1 className="text-center text-base font-bold text-white">ADD ITEM</h1>
        <PlusField label="Insert Name" icon="baseline_short_text_24"><input name="name" placeholder="Insert Item Name" /></PlusField>
        <PlusField label="Insert Address" icon="location_add_item"><input name="location" placeholder="Insert Address" /></PlusField>
        <PlusField label="Insert Price" icon="money"><input name="price" inputMode="decimal" placeholder="Insert Price" /></PlusField>
        <label className="block font-bold text-mint">Choose Category
          <select name="category" defaultValue="" className="mt-2 block h-10 w-[254px] rounded-[30px] bg-field px-2 text-base font-normal text-black"><option value="" disabled>Choose Category</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        <div className="mt-[15px] flex h-[140px] font-bold text-mint">
          <div className="w-[124px]"><p className="mb-[5px]">Insert Image</p><ImagePicker file={file} onPick={setFile} /></div>
          <div className="mt-5"><p>Stocks</p><StockStepper value={stock} onChange={setStock} /></div>
        </div>
        <label className="block font-bold text-mint">Description<textarea name="description" placeholder="Insert Description" className="mt-[5px] block h-[82px] w-[251px] resize-none rounded-[15px] bg-field p-2 text-xs font-normal text-black placeholder:text-body" /></label>
        <button className="btn mt-5 h-[38px] w-[251px] rounded-[30px] bg-mint text-forest">Save Changes</button>
      </form>
    </div>
  );
}
