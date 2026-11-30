# Marlyse & Alfred — Wedding Invitation

A bilingual (English/French) wedding invitation website starter built with Next.js App Router, React and TypeScript.

## Current implementation

- Responsive charcoal, cream and champagne visual direction
- English/French language switch
- Wedding details placeholders (date and venue intentionally not invented)
- Private invitation-code entry UI
- RSVP call-to-action and demo-state feedback

## Supabase setup

1. In the Supabase Dashboard, open **Project Settings → API** and copy the Project URL and publishable key.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`.
4. In the Supabase Dashboard, open **SQL Editor**, create a new query, and run the migration at `supabase/migrations/202611300001_initial_wedding_schema.sql`.
5. For server-side invitation lookup, add the project **secret key** as `SUPABASE_SECRET_KEY` in your local `.env.local` and in your deployment provider's server environment settings. Never prefix it with `NEXT_PUBLIC_` or commit it.

Never put a database password, service-role key, or secret API key in browser code or commit it to GitHub. The initial migration enables RLS without public policies; the application must not read or write guest data directly from the browser until the authenticated server-side access policies and handlers are implemented.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Confirmed RSVP rule

A household invitation is managed by one designated household representative. That representative submits attendance for the household members. Every attendee marked as attending receives a separate individual QR ticket.

## Important MVP status

This first commit is the **visual foundation only**. The invitation-code form currently displays a demo message; it does not authenticate guests, save RSVPs, generate QR tickets or check guests in.

Next implementation milestones:
1. Supabase project and database schema
2. Guest and household invitation model
3. Secure invitation-code lookup and RSVP persistence
4. Individual QR ticket issuance
5. Organizer dashboard, CSV import and seating assignments
6. Door scanner with atomic check-in

Do not enter real guest information until the backend, access controls and privacy rules are implemented.

## Project decisions already established

- Mixed invitation model: individuals and households
- French and English interface
- Initial target: approximately 300 invitees
- Guest-facing experience should work well when shared through WhatsApp

Wedding date, venue, final schedule, RSVP deadline and final guest data remain to be supplied.

## Invitation lookup API (initial)

- `POST /api/invitations/lookup` accepts a high-entropy invitation code (32–256 URL-safe characters).
- The API hashes the code with SHA-256 and looks up only the stored hash.
- The raw invitation code is not stored in the database.
- The endpoint returns household guest names, attendance and event details only after a valid code is found.
- Public production launch still requires rate limiting, secure invitation-code issuance, RSVP submission, and end-to-end testing.
