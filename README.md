# SwarnaPath

Finds the right hospital and the fastest road for an ambulance in Mumbai, and tells the hospital before it arrives. Prototype: beds, specialists, status and flood areas are **simulated**.

```
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_MAPBOX_TOKEN
npm run dev      # http://localhost:3000
npm run check    # matching engine self-check
npm run build
```

| Route | View |
|---|---|
| `/` | Landing page |
| `/command` | Ambulance: 3D map, live traffic, choose a hospital |
| `/er` | Hospital desk |
| `/track/<sessionId>` | Family tracking |

## Maps and routes
Mapbox GL (3D buildings, live traffic) and the Mapbox Directions API (`driving-traffic`). In heavy rain, routes are asked to avoid the simulated flood areas; if no dry road is found the screen says so. The token is visible in the browser, so restrict it to your site URLs in the Mapbox account.

## Demo mode and Supabase
Only the Mapbox token is needed (state is shared between tabs of one browser). For cross-device sync: run `supabase/schema.sql`, fill the two Supabase values in `.env.local`, restart.
The policies in `schema.sql` are open to anyone with the publishable key. Demo only.

## Add a city
Copy `config/cities/mumbai.ts`, edit the data, list it in `config/cities/index.ts`, and make it selectable there.

Design and motion: 8B veterinary template (MIT, see `LICENSE`). Photo credits: `CREDITS.md`.
