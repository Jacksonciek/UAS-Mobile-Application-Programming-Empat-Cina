"use client";
import { useIncome } from "@/components/income";
import { Note, PageTitle } from "@/components/ui";
import { dateTime, rupiah } from "@/lib/format";

export default function Stats() {
  const { data, error } = useIncome();
  if (error) return <Note error>Error fetching data: {error}</Note>;
  if (!data) return <Note>Loading…</Note>;
  return (
    <>
      <PageTitle title="Statistics" />
      <dl className="mb-8 grid gap-3">
        {[["Total income", rupiah(data.total)], ["Orders", data.orders.length], ["Items sold", data.sold]].map(([k, v]) => (
          <div key={k} className="card p-5"><dt className="text-muted">{k}</dt><dd className="text-2xl font-bold tabular-nums">{v}</dd></div>
        ))}
      </dl>
      {data.orders.length === 0 ? <Note>No orders yet.</Note> : (
        <ul className="grid gap-3">
          {data.orders.map((o) => (
            <li key={o.id} className="card p-4">
              <p className="flex justify-between gap-4"><span className="text-muted">{dateTime(o.timestamp)}</span><span className="font-bold tabular-nums">{rupiah(o.totalPrice)}</span></p>
              <p className="mt-1">{o.items.map((i) => `${i.quantity} × ${i.name}`).join(", ")}</p>
              <p className="text-sm text-muted">{o.paymentMethod}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
