# Kalicharan Bamboohut Creations

A responsive website for Kalicharan Bamboohut Creations, featuring bamboo houses, bamboo chicks, mud houses, and aluminium and modular kitchens.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

Install the project dependencies:

```powershell
npm install
```

Start the server:

```powershell
npm start
```

Open [http://localhost:4173](http://localhost:4173) in your browser. Stop the server with **Ctrl+C** in the terminal.

For development with automatic restarts when files change:

```powershell
npm run dev
```

If port `4173` is already in use, stop the other process using it or choose a different port:

```powershell
$env:PORT=4174
npm start
```

Then open [http://localhost:4174](http://localhost:4174).

## Pages

- `/` — Main page, services, work gallery, enquiry form, FAQs, and contact details.
- `/services/bamboo-houses` — Bamboo houses and huts.
- `/services/bamboo-chicks` — Bamboo chick blinds and screens.
- `/services/mud-houses` — Earthen houses and cottages.
- `/services/modular-kitchens` — Aluminium and modular designer kitchens.

## Project files

- `index.html` — HTML entry point and font loading.
- `app.js` — Page content, routes, gallery and enquiry interactions.
- `styles.css` — Responsive styling and typography.
- `server.js` — Small Node.js static-file server with service-route fallback.
- `assets/` — Local project and gallery photographs.

The site uses locally stored photographs. Google Fonts and the embedded Google Maps frame require an internet connection.
