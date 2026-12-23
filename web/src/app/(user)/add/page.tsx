"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth, useToast } from "@/components/providers";
import { Icon, IconLink, ImagePicker, PlusField, StockStepper } from "@/components/ui";
import { api } from "@/lib/api";
import { toStoredDate } from "@/lib/format";

export default function AddFood() {
  const { user } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [date, setDate] = useState("");
  const [stock, setStock] = useState(1);
  async function save(d: FormData) {
    const text = (k: string) => String(d.get(k)).trim();
    if (!text("name") || !text("location") || !text("description") || !date) return toast("Please fill in all fields");
    if (!file) return toast("Please select an image");
    try {
      await api.addMyFood(user!.uid, { name: text("name"), location: text("location"), expireDate: toStoredDate(date), description: text("description"), stock, imageUrl: await api.imageToUrl(file) });
      toast("Item added successfully");
      router.push("/home");
    } catch (e) {
      toast((e as Error).message);
    }
  }
  return (
    <div className="stretch grid min-h-full place-items-center bg-[url(/android/plusbg.png)] py-8">
      <form noValidate className="ml-3.5 w-[294px]" onSubmit={(e) => { e.preventDefault(); save(new FormData(e.currentTarget)); }}>
        <header className="ml-2.5 flex w-[250px] -translate-y-2 items-center p-2.5 pl-5"><IconLink href="/home" name="backbuttonreversed" label="Back" size={12} h={19} /><h1 className="flex-1 text-center text-2xl font-bold text-mint">Add Item</h1></header>
        <PlusField label="Insert Name" icon="baseline_short_text_24"><input name="name" placeholder="Insert Item Name" /></PlusField>
        <PlusField label="Insert Address" icon="location_add_item"><input name="location" placeholder="Insert Address" /></PlusField>
        <div className="mt-[15px] flex h-[217px] font-bold text-mint">
          <div className="w-[124px]">
            <p className="mb-[5px]">Insert Image</p>
            <ImagePicker file={file} onPick={setFile} />
            <p className="mt-5 mb-[5px]">Expired Date</p>
            <label className="relative flex h-9 w-[100px] items-center gap-0.5 rounded-[15px] bg-field pl-2.5 text-[10px] font-normal text-black focus-within:outline-2 focus-within:outline-white">
              <Icon name="baseline_calendar_month_24" />{date ? toStoredDate(date) : <span className="text-body">Select Date</span>}
              <input type="date" aria-label="Expired Date" value={date} onChange={(e) => setDate(e.target.value)} onClick={(e) => e.currentTarget.showPicker?.()} className="absolute inset-0 size-full cursor-pointer opacity-0" />
            </label>
          </div>
          <div className="mt-5"><p>Stocks</p><StockStepper value={stock} onChange={setStock} /></div>
        </div>
        <label className="block font-bold text-mint">Description<textarea name="description" placeholder="Insert Description" className="mt-[5px] block h-[82px] w-[251px] resize-none rounded-[15px] bg-field p-2 text-xs font-normal text-black placeholder:text-body" /></label>
        <button className="btn mt-5 h-[38px] w-[251px] rounded-[30px] bg-mint text-forest">Save Changes</button>
      </form>
    </div>
  );
}
