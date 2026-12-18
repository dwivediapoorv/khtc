# Krishna Hospital and Trauma Centre, website draft

Next.js (App Router) with Tailwind CSS.

```
npm install
npm run dev
```

- Shared content (phone, address, doctors, specialities) is in `lib/site.ts`.
- Online booking (Supabase) is set up with `BOOKING_SETUP.md`. Until the keys are added, the Appointments page shows the call-to-book text.
- `html_site/` keeps the original static HTML version. It is not part of the Next.js build.

Content comes from public third-party listings and is not yet confirmed by the hospital. See `TODO.md`.
