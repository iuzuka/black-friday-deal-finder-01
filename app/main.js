// DealSift — wiring: the search box, the store/discount/sort picks, the
// new-lows toggle, the category chips and the hash routes all feed one
// state, and every change re-renders the same grid. Hash routes:
//   #/            every deal
//   #/new-lows    new lows only
//   #/cat/<name>  one category (URL-encoded, e.g. #/cat/Kitchen%20%26%20home)

import { CATEGORIES } from "./data.js";
import { filterDeals } from "./filters.js";
import { renderChips, renderDeals, renderStats } from "./views.js";

const state = { q: "", category: "", store: "", minOff: 0, newLows: false, sort: "best" };

const searchEl = document.getElementById("search");
const storeEl = document.getElementById("store");
const minOffEl = document.getElementById("minOff");
const sortEl = document.getElementById("sort");
const newLowsEl = document.getElementById("newLows");

function readHash() {
  const hash = location.hash.replace(/^#\/?/, "");
  if (hash === "new-lows") return { category: "", newLows: true };
  if (hash.startsWith("cat/")) {
    const name = decodeURIComponent(hash.slice(4));
    if (CATEGORIES.includes(name)) return { category: name, newLows: false };
  }
  return { category: "", newLows: false };
}

function applyRoute() {
  const route = readHash();
  state.category = route.category;
  state.newLows = route.newLows;
  newLowsEl.checked = state.newLows;
  render();
}

function goRoute() {
  if (state.newLows) location.hash = "#/new-lows";
  else if (state.category) location.hash = "#/cat/" + encodeURIComponent(state.category);
  else location.hash = "#/";
}

function render() {
  renderChips(state.category, (cat) => {
    state.category = cat;
    state.newLows = false;
    goRoute();
  });
  renderDeals(filterDeals(state));
}

searchEl.addEventListener("input", () => {
  state.q = searchEl.value;
  render();
});
storeEl.addEventListener("change", () => {
  state.store = storeEl.value;
  render();
});
minOffEl.addEventListener("change", () => {
  state.minOff = Number(minOffEl.value);
  render();
});
sortEl.addEventListener("change", () => {
  state.sort = sortEl.value;
  render();
});
newLowsEl.addEventListener("change", () => {
  state.newLows = newLowsEl.checked;
  if (state.newLows) state.category = "";
  goRoute();
});
document.getElementById("clear").addEventListener("click", () => {
  state.q = "";
  state.category = "";
  state.store = "";
  state.minOff = 0;
  state.newLows = false;
  state.sort = "best";
  searchEl.value = "";
  storeEl.value = "";
  minOffEl.value = "0";
  sortEl.value = "best";
  goRoute();
});
window.addEventListener("hashchange", applyRoute);
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchEl) {
    e.preventDefault();
    searchEl.focus();
  }
});

renderStats();
applyRoute();
