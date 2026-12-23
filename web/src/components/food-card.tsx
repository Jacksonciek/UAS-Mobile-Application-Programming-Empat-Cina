import { double } from "@/lib/format";
import type { FoodItem } from "@/lib/types";
import { Photo, RoundStepper } from "./ui";

export function FoodCard({ item, value, onChange, max }: { item: FoodItem; value: number; onChange: (n: number) => void; max?: number }) {
  return (
    <div className="mx-3 my-[18px] rounded-xl bg-mint p-4 shadow-[0_6px_18px_rgb(0_0_0/0.35)]">
      <Photo src={item.imageUrl} alt={item.name} className="h-[300px] w-full rounded-xl" />
      <h2 className="mt-2 text-2xl font-bold">{item.name}</h2>
      <p className="mt-1">{item.description}</p>
      <p className="mt-1 text-xl">${double(item.price)}/pcs</p>
      <RoundStepper value={value} onChange={onChange} max={max} />
    </div>
  );
}
