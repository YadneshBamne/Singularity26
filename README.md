# SwarnaPath

Golden-hour ambulance routing and hospital pre-alert, Mumbai. Prototype: beds, specialists, status and flood areas are **simulated**.

```
npm install
npm run dev      # http://localhost:3000
npm run check    # matching engine self-check
npm run build
```

| Route | View |
|---|---|
| `/` | Landing page |
| `/command` | Split-screen demo |
| `/crew`, `/er` | Single stakeholder |
| `/track/<sessionId>` | Family tracking |

## Demo mode and Supabase
Works with no keys (state is shared between tabs of one browser). For cross-device sync: run `supabase/schema.sql`, copy `.env.example` to `.env.local`, fill both values, restart.
The policies in `schema.sql` are open to anyone with the publishable key. Demo only.

## Add a city
Copy `config/cities/mumbai.ts`, edit the data, list it in `config/cities/index.ts`, and make it selectable there.

Design and motion: 8B veterinary template (MIT, see `LICENSE`). Photo credits: `CREDITS.md`.
