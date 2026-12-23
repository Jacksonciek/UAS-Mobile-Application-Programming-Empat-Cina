"use client";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import { useEffect, useRef } from "react";

// iPhone 17 Pro Max: 440 x 956 pt screen. Bezel (14px a side) and page margin included in the fit below.
const OUTER_HEIGHT = 956 + 28 + 32;

/** Draws the app inside a phone. On a real phone the frame classes (`framed:`) do not apply and the app fills the screen. */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  const phone = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const framed = window.matchMedia("(min-width: 501px) and (min-height: 501px)");
    const fit = () => {
      if (phone.current) phone.current.style.zoom = framed.matches ? String(Math.min(1, window.innerHeight / OUTER_HEIGHT)) : "1";
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <div className="grid h-dvh grid-cols-[minmax(0,1fr)] place-items-center framed:bg-line">
      <div ref={phone} className="phone relative size-full framed:h-[984px] framed:w-[468px] framed:rounded-[76px] framed:bg-black framed:p-[14px] framed:shadow-[0_0_0_3px_#8d9299,0_24px_60px_rgb(16_47_21/0.35)]">
        <i aria-hidden className="absolute top-44 -left-[6px] hidden h-9 w-[4px] rounded-l bg-[#8d9299] framed:block" />
        <i aria-hidden className="absolute top-60 -left-[6px] hidden h-16 w-[4px] rounded-l bg-[#8d9299] framed:block" />
        <i aria-hidden className="absolute top-80 -left-[6px] hidden h-16 w-[4px] rounded-l bg-[#8d9299] framed:block" />
        <i aria-hidden className="absolute top-72 -right-[6px] hidden h-24 w-[4px] rounded-r bg-[#8d9299] framed:block" />
        <div className="relative flex size-full flex-col overflow-hidden bg-mint framed:rounded-[62px]">
          <div aria-hidden className="status absolute inset-x-0 top-0 z-40 hidden h-[58px] items-center justify-between px-9 pt-2 text-base font-bold text-black framed:flex">
            <span>9:41</span>
            <span className="absolute top-[13px] left-1/2 h-[36px] w-[124px] -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-1.5"><Signal size={17} /><Wifi size={17} /><BatteryFull size={22} /></span>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
          <span aria-hidden className="pointer-events-none absolute bottom-2 left-1/2 z-50 hidden h-[5px] w-36 -translate-x-1/2 rounded-full bg-ink framed:block" />
        </div>
      </div>
    </div>
  );
}
