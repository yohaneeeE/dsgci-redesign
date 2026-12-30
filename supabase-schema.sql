-- DSGCI Free Supabase Schema
-- Paste this into Supabase Dashboard -> SQL Editor -> Run

-- 1. Projects (public can read; only logged-in admin can add/edit/delete)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text default 'Project',
  details text not null,
  image_url text,
  created_at timestamptz default now()
);

alter table public.projects enable row level security;

create policy "Public read projects"
  on public.projects for select
  using (true);

create policy "Admin manage projects"
  on public.projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 2. Testimonials / Reviews (public can read; only logged-in admin can manage)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text default 'Client',
  rating int not null default 5 check (rating between 1 and 5),
  quote text not null,
  created_at timestamptz default now()
);

alter table public.testimonials enable row level security;

create policy "Public read testimonials"
  on public.testimonials for select
  using (true);

create policy "Admin manage testimonials"
  on public.testimonials for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 3. Contact Form Messages (public can submit; only logged-in admin can read)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);

alter table public.contact_messages enable row level security;

create policy "Public submit message"
  on public.contact_messages for insert
  with check (true);

create policy "Admin read messages"
  on public.contact_messages for select
  using (auth.role() = 'authenticated');

-- 4. Site Visits Counter (public can increment via function; admin & public can read count)
create table if not exists public.site_visits (
  id int primary key check (id = 1),
  total_visits bigint not null default 0,
  updated_at timestamptz default now()
);

insert into public.site_visits (id, total_visits)
values (1, 0)
on conflict (id) do nothing;

alter table public.site_visits enable row level security;

create policy "Public read visits"
  on public.site_visits for select
  using (true);

create or replace function public.increment_site_visits()
returns bigint
language plpgsql
security definer
as $$
declare
  new_total bigint;
begin
  update public.site_visits
  set total_visits = total_visits + 1,
      updated_at = now()
  where id = 1
  returning total_visits into new_total;
  return new_total;
end;
$$;
