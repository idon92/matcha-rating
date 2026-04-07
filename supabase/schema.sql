-- Shops table
create table if not exists public.shops (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  neighborhood text not null,
  address text not null,
  city text not null default 'Los Angeles',
  lat double precision not null,
  lng double precision not null,
  type text not null check (type in ('matcha', 'coffee', 'both')),
  hours text not null,
  note text
);

-- Ratings table
create table if not exists public.ratings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  shop_id uuid not null references public.shops(id) on delete cascade,
  score integer not null check (score >= 1 and score <= 5),
  review text,
  created_at timestamptz default now()
);

-- One rating per user per shop (enables upsert)
create unique index if not exists idx_ratings_user_shop on public.ratings(user_id, shop_id);

-- Index for faster rating lookups
create index if not exists idx_ratings_shop_id on public.ratings(shop_id);

-- Enable RLS
alter table public.shops enable row level security;
alter table public.ratings enable row level security;

-- Shops are readable by everyone (authenticated)
create policy "Shops are viewable by authenticated users"
  on public.shops for select
  to authenticated
  using (true);

-- Ratings are readable by everyone (authenticated)
create policy "Ratings are viewable by authenticated users"
  on public.ratings for select
  to authenticated
  using (true);

-- Users can insert their own ratings
create policy "Users can insert their own ratings"
  on public.ratings for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Users can update their own ratings
create policy "Users can update their own ratings"
  on public.ratings for update
  to authenticated
  using (auth.uid() = user_id);

-- Users can delete their own ratings
create policy "Users can delete their own ratings"
  on public.ratings for delete
  to authenticated
  using (auth.uid() = user_id);
