"use client";
import { useAuth } from "@/components/providers";
import { Note, PageTitle } from "@/components/ui";
import { useLocal } from "@/lib/hooks";

type Review = { id: string; food: string; stars: number; text: string };
const NONE: Review[] = [];

export default function Reviews() {
  const [list, setList] = useLocal<Review[]>(`reviews:${useAuth().user!.uid}`, NONE);
  return (
    <div className="mx-auto max-w-4xl">
      <PageTitle title="My Reviews" back="/profile" />
      <div className="grid items-start gap-6">
        <div className="grid gap-3">
          {list.length === 0 && <Note>No review yet. Reviews are saved in this browser.</Note>}
          {list.map((r) => (
            <div key={r.id} className="card p-4 break-words"><p className="font-bold text-forest">{r.food}</p><p role="img" aria-label={`${r.stars} out of 5 stars`} className="text-[#a86200]">{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</p><p className="text-muted">{r.text}</p></div>
          ))}
        </div>
        <form className="card grid gap-4 p-5" onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          setList((p) => [{ id: crypto.randomUUID(), food: String(d.get("food")).trim(), stars: Number(d.get("stars")), text: String(d.get("text")).trim() }, ...p]);
          e.currentTarget.reset();
        }}>
          <label className="field">Food or restaurant<input name="food" required className="input" /></label>
          <label className="field">Rating<select name="stars" defaultValue="5" className="input">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}</select></label>
          <label className="field">Review<textarea name="text" required rows={3} className="input" /></label>
          <button className="btn">Add New Review</button>
        </form>
      </div>
    </div>
  );
}
