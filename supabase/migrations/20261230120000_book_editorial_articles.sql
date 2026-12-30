create table if not exists public.book_editorial_articles (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references public.books(id) on delete cascade,
  slug text not null unique,
  title text not null,
  excerpt text,
  cover_image_url text,
  content text not null default '',
  reading_time_minutes integer not null default 1 check (reading_time_minutes > 0),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint book_editorial_articles_slug_format check (slug ~ '^[a-z0-9]+([-][a-z0-9]+)*$'),
  constraint book_editorial_articles_title_length check (char_length(title) between 3 and 240)
);

create index if not exists book_editorial_articles_book_status_idx
  on public.book_editorial_articles (book_id, status, published_at desc);

create or replace function public.is_peyrang_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function public.is_peyrang_admin() from public;
grant execute on function public.is_peyrang_admin() to authenticated;

alter table public.book_editorial_articles enable row level security;

drop policy if exists "Published editorial articles are readable" on public.book_editorial_articles;
create policy "Published editorial articles are readable"
  on public.book_editorial_articles for select
  using (status = 'published' or public.is_peyrang_admin());

drop policy if exists "Admins manage editorial articles" on public.book_editorial_articles;
create policy "Admins manage editorial articles"
  on public.book_editorial_articles for all
  to authenticated
  using (public.is_peyrang_admin())
  with check (public.is_peyrang_admin());

create or replace function public.set_book_editorial_article_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  if new.status = 'published' and new.published_at is null then
    new.published_at = now();
  end if;
  return new;
end;
$$;

drop trigger if exists set_book_editorial_article_updated_at on public.book_editorial_articles;
create trigger set_book_editorial_article_updated_at
before update on public.book_editorial_articles
for each row execute function public.set_book_editorial_article_updated_at();
