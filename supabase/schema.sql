-- Run this once in the Supabase SQL editor (Dashboard > SQL editor > New query).
create extension if not exists pgcrypto;

create table if not exists doctors (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  speciality text not null,
  active boolean not null default false,  -- online booking stays off until staff turn it on
  sort int not null default 0
);

-- Weekly OPD hours. weekday: 0 = Sunday ... 6 = Saturday. Times are India time.
create table if not exists schedules (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references doctors(id) on delete cascade,
  weekday int not null check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null,
  check (end_time > start_time)
);

create table if not exists time_off (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references doctors(id) on delete cascade,
  off_date date not null,
  note text,
  unique (doctor_id, off_date)
);

create table if not exists settings (
  id int primary key default 1 check (id = 1),
  slot_minutes int not null default 15 check (slot_minutes between 5 and 120),
  days_ahead int not null default 14 check (days_ahead between 1 and 90)
);
insert into settings (id) values (1) on conflict do nothing;

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique,
  doctor_id uuid not null references doctors(id),
  slot_start timestamptz not null,
  patient_name text not null,
  phone text not null,
  email text,
  reason text,
  status text not null default 'booked' check (status in ('booked', 'completed', 'cancelled', 'no_show')),
  created_at timestamptz not null default now()
);

-- One live booking per doctor per slot. This is what stops two patients taking the same slot.
create unique index if not exists appointments_one_per_slot
  on appointments (doctor_id, slot_start) where status <> 'cancelled';
create index if not exists appointments_slot_start on appointments (slot_start);
create index if not exists appointments_phone on appointments (phone);

-- The website reads and writes only through its server (service key). With row level
-- security on and no policies, the public key can read nothing.
alter table doctors enable row level security;
alter table schedules enable row level security;
alter table time_off enable row level security;
alter table settings enable row level security;
alter table appointments enable row level security;

insert into doctors (name, speciality, sort) values
  ('Dr. K K Mittal', 'Orthopaedics', 1),
  ('Dr. Nitin Kaushik', 'Orthopaedics', 2),
  ('Dr. Manish Mittal', 'Cardiology', 3),
  ('Dr. Himanshu Aggarwal', 'Rheumatology', 4)
on conflict (name) do nothing;
