create extension if not exists pgcrypto;

create table if not exists public.cms_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  body text not null,
  category text not null check (category in ('Insight', 'Berita', 'Panduan')),
  cover_image text,
  author text not null default 'Tim INEXPORT',
  reviewer text,
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists cms_articles_publication_idx on public.cms_articles (status, published_at desc);

create or replace function public.set_cms_articles_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists cms_articles_updated_at on public.cms_articles;
create trigger cms_articles_updated_at before update on public.cms_articles for each row execute function public.set_cms_articles_updated_at();

alter table public.cms_articles enable row level security;

-- Tidak ada policy publik. Website melakukan operasi CMS di server menggunakan service role.
