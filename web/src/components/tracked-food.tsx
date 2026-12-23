"use client";
import { api } from "@/lib/api";
import { daysLeft } from "@/lib/format";
import { useLoad } from "@/lib/hooks";
import type { MyFood } from "@/lib/types";
import { useAuth } from "./providers";
import { Photo } from "./ui";

/** Food the user added that has not expired, soonest first. */
export function useTrackedFood() {
  const uid = useAuth().user!.uid;
  const load = useLoad(`food:${uid}`, () => api.listMyFood(uid));
  const list = (load.data ?? [])
    .map((f) => ({ ...f, left: daysLeft(f.expireDate) ?? -1 }))
    .filter((f) => f.left >= 0)
    .sort((a, b) => a.left - b.left);
  return { ...load, list };
}

export function TrackedCard({ food }: { food: MyFood & { left: number } }) {
  return (
    <div className="m-2 w-24 shrink-0 rounded-md bg-white p-2 shadow-[0_1px_4px_rgb(0_0_0/0.3)]">
      <Photo src={food.imageUrl} alt="" className="mb-2 h-[42px] w-full" />
      <p className="mb-1 truncate font-bold text-[#212121]">{food.name}</p>
      <p className="mt-1 truncate text-xs">{food.left} days left</p>
    </div>
  );
}
