# DealSift — Black Friday Deal Finder

[![make.fun bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun rank](https://make.fun/badge/black-friday-deal-finder-01/iuzuka/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun reward](https://make.fun/badge/black-friday-deal-finder-01/iuzuka/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

**DealSift** is a Black Friday and Cyber Monday deal finder with an honest verdict on every deal. It lists **42 real deals** — TVs, laptops, audio, smart home, kitchen, gaming, mobile and toys — each with its product, store, store link, sale price, usual price, discount, the date its price was checked and the source that reported it.

Built for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).
Try make.fun yourself with my referral link: https://make.fun/r/9p6337rb

## The honest verdict

- **NEW LOW** — the lowest price the source has ever tracked on that item (10 deals)
- **STRONG DEAL** — a deep cut, usually 40% off or more (18 deals)
- **SOLID DEAL** — a fair cut worth taking if you already wanted the item (12 deals)
- **ROUTINE SALE** — a small cut on a new item, listed so you can see it is small (2 deals)

## What it does

- **Search** any product or store (press `/` to jump to the search box)
- **Filter** by category, store, minimum discount, or new lows only
- **Sort** by best verdict, biggest % off, biggest $ saved, or lowest price
- **Compare at a glance**: every card shows the sale price, the struck-through usual price, the % off and the dollars saved, the evidence behind its verdict, when the price was checked and where it was read
- **Works on a phone**: single-column layout, filters stack, nothing hidden behind a menu
- **Hash routes**: `#/` all deals, `#/new-lows` the new lows, `#/cat/TVs` one category

## How the prices were checked

Every price was read on Black Friday, 27 November 2026, from the store's own Black Friday release or from a deals roundup that reports the store's price — the source is named on every card. “Usual” is the store's own list or was-price. Prices move fast in a sale week and stock runs out: check the store's page before you pay. DealSift takes no commission and shows no ads; store links go to the store's own search for the product.

Sources: Best Buy Black Friday release (17 Nov 2026) · 9to5Mac and 9to5Toys Black Friday Week (24–25 Nov 2026) · Product Bible Amazon deals, prices checked 19 Nov 2026 · Popular Science Amazon deals (24 Nov 2026) · Mashable Black Friday deals (26 Nov 2026) · Benzinga via TradingView (27 Nov 2026) · NewsUnc store-by-store guide (21 Nov 2026) · Pete Matheson Black Friday guide (26 Nov 2026) · The Tech Hacker, prices checked 9 Nov 2026.

## How it is built

Static files under `app/` only — no build step, no network requests, no libraries. The deals live in one place, `app/data.js`, so no two views disagree; `app/filters.js` holds the search/filter/sort logic, `app/views.js` renders the cards, `app/main.js` wires the controls and the hash routes. `main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.

Run it locally: `node serve.ts`, then open http://localhost:8080.
