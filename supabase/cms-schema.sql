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

create table if not exists public.cms_popup_campaigns (
  id uuid primary key default gen_random_uuid(), internal_name text not null, headline text not null, description text not null,
  image_url text not null, image_alt text not null, primary_cta_label text not null, primary_cta_url text not null,
  secondary_cta_label text, secondary_cta_url text, status text not null default 'draft' check (status in ('draft','scheduled','active','paused','expired')),
  start_at timestamptz, end_at timestamptz, timezone text not null default 'Asia/Jakarta',
  trigger_type text not null default 'delay' check (trigger_type in ('delay','scroll')), delay_seconds integer not null default 6,
  scroll_percentage integer not null default 35, frequency_type text not null default 'hours' check (frequency_type in ('session','hours','once')),
  frequency_value integer not null default 24, included_paths text[] not null default '{}', excluded_paths text[] not null default '{/studio}',
  device_scope text not null default 'all' check (device_scope in ('all','desktop','mobile')), language_scope text not null default 'all' check (language_scope in ('all','id','en')),
  priority integer not null default 0, is_dismissible boolean not null default true check (is_dismissible = true), dismiss_duration_hours integer not null default 24,
  open_in_new_tab boolean not null default false, theme text not null default 'auto' check (theme in ('auto','light','dark')), poster_clickable boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), check (end_at is null or start_at is null or end_at > start_at)
);
create index if not exists cms_popup_campaigns_active_idx on public.cms_popup_campaigns (status, priority desc, start_at, end_at);
drop trigger if exists cms_popup_campaigns_updated_at on public.cms_popup_campaigns;
create trigger cms_popup_campaigns_updated_at before update on public.cms_popup_campaigns for each row execute function public.set_cms_articles_updated_at();
alter table public.cms_popup_campaigns enable row level security;

create table if not exists public.cms_popup_events (
  id bigint generated always as identity primary key, campaign_id uuid not null references public.cms_popup_campaigns(id) on delete cascade,
  event_type text not null check (event_type in ('impression','cta_click','dismiss')), page_path text not null, device text not null, created_at timestamptz not null default now()
);
create index if not exists cms_popup_events_campaign_idx on public.cms_popup_events (campaign_id, created_at desc);
alter table public.cms_popup_events enable row level security;

insert into storage.buckets (id, name, public) values ('cms-campaign-assets','cms-campaign-assets',true) on conflict (id) do update set public = true;

-- Tidak ada policy publik. Website melakukan operasi CMS di server menggunakan service role.
