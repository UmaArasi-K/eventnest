# EventNest

An event and vendor listing homepage, built as a pre-interview task for HarEvent. Visitors can browse vendors (photographers, caterers, decorators, venues, DJs, makeup artists), search by name, filter by city and category, and start a WhatsApp chat.

**Live demo:** Not deployed.

## Tech stack

- **Client:** React 19, Vite, React Router, plain component-based CSS (design tokens, cascade layers, BEM class names). No UI libraries.
- **Server:** Node.js, Express 5 (ESM), data in a JSON file.
- **Tests:** Node's built-in test runner (`node --test`). Lint: Oxlint.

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
    config.js           WhatsApp settings read from .env
server/
  app.js                Express app (exported for tests)
  server.js             starts the server
  routes/ controllers/ models/   simple MVC split
  data/vendors.json     12 sample vendors
  tests/vendors.test.js API tests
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

**Terminal 2: client on http://localhost:5173** (from the repo root)

```bash
cd client
npm install
cp .env.example .env # then set VITE_WHATSAPP_NUMBER (country code + number, digits only)
npm run dev
```

On Windows: `copy .env.example .env`

Open http://localhost:5173. In development, Vite proxies `/api` to `http://localhost:5000` (see `client/vite.config.js`), so no CORS setup is needed. The API port can be changed with the `PORT` environment variable; if you change it, update the proxy target in `client/vite.config.js` as well.

Production build: `cd client && npm run build && npm run preview` (the preview server uses the same `/api` proxy, so keep the API running).

`.env` is git-ignored. The WhatsApp number ends up in the built JavaScript, so treat it as public.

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
cd server && npm test   # API tests: no params, search, city, category, combined, no match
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
- Configurable API URL for deployment

## License

Copyright (c) 2026 Uma Arasi K. All rights reserved. Submitted for evaluation by HarEvent LLP only.
