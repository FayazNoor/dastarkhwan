-- DastarKhwan: guests, hidden plate answers, rounds, stains, roti
create table public.guests (
  id uuid primary key default auth.uid() references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 24),
  city text check (char_length(city) <= 40),
  country text check (char_length(country) <= 40),
  character smallint not null default 0 check (character between 0 and 11),
  dish text check (char_length(dish) <= 40),
  dish_category text check (char_length(dish_category) <= 20),
  dish_emoji text,
  col int not null,
  side smallint not null check (side in (0, 1)),
  points int not null default 0,
  created_at timestamptz not null default now(),
  unique (col, side)
);

-- the answer hidden on each guest's plate: only the owner can read it
create table public.answers (
  guest_id uuid primary key references public.guests on delete cascade,
  answer text not null check (answer in ('offer', 'grab')),
  updated_at timestamptz not null default now()
);

-- a = the guest whose plate answer was used, b = the guest who answered fresh
create table public.rounds (
  id bigint generated always as identity primary key,
  a uuid not null references public.guests on delete cascade,
  b uuid not null references public.guests on delete cascade,
  a_answer text not null,
  b_answer text not null,
  a_points int not null,
  b_points int not null,
  outcome text not null check (outcome in ('split', 'a_grab', 'b_grab', 'fall')),
  elder text,
  elder_line text,
  created_at timestamptz not null default now(),
  pair_lo uuid generated always as (least(a, b)) stored,
  pair_hi uuid generated always as (greatest(a, b)) stored,
  unique (pair_lo, pair_hi),
  check (a <> b)
);

-- grease stains: public, anonymous, random spot along the cloth
create table public.stains (
  id bigint generated always as identity primary key,
  x real not null,
  y real not null,
  created_at timestamptz not null default now()
);

create table public.roti (
  id bigint generated always as identity primary key,
  guest_id uuid not null references public.guests on delete cascade,
  score real not null check (score between 0 and 100),
  created_at timestamptz not null default now()
);

alter table public.guests enable row level security;
alter table public.answers enable row level security;
alter table public.rounds enable row level security;
alter table public.stains enable row level security;
alter table public.roti enable row level security;

create policy "guests are public" on public.guests for select using (true);
create policy "guest edits own row" on public.guests for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "own answer only" on public.answers for select to authenticated
  using (guest_id = (select auth.uid()));
create policy "own rounds only" on public.rounds for select to authenticated
  using ((select auth.uid()) in (a, b));
create policy "stains are public" on public.stains for select using (true);
create policy "roti is public" on public.roti for select using (true);

revoke all on public.guests, public.answers, public.rounds, public.stains, public.roti from anon, authenticated;
grant select on public.guests, public.stains, public.roti to anon, authenticated;
grant select on public.answers, public.rounds to authenticated;
grant update (name, city, country, character, dish, dish_category) on public.guests to authenticated;

-- seat a guest: take the oldest seat with an empty seat opposite, else open a new place
create or replace function public.sit(p_name text, p_city text, p_country text)
returns public.guests language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  g public.guests;
  v_col int; v_side smallint; v_char smallint; taken smallint[];
begin
  if me is null then raise exception 'not signed in'; end if;
  select * into g from guests where id = me;
  if found then return g; end if;
  perform pg_advisory_xact_lock(42);
  select x.col, (1 - x.side)::smallint into v_col, v_side from guests x
    where not exists (select 1 from guests y where y.col = x.col and y.side <> x.side)
    order by x.col limit 1;
  if v_col is null then
    select coalesce(max(col) + 1, 0), 0 into v_col, v_side from guests;
  end if;
  select coalesce(array_agg(character), '{}') into taken from guests
    where col between v_col - 1 and v_col + 1;
  select c into v_char from generate_series(0, 11) c
    where c <> all(taken) order by random() limit 1;
  insert into guests (id, name, city, country, character, col, side)
    values (me, trim(p_name), left(p_city, 40), left(p_country, 40), coalesce(v_char, 0), v_col, v_side)
    returning * into g;
  return g;
end $$;
revoke execute on function public.sit(text, text, text) from public, anon;
grant execute on function public.sit(text, text, text) to authenticated;

-- resolve one round; only the server (service role, via the play Edge Function) calls this
create or replace function public.play_round(p_me uuid, p_opp uuid, p_answer text)
returns public.rounds language plpgsql security definer set search_path = public as $$
declare
  opp_answer text; r public.rounds; ap int; bp int; oc text;
begin
  if p_me = p_opp then raise exception 'cannot play yourself'; end if;
  if p_answer not in ('offer', 'grab') then raise exception 'bad answer'; end if;
  perform pg_advisory_xact_lock(43);
  if exists (select 1 from rounds where pair_lo = least(p_me, p_opp) and pair_hi = greatest(p_me, p_opp)) then
    raise exception 'already met';
  end if;
  select answer into opp_answer from answers where guest_id = p_opp;
  if opp_answer is null then raise exception 'no answer on that plate yet'; end if;
  if opp_answer = 'offer' and p_answer = 'offer' then ap := 10; bp := 10; oc := 'split';
  elsif opp_answer = 'grab' and p_answer = 'offer' then ap := 20; bp := 5; oc := 'a_grab';
  elsif opp_answer = 'offer' and p_answer = 'grab' then ap := 5; bp := 20; oc := 'b_grab';
  else ap := -5; bp := -5; oc := 'fall';
  end if;
  insert into rounds (a, b, a_answer, b_answer, a_points, b_points, outcome)
    values (p_opp, p_me, opp_answer, p_answer, ap, bp, oc) returning * into r;
  update guests set points = points + ap where id = p_opp;
  update guests set points = points + bp where id = p_me;
  if oc = 'fall' then
    insert into stains (x, y) values (random(), 0.3 + random() * 0.4);
  end if;
  return r;
end $$;
revoke execute on function public.play_round(uuid, uuid, text) from public, anon, authenticated;

-- public numbers: Peshawar's offer share, offers to foreign guests, best hosts
create or replace function public.stats()
returns json language sql security definer set search_path = public stable as $$
  with d as (
    select r.a as who, r.a_answer as ans, r.b as toward from rounds r
    union all
    select r.b, r.b_answer, r.a from rounds r
  )
  select json_build_object(
    'decisions', (select count(*) from d),
    'offers', (select count(*) from d where ans = 'offer'),
    'foreign_decisions', (select count(*) from d join guests g on g.id = d.toward where coalesce(g.country, 'Pakistan') <> 'Pakistan'),
    'foreign_offers', (select count(*) from d join guests g on g.id = d.toward where coalesce(g.country, 'Pakistan') <> 'Pakistan' and d.ans = 'offer'),
    'hosts', (select coalesce(json_agg(h order by h.rate desc, h.rounds desc), '[]') from (
      select g.name, g.city, g.character, count(*) as rounds,
             round(100.0 * count(*) filter (where d.ans = 'offer') / count(*)) as rate
      from d join guests g on g.id = d.who group by g.id having count(*) >= 5 limit 20) h)
  );
$$;
grant execute on function public.stats() to anon, authenticated;

alter publication supabase_realtime add table public.guests, public.rounds, public.stains, public.roti;
