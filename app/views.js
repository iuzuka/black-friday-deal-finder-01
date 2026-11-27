// DealSift — rendering: the stats bar, the category chips and the deal
// cards. Every number on a card is computed from the deal itself, so the
// discount and the saving can never disagree with the two prices.

import { CATEGORIES, CHECKED_LABEL, VERDICTS, deals } from "./data.js";
import { boardStats, discountPct, money, saved } from "./filters.js";

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

export function renderStats() {
  const s = boardStats();
  const box = document.getElementById("stats");
  box.replaceChildren();
  const items = [
    ["Deals checked", String(s.total)],
    ["New lows", String(s.newLows)],
    ["Average discount", s.avgOff + "%"],
    ["Total you could save", money(s.totalSaved)],
    ["Stores", "4"],
  ];
  for (const [label, value] of items) {
    const wrap = el("div");
    wrap.append(el("dt", null, label), el("dd", null, value));
    box.append(wrap);
  }
}

export function renderChips(activeCategory, onPick) {
  const box = document.getElementById("chips");
  box.replaceChildren();
  const all = el("button", "chip", "All categories");
  all.type = "button";
  all.setAttribute("aria-pressed", String(!activeCategory));
  all.addEventListener("click", () => onPick(""));
  box.append(all);
  for (const cat of CATEGORIES) {
    const b = el("button", "chip", cat);
    b.type = "button";
    b.setAttribute("aria-pressed", String(activeCategory === cat));
    b.addEventListener("click", () => onPick(cat));
    box.append(b);
  }
}

export function dealCard(d) {
  const card = el("article", "card");
  card.dataset.deal = d.id;
  const top = el("div", "card-top");
  top.append(el("h3", null, d.title));
  const badge = el("span", "badge " + d.verdict, VERDICTS[d.verdict].label);
  top.append(badge);
  card.append(top);

  const storeLine = el("p", "store-line");
  storeLine.append(el("strong", null, d.store), document.createTextNode(" · " + d.category));
  card.append(storeLine);

  const row = el("div", "price-row");
  row.append(el("span", "price", money(d.price)));
  const wasText = d.wasNote ? money(d.was) + " list" : money(d.was);
  row.append(el("span", "was", wasText));
  row.append(el("span", "off", "−" + discountPct(d) + "%"));
  row.append(el("span", "save", "save " + money(saved(d))));
  card.append(row);

  card.append(el("p", "evidence", d.evidence));
  card.append(el("p", "checked", "Checked " + CHECKED_LABEL + " · Source: " + d.source));

  const go = el("a", "go", "View at " + d.store + " →");
  go.href = d.url;
  go.target = "_blank";
  go.rel = "noopener";
  card.append(go);
  return card;
}

export function renderDeals(list) {
  const grid = document.getElementById("deals");
  grid.replaceChildren();
  for (const d of list) grid.append(dealCard(d));
  document.getElementById("empty").hidden = list.length > 0;
  const total = deals.length;
  document.getElementById("count").textContent =
    list.length === total
      ? "Showing all " + total + " deals, best verdict first."
      : "Showing " + list.length + " of " + total + " deals.";
}
