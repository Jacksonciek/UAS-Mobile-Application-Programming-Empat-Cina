"use client";
import { useAuth } from "@/components/providers";
import { Note, PageTitle } from "@/components/ui";
import { api } from "@/lib/api";
import { dateTime, daysLabel, daysLeft } from "@/lib/format";
import { useLoad } from "@/lib/hooks";

export default function Notifications() {
  const uid = useAuth().user!.uid;
  const { data, error, loading } = useLoad(`notifications:${uid}`, async () => {
    const [food, orders] = await Promise.all([api.listMyFood(uid), api.listOrders(uid)]);
    return [
      ...food
        .map((f) => ({ f, left: daysLeft(f.expireDate) }))
        .filter((x): x is typeof x & { left: number } => x.left !== null && x.left >= 0 && x.left <= 3)
        .sort((a, b) => a.left - b.left)
        .map(({ f, left }) => ({ id: f.id, title: `Use up your ${f.name}`, text: daysLabel(left), urgent: true })),
      ...orders.map((o) => ({ id: o.id, title: `Your order #${o.id} has been confirmed`, text: dateTime(o.timestamp), urgent: false })),
    ];
  });
  return (
    <div className="mx-auto max-w-2xl">
      <PageTitle title="Notification" back="/home" />
      {loading ? <Note>Loading…</Note> : error ? <Note error>{error}</Note> : !data?.length ? <Note>No notifications yet.</Note> : (
        <ul className="grid gap-3">
          {data.map((n) => (
            <li key={n.id} className={`rounded-2xl p-5 ${n.urgent ? "bg-forest text-mint" : "card"}`}><p className="font-bold break-words">{n.title}</p><p className={n.urgent ? "" : "text-muted"}>{n.text}</p></li>
          ))}
        </ul>
      )}
    </div>
  );
}
