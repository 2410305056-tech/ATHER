-- AETHER OS schema (Supabase Postgres)
create table if not exists aether_users (
  uid           text primary key,
  email         text unique not null,
  display_name  text not null default 'Athlete',
  password_hash text,
  provider      text not null default 'password',
  created_at    timestamptz not null default now(),
  last_login_at timestamptz
);

create table if not exists aether_vaults (
  uid        text primary key references aether_users(uid) on delete cascade,
  vault      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists aether_ai_logs (
  id         bigint generated always as identity primary key,
  uid        text references aether_users(uid) on delete set null,
  question   text,
  reply      text,
  source     text not null default 'gemini',
  created_at timestamptz not null default now()
);

create index if not exists aether_ai_logs_uid_idx on aether_ai_logs (uid, created_at desc);

create or replace function touch_vault() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists aether_vaults_touch on aether_vaults;
create trigger aether_vaults_touch before update on aether_vaults
  for each row execute function touch_vault();
