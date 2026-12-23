"use client";
import { useAuth } from "@/components/providers";
import { Icon, IconLink } from "@/components/ui";
import { api } from "@/lib/api";
import { dateTime, double } from "@/lib/format";
import { useLoad } from "@/lib/hooks";

export default function History() {
  const uid = useAuth().user!.uid;
  const { data } = useLoad(`orders:${uid}`, () => api.listOrders(uid));
  return (
    <div className="stretch flex h-full flex-col bg-[url(/android/bghistory.png)]">
      <header className="mt-5 flex shrink-0 items-center justify-center gap-[30px] p-2.5">
        <Icon name="search" size={32} /><h1 className="pill h-10 w-[150px] text-xl font-bold">My History</h1><IconLink href="/notifications" name="mail" label="Notifications" />
      </header>
      <ul className="mt-5 min-h-0 flex-1 overflow-y-auto p-2.5">
        {data?.length === 0 && <li className="p-10 text-center">No orders yet</li>}
        {data?.map((o) => (
          <li key={o.id} className="elevated mb-2.5 rounded-[20px] bg-[#f8fcf4] p-2.5 text-[#707070]">
            <p className="flex justify-between text-[13px]"><b className="text-forest">Order ID: {o.id}</b><span>{dateTime(o.timestamp)}</span></p>
            <hr className="my-[5px] border-[#808080]" />
            <p className="ml-5">Quantity: {o.totalQuantity}</p><p className="ml-5">Total Amount: Rp. {double(o.totalPrice)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
