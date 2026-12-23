"use client";
import { useAuth } from "@/components/providers";
import { useTrackedFood } from "@/components/tracked-food";
import { IconLink, Photo } from "@/components/ui";
import { api } from "@/lib/api";
import { dateTime } from "@/lib/format";
import { useLoad } from "@/lib/hooks";

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
/** The five fixed cards of the Android screen. */
const SAMPLES = [["123456789", true, true], ["4r3w8910", false, true], ["45543910", false, false], ["9g0sk4ts", true, false], ["45543910", false, false]] as const;

export default function Notifications() {
  const uid = useAuth().user!.uid;
  const { list } = useTrackedFood();
  const orders = useLoad(`orders:${uid}`, () => api.listOrders(uid)).data ?? [];
  const cards = [
    ...list.filter((f) => f.left <= 3).map((f) => ({ title: `Your ${f.name} is almost expired`, text: `${f.left} days left`, image: f.imageUrl, dark: true, fresh: true })),
    ...orders.map((o) => ({ title: `Your order #${o.id} has been confirmed`, text: dateTime(o.timestamp), image: "/food/pizza.jpg", dark: false, fresh: true })),
    ...SAMPLES.map(([id, dark, fresh]) => ({ title: `Your order #${id} has been confirmed`, text: LOREM, image: "/food/pizza.jpg", dark, fresh })),
  ];
  return (
    <>
      <header className="relative mt-2.5 flex h-12 items-center justify-center"><span className="absolute left-12"><IconLink href="/home" name="backbutton" label="Back" size={12} h={19} /></span><h1 className="text-2xl font-bold text-[#245136]">Notification</h1></header>
      <ul className="p-[15px]">
        {cards.map((c, i) => (
          <li key={i} className={`elevated relative mb-2.5 flex rounded-[20px] p-[18px] ${c.dark ? "bg-[#245136] text-mint" : "bg-[#f1f9e8] text-[#5f6368]"}`}>
            <Photo src={c.image} alt="" className="size-[60px] shrink-0 rounded-[15px]" />
            <div className="mr-[50px] ml-5"><p className={`text-xs font-bold ${c.dark ? "" : "text-order"}`}>{c.title}</p><p className="text-[10px]">{c.text}</p></div>
            {c.fresh && <span className={`absolute right-[23px] bottom-[18px] text-xs font-bold ${c.dark ? "" : "text-[#245136]"}`}>New</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
