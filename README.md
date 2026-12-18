# EventNest

Event and vendor listing homepage (pre-interview task for HarEvent).

- `client/` React 19 + Vite, plain component-based CSS (see `PLAN.md` for the styling rules)
- `server/` Express 5 (ESM): routes, controllers, models; data in `server/data/vendors.json`

## Run

Two terminals:

```bash
cd server && npm install && npm run dev    # http://localhost:5000
cd client && npm install && npm run dev    # http://localhost:5173 (proxies /api to :5000)
```

Open http://localhost:5173. Lint: `cd client && npm run lint`.

## API

`GET /api/vendors?search=&city=&category=` returns `{ total, vendors }`.
All params are optional and case-insensitive: `search` matches part of the name, `city` and `category` match exactly.

```bash
curl "http://localhost:5000/api/vendors?city=chennai&category=venue"
```

## Notes

- WhatsApp number: copy `client/.env.example` to `client/.env` and set `VITE_WHATSAPP_NUMBER`. `.env` is git-ignored.
- `/login` has no real authentication.
