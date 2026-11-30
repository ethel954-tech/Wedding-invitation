-- Wedding Invitation MVP — initial data foundation
-- Household RSVP is submitted by one designated representative.
-- Each attending guest receives an individual ticket.
-- No public RLS policies are created in this migration; expose data only
-- through reviewed server-side handlers after the access model is implemented.

create extension if not exists pgcrypto;

create type public.guest_attendance as enum ('pending', 'attending', 'not_attending');
create type public.ticket_state as enum ('active', 'revoked');

create table public.wedding_events (
  id uuid primary key default gen_random_uuid(),
  couple_display_name text not null,
  event_date date,
  venue_name text,
  venue_address text,
  rsvp_deadline timestamptz,
  default_language text not null default 'en' check (default_language in ('en', 'fr')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.households (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.wedding_events(id) on delete cascade,
  household_name text not null,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'fr')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, event_id)
);

create table public.guests (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.wedding_events(id) on delete cascade,
  household_id uuid not null,
  first_name text not null,
  last_name text not null,
  email text,
  phone text,
  is_household_representative boolean not null default false,
  attendance public.guest_attendance not null default 'pending',
  dietary_notes text,
  table_label text,
  seat_label text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (household_id, event_id) references public.households(id, event_id) on delete cascade,
  unique (id, household_id)
);

create unique index guests_one_representative_per_household
  on public.guests(household_id)
  where is_household_representative = true;

create table public.invitation_access (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null unique references public.households(id) on delete cascade,
  access_code_hash text not null unique,
  expires_at timestamptz,
  last_used_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.household_rsvps (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null unique references public.households(id) on delete cascade,
  submitted_by_guest_id uuid not null,
  submitted_at timestamptz not null default now(),
  representative_note text,
  foreign key (submitted_by_guest_id, household_id)
    references public.guests(id, household_id),
  unique (id, household_id)
);

create table public.guest_rsvp_responses (
  id uuid primary key default gen_random_uuid(),
  household_rsvp_id uuid not null,
  household_id uuid not null,
  guest_id uuid not null unique,
  attendance public.guest_attendance not null check (attendance <> 'pending'),
  responded_at timestamptz not null default now(),
  foreign key (household_rsvp_id, household_id)
    references public.household_rsvps(id, household_id) on delete cascade,
  foreign key (guest_id, household_id)
    references public.guests(id, household_id) on delete cascade
);

create table public.guest_tickets (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid not null unique references public.guests(id) on delete cascade,
  token_hash text not null unique,
  state public.ticket_state not null default 'active',
  issued_at timestamptz not null default now(),
  revoked_at timestamptz
);

create table public.guest_checkins (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null unique references public.guest_tickets(id),
  checked_in_at timestamptz not null default now(),
  checked_in_by text,
  scanner_note text
);

create index guests_event_household_idx on public.guests(event_id, household_id);
create index guests_event_attendance_idx on public.guests(event_id, attendance);
create index guests_table_seat_idx on public.guests(event_id, table_label, seat_label);

-- RLS is enabled immediately. Policies and server-only operations will be
-- introduced alongside authenticated admin and invitation verification flows.
alter table public.wedding_events enable row level security;
alter table public.households enable row level security;
alter table public.guests enable row level security;
alter table public.invitation_access enable row level security;
alter table public.household_rsvps enable row level security;
alter table public.guest_rsvp_responses enable row level security;
alter table public.guest_tickets enable row level security;
alter table public.guest_checkins enable row level security;
