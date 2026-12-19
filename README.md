# Dairy Lite

Offline-first milk collection and ledger web app. No build step, no dependencies. Data is stored on the device (IndexedDB).

## Run
ES modules need a web server (opening index.html directly will not work):

    cd dairy-lite
    python3 -m http.server 8000      # then open http://localhost:8000

To use it on phones, upload the folder to any static host (Netlify, GitHub Pages, Cloudflare Pages). Open the link, then "Add to Home screen". It works offline after the first load.

## Files
- index.html, css/styles.css – shell and styles
- js/app.js – router and navigation
- js/db.js – IndexedDB storage, backup export/import
- js/rate.js – rate engine (typed rate > customer rate > formula), money in integer paise
- js/ledger.js – balances and bill statements
- js/views/ – entry, customers, payments, bills, settings screens
- sw.js, manifest.webmanifest, icon.svg – offline and install support

## Rate formulas
- Fixed: rate per litre.
- Fat point: fat% x rate per point.
- Fat/SNF 52/48 or 60/40: you enter a price per kg of milk solids for a standard milk. The split divides that price between fat and SNF. Check the numbers against your own rate chart in Settings before going live.

## Balances
Balance = opening + milk amounts - payments. For sellers a positive balance means you owe them; for buyers it means they owe you.

## Not in this version
Hindi UI, Excel rate-chart upload, CLR, goods/stock, reports, Bluetooth printing, editing a saved entry (delete and re-enter).
