"use client";
import Link from "next/link";
import { useAuth, useToast } from "@/components/providers";
import { TrackedCard, useTrackedFood } from "@/components/tracked-food";
import { Icon, IconLink } from "@/components/ui";

export default function Home() {
  const { profile } = useAuth();
  const toast = useToast();
  const { list } = useTrackedFood();
  const money = "btn absolute top-[74px] h-10 w-[150px] rounded-[20px] bg-[#daece1] text-xs font-bold text-black";
  return (
    <div className="relative mx-auto h-[766px] w-full max-w-[440px]">
      <h1 className="absolute top-10 left-[17px] flex h-[62px] w-[230px] items-center pl-3 text-xl font-bold text-black">Hello {profile?.name}</h1>
      <span className="absolute top-[58px] right-[107px]"><IconLink href="/cart" name="cart" label="Cart" size={24} /></span>
      <span className="absolute top-[58px] right-[51px]"><IconLink href="/notifications" name="mail" label="Notifications" size={23} /></span>
      <section className="absolute top-[106px] left-1/2 h-[135px] w-[375px] max-w-[calc(100%-16px)] -translate-x-1/2 rounded-[30px] bg-forest text-mint">
        <p className="p-[15px] font-bold">Current Value</p>
        <p className="absolute top-9 left-[15px] text-xl font-bold">Rp ******</p>
        <button onClick={() => toast("Balance is not available in this demo")} className={`${money} left-[13px]`}>Balance</button>
        <button onClick={() => toast("Transfer is not available in this demo")} className={`${money} left-[181px]`}>Transfer</button>
      </section>
      <h2 className="absolute inset-x-0 top-[251px] text-center font-bold text-black">Almost Expired</h2>
      <div className="absolute top-[285px] left-1/2 flex h-[143px] w-[364px] max-w-full -translate-x-1/2 items-start overflow-x-auto">
        {list.map((f) => <TrackedCard key={f.id} food={f} />)}
      </div>
      <Link href="/see-all" className="absolute top-[424px] right-10 flex items-center">See All<Icon name="baseline_keyboard_arrow_right_24" /></Link>
      {/* eslint-disable @next/next/no-img-element */}
      <img src="/android/aeon.png" alt="AEON" className="absolute top-[456px] left-1/2 h-[120px] w-[364px] -translate-x-1/2 object-contain" />
      <img src="/android/ciputra.png" alt="Ciputra" className="absolute top-[615px] left-1/2 h-[120px] w-[364px] -translate-x-1/2 object-contain" />
    </div>
  );
}
