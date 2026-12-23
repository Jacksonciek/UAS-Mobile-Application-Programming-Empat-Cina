"use client";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/hooks";
import { double } from "@/lib/format";

export default function Stats() {
  const { data } = useLoad("orders", () => api.listOrders());
  return (
    <div className="flex h-full flex-col">
      <h1 className="mx-auto mt-5 w-[200px] rounded-[30px] bg-forest p-4 text-center text-xl font-bold text-white">Statistics</h1>
      <p className="grid flex-1 place-items-center text-lg font-bold">{data ? `Total Profit: Rp.${double(data.reduce((n, o) => n + o.totalPrice, 0))}` : "Loading..."}</p>
    </div>
  );
}
