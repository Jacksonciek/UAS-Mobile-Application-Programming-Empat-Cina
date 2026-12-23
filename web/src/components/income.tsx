"use client";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/hooks";
import { CATEGORIES } from "@/lib/types";

/** All orders, plus income per category. Order lines only store the food name, so categories come from the menu. */
export function useIncome() {
  return useLoad("income", async () => {
    const [orders, items] = await Promise.all([api.listOrders(), api.listItems()]);
    const categoryOf = new Map(items.map((i) => [i.name, i.category]));
    const totals = new Map<string, number>();
    for (const line of orders.flatMap((o) => o.items)) {
      const c = categoryOf.get(line.name) ?? "Other";
      totals.set(c, (totals.get(c) ?? 0) + line.price * line.quantity);
    }
    return {
      orders,
      total: orders.reduce((n, o) => n + o.totalPrice, 0),
      sold: orders.reduce((n, o) => n + o.totalQuantity, 0),
      byCategory: [...CATEGORIES, "Other"].map((name) => ({ name, value: totals.get(name) ?? 0 })).filter((c) => c.value > 0),
    };
  });
}
