# SizeFit
```
npm install
npm run dev      # http://localhost:3000
```
Works immediately with no setup (profile saved in localStorage; "Load demo profile" gives a ready-made Indian male user).
For accounts + cloud sync: create a Supabase project, run `supabase/schema.sql`, copy `.env.example` to `.env.local`, fill both values, restart.
Size charts live in `lib/sizeData.js` (dummy data, edit freely). Core logic: `getRecommendedSize()`.
