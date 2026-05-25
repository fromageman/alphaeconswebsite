create table public.signups (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  role         text not null check (role in ('Student','Sibling','Parent')),
  full_name    text not null,
  email        text not null,
  phone        text not null,
  channel      text not null check (channel in ('Telegram','WhatsApp')),
  year         text not null check (year in ('JC1','JC2','JC3','Sec 4','Others')),
  school       text not null,
  subject      text not null check (subject in ('H1 Economics','H2 Economics')),
  source       text not null,
  user_agent   text,
  ip_hash      text
);

alter table public.signups enable row level security;

create index signups_ip_hash_created_at_idx
  on public.signups (ip_hash, created_at desc);
