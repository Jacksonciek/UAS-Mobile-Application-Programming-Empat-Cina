"use client";
import { TrackedCard, useTrackedFood } from "@/components/tracked-food";
import { IconLink } from "@/components/ui";

export default function SeeAll() {
  const { list, loading } = useTrackedFood();
  return (
    <main className="min-h-full bg-[#fafafa] px-4 pt-[calc(var(--top)+12px)]">
      <header className="relative mb-4 flex h-12 items-center justify-center"><span className="absolute left-2"><IconLink href="/home" name="backbutton" label="Back" size={12} h={19} /></span><h1>See All Content</h1></header>
      {!loading && list.length === 0 && <p className="p-10 text-center">No items yet</p>}
      <div className="flex flex-wrap">{list.map((f) => <TrackedCard key={f.id} food={f} />)}</div>
    </main>
  );
}
