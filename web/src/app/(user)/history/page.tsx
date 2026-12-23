"use client";
import { useAuth } from "@/components/providers";
import { Note, PageTitle } from "@/components/ui";
import { api } from "@/lib/api";
import { dateTime, rupiah } from "@/lib/format";
import { useLoad } from "@/lib/hooks";

export default function History() {
  const uid = useAuth().user!.uid;
  const { data, error, loading } = useLoad(`orders:${uid}`, () => api.listOrders(uid));
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle title="My History" />
      {loading ? <Note>Loading orders…</Note> : error ? <Note error>Failed to load orders: {error}</Note> : !data?.length ? <Note>You have not ordered anything yet.</Note> : (
        <ul className="grid gap-3">
          {data.map((o) => (
            <li key={o.id} className="card p-5">
              <div className="flex flex-wrap justify-between gap-x-4 border-b border-line pb-3">
                <p className="font-bold text-forest break-all">Order ID: #{o.id}</p><p className="text-muted">{dateTime(o.timestamp)}</p>
              </div>
              <div className="mt-3 flex flex-wrap justify-between gap-x-4"><p>Quantity: {o.totalQuantity}</p><p className="font-bold">{rupiah(o.totalPrice)}</p></div>
              <details className="mt-1">
                <summary className="min-h-11 cursor-pointer py-2.5 font-bold text-forest">Detail</summary>
                <ul className="grid gap-1">
                  {o.items.map((i, n) => <li key={n} className="flex justify-between gap-4"><span>{i.quantity} × {i.name}</span><span>{rupiah(i.price * i.quantity)}</span></li>)}
                </ul>
                <p className="mt-2 text-muted">Paid with {o.paymentMethod}</p>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
