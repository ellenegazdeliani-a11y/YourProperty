# YourProperty

Բիլინგվալ უძრავი ქონების პლატფორმა საქართველოსთვის — მოძებნე, დაათვალიერე და გამოაქვეყნე განცხადებები ქართულად და ინგლისურად.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The first screen is a UI prototype with sample listings. Authentication, real listing storage, image uploads, live currency rates, map, and moderation still need to be connected before launch.

## Supabase setup

1. Copy `.env.example` to `.env.local`.
2. Add the Supabase Project URL and publishable/anon key to the matching variables.
3. Never add a Supabase `service_role` or secret key to browser-visible code or commit credentials to GitHub.

Prices currently show an illustrative GEL/USD conversion. Connect a trusted exchange-rate source before using prices as live values.
