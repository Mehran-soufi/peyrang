create table if not exists public.editorial_articles (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references public.books(id) on delete cascade,
  slug text not null,
  title text not null,
  excerpt text,
  cover_image text,
  content_markdown text not null default '',
  reading_time_minutes integer not null default 1 check (reading_time_minutes > 0),
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_by uuid references auth.users(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (book_id, slug)
);

create index if not exists editorial_articles_book_status_idx
  on public.editorial_articles (book_id, status, published_at desc);

alter table public.editorial_articles enable row level security;

drop policy if exists "Public can read published editorial articles" on public.editorial_articles;
create policy "Public can read published editorial articles"
  on public.editorial_articles for select
  using (status = 'published');

drop policy if exists "Admins can manage editorial articles" on public.editorial_articles;
create policy "Admins can manage editorial articles"
  on public.editorial_articles for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = (select auth.uid())
        and profiles.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where profiles.id = (select auth.uid())
        and profiles.role = 'admin'
    )
  );

create or replace function public.set_editorial_article_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  if new.status = 'published' and old.status is distinct from 'published' then
    new.published_at = now();
  end if;
  return new;
end;
$$;

drop trigger if exists editorial_articles_updated_at on public.editorial_articles;
create trigger editorial_articles_updated_at
before update on public.editorial_articles
for each row execute function public.set_editorial_article_updated_at();
