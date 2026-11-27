// DealSift — finding: search, filter and sort. Pure functions over the deal
// list, so the same code answers the search box, the chips and the hash
// routes, and a test can call them without a browser.

import { VERDICTS, deals } from "./data.js";

export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function saved(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// state: { q, category, store, minOff, newLows, sort }
export function filterDeals(state) {
  const q = (state.q || "").trim().toLowerCase();
  let list = deals.filter((d) => {
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.newLows && d.verdict !== "new-low") return false;
    if (state.minOff && discountPct(d) < Math.max(0, state.minOff || 0)) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    best: (a, b) =>
      VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank ||
      discountPct(b) - discountPct(a) ||
      saved(b) - saved(a),
    pct: (a, b) => discountPct(b) - discountPct(a) || saved(b) - saved(a),
    saved: (a, b) => saved(b) - saved(a) || discountPct(b) - discountPct(a),
    price: (a, b) => a.price - b.price,
  }[state.sort || "best"];
  return list.sort(by);
}

export function boardStats() {
  const total = deals.length;
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const avgOff = Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / total);
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  return { total, newLows, avgOff, totalSaved };
}
