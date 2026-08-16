# Restock — Micro-Retail Inventory & Demand Predictor

A multi-page demo website for a small-shop inventory & auto-ordering tool.

## Folder structure

```
restock-site/
├── index.html          Home / landing page
├── dashboard.html       KPIs, sales vs. predicted demand, live order feed
├── inventory.html       Stock table — search, filter, sort, restock
├── orders.html          Critical vs. batched auto-ordering + order history
├── suppliers.html       Supplier directory
├── analytics.html       Charts: daily sales, top revenue items, category mix
├── settings.html        Store profile + notification preferences
├── css/
│   └── style.css        All styling (colors, layout, animation, responsive rules)
├── js/
│   ├── data.js           Product / supplier / order data — EDIT THIS to change what shows
│   └── app.js            Nav, charts, tables, and the sale-simulation logic
└── README.md
```

## How to open it

1. Open the `restock-site` folder in VS Code (`File → Open Folder…`).
2. Install the **Live Server** extension (if you don't have it), right-click
   `index.html`, and choose **"Open with Live Server"**.
   - You can also just double-click `index.html` to open it straight in a
     browser — everything runs client-side, no build step or server needed.
3. Click through the sidebar (desktop) or the bottom tab bar / hamburger menu
   (mobile width) to move between pages — they're real, separate HTML files.

## Editing data

Open `js/data.js` — the `PRODUCTS`, `SUPPLIERS`, and `ORDER_LOG` arrays drive
every table, chart, and KPI across all seven pages. Change a product's
`stock`, `threshold`, or `critical` flag and reload the Inventory or
Dashboard page to see it reflected.

## Notes

- Charts are drawn with [Chart.js](https://www.chartjs.org/) (loaded from a CDN).
- The "Simulate a sale" button on the Dashboard decrements a random item's
  stock and — if it crosses its reorder threshold — logs a new auto-order,
  demonstrating the critical vs. batched ordering logic live.
- No backend or build tooling is required; it's plain HTML/CSS/JS.
