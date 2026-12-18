# EventNest

An event and vendor listing homepage, built as a pre-interview task for HarEvent. Visitors can browse vendors (photographers, caterers, decorators, venues, DJs, makeup artists), search by name, filter by city and category, and start a WhatsApp chat.

**Live demo:** https://eventnest-beige.vercel.app (API hosted on Render's free tier, so the first load can take up to a minute while it wakes up)

## Tech stack

- **Client:** React 19, Vite, React Router, plain component-based CSS (design tokens, cascade layers, BEM class names). No UI libraries.
- **Server:** Node.js, Express 5 (ESM), data in a JSON file.
- **Tests:** Node's built-in test runner (`node --test`). Lint: Oxlint.
- **Deployment:** Deployed on Vercel (client) and Render (API).

## Folder structure

```
client/
  public/images/        category illustrations (SVG)
  src/
    components/         Header, Banner, VendorCard, VendorGrid, TopVendors, WhatsAppButton (each with its own CSS)
    pages/              Home, Login, NotFound
    hooks/              useVendors, useDebounce, useActiveSection
    utils/              filters.js (+ filters.test.js)
    styles/             tokens, reset, base, utilities, index (cascade layers)
    config.js           API base URL and WhatsApp settings read from .env
  vercel.json           SPA fallback for Vercel
  .env.example
server/
  app.js                Express app (exported for tests)
  server.js             starts the server (loads server/.env if present)
  corsOptions.js        CORS allowed-origin rules
  .env.example
  routes/ controllers/ models/   simple MVC split
  data/vendors.json     12 sample vendors
  tests/                API and CORS tests
```

## Setup

Requires Node.js 20.19+ or 22.12+ (a Vite requirement). Run the two apps in two terminals.

```bash
git clone https://github.com/UmaArasi-K/eventnest.git
cd eventnest
```

**Terminal 1: API on http://localhost:5000** (from the repo root)

```bash
cd server
npm install
npm run dev          # or: npm start
```

No `.env` is needed for local development. The optional `server/.env` is described under Environment variables.

**Terminal 2: client on http://localhost:5173** (from the repo root)

```bash
cd client
npm install
cp .env.example .env # then set VITE_WHATSAPP_NUMBER; leave VITE_API_URL empty
npm run dev
```

On Windows: `copy .env.example .env`

Open http://localhost:5173. In development `VITE_API_URL` is empty, so the client calls the relative `/api` path and Vite proxies it to `http://localhost:5000` (see `client/vite.config.js`). If you change the API `PORT`, update the proxy target there as well.

Production build: `cd client && npm run build && npm run preview` (the preview server uses the same `/api` proxy, so keep the API running).

`.env` files are git-ignored; only the `.env.example` files are committed. Everything in `client/.env` is bundled into the built JavaScript, so treat it as public.

## Environment variables

**Client** (`client/.env`, read by Vite at build time, so rebuild after changing)

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | empty | API origin without a trailing slash, e.g. `https://your-api.onrender.com`. Empty means relative `/api` (dev proxy). |
| `VITE_WHATSAPP_NUMBER` | none | WhatsApp number, country code plus digits. The chat button is hidden when it is not set. |

**Server** (`server/.env` or real environment variables; real variables win over the file)

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Port the API listens on. |
| `CLIENT_ORIGIN` | empty | Allowed browser origins, comma-separated, no trailing slashes (spaces and trailing slashes are tolerated). If empty, all origins are allowed unless `NODE_ENV=production`, in which case none are. |
| `NODE_ENV` | none | Set to `production` when deployed. |
| `MONGODB_URI` | none | Placeholder only. Not used yet. |

## Deployment notes

This project is deployed as two separate services: the **client on Vercel** and the **API on Render**.

**Render: API (web service for `server/`)**

- Root directory `server`, build command `npm install`, start command `npm start`.
- Environment variables on Render:
  - `NODE_ENV=production`
  - `CLIENT_ORIGIN=https://eventnest-beige.vercel.app` (the Vercel URL, no trailing slash)
  - `PORT` is provided by Render itself.
- On the free plan the service sleeps when idle, so the first request after a pause can take up to a minute.

**Vercel: client (project for `client/`)**

- Root directory `client`, framework Vite, build command `npm run build`, output directory `dist`.
- Environment variables on Vercel:
  - `VITE_API_URL=https://<your-service>.onrender.com` (the Render URL, no trailing slash)
  - `VITE_WHATSAPP_NUMBER=<number>`
- `client/vercel.json` only provides the single-page-app fallback, so refreshing `/login` works. It does not proxy `/api`; the client calls the API directly through `VITE_API_URL`.

**Deploy order**

1. Deploy the API on Render and note its URL.
2. Deploy the client on Vercel with `VITE_API_URL` set to that URL, and note the Vercel URL.
3. Set `CLIENT_ORIGIN` on Render to the Vercel URL (add a custom domain here too if you use one) and restart the service. Without it the API blocks the browser in production.
4. Open the Vercel URL and check that vendors load. `VITE_*` values are baked in at build time, so redeploy the client after changing them.

## API

`GET /api/vendors?search=&city=&category=`

All parameters are optional and can be combined.

| Param      | Behaviour                                         |
| ---------- | ------------------------------------------------- |
| `search`   | Case-insensitive match on part of the vendor name |
| `city`     | Case-insensitive exact match                      |
| `category` | Case-insensitive exact match                      |

Example:

```bash
curl "http://localhost:5000/api/vendors?city=kochi"
```

```json
{
  "total": 2,
  "vendors": [
    {
      "id": 6,
      "name": "Glow Bridal Makeup",
      "category": "Makeup",
      "city": "Kochi",
      "image": "/images/makeup.svg",
      "isTop": true
    },
    {
      "id": 7,
      "name": "Candid Moments",
      "category": "Photographer",
      "city": "Kochi",
      "image": "/images/photographer.svg",
      "isTop": false
    }
  ]
}
```

No match returns `{ "total": 0, "vendors": [] }` with status 200.

## How search and filtering work

- Filtering happens on the server (`server/models/vendorModel.js`). Values are trimmed and compared in lower case with plain string matching, so special characters such as `(` or `&` are never treated as patterns.
- The header search is debounced by 300 ms on the client before it calls the API. The City and Category selects apply immediately.
- When any search or filter is active, the Top vendors strip is hidden and the results heading shows the count, for example `2 results for "Spice" in Chennai`, with a Clear filters button.
- The City and Category options and the Top vendors strip come from one unfiltered request, so they stay stable while you filter.

## Tests

```bash
cd server && npm test   # API tests (search, city, category, combined, no match) and CORS tests
cd client && npm test   # helper tests for result headings and active filters
cd client && npm run lint
```

## AI assistance

This project was built with the help of Claude Code (Anthropic) for scaffolding, implementation, tests and review. Behaviour was checked by running the app, the tests, lint and the production build. I reviewed the code, and I can walk through the search flow, the API, and the CSS structure.

## Image credits

The vendor images are original gradient illustrations stored in `client/public/images/`. Each shows an emoji, which is drawn by the viewer's system emoji font. No third-party photos are used.

## Future improvements

- Real authentication and vendor profile pages
- Pagination or infinite scroll for larger vendor lists
- Real vendor photos and a database instead of a JSON file
- Per-vendor WhatsApp numbers
- Component and end-to-end tests

## License

Copyright (c) 2026 Uma Arasi K. All rights reserved. Submitted for evaluation by HarEvent LLP only.
