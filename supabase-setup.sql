-- Replace memo1911zamalek1911@gmail.com with your exact admin email before running.
create table if not exists public.portfolio_items (
 id uuid primary key default gen_random_uuid(), title text not null,
 category text not null default 'Creative Design', description text not null default '',
 image_url text not null, storage_path text not null,
 created_by uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table public.portfolio_items enable row level security;
drop policy if exists "Public can view VYRO portfolio" on public.portfolio_items;
create policy "Public can view VYRO portfolio" on public.portfolio_items for select to anon,authenticated using(true);
drop policy if exists "VYRO owner can insert portfolio" on public.portfolio_items;
create policy "VYRO owner can insert portfolio" on public.portfolio_items for insert to authenticated with check(lower(auth.jwt()->>'email')=lower('OWNER_EMAIL_HERE') and created_by=auth.uid());
drop policy if exists "VYRO owner can delete portfolio" on public.portfolio_items;
create policy "VYRO owner can delete portfolio" on public.portfolio_items for delete to authenticated using(lower(auth.jwt()->>'email')=lower('OWNER_EMAIL_HERE'));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('vyro-portfolio','vyro-portfolio',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do update set public=true,file_size_limit=5242880,allowed_mime_types=array['image/jpeg','image/png','image/webp'];
drop policy if exists "Public can view VYRO portfolio images" on storage.objects;
create policy "Public can view VYRO portfolio images" on storage.objects for select to anon,authenticated using(bucket_id='vyro-portfolio');
drop policy if exists "VYRO owner can upload portfolio images" on storage.objects;
create policy "VYRO owner can upload portfolio images" on storage.objects for insert to authenticated with check(bucket_id='vyro-portfolio' and lower(auth.jwt()->>'email')=lower('OWNER_EMAIL_HERE'));
drop policy if exists "VYRO owner can delete portfolio images" on storage.objects;
create policy "VYRO owner can delete portfolio images" on storage.objects for delete to authenticated using(bucket_id='vyro-portfolio' and lower(auth.jwt()->>'email')=lower('OWNER_EMAIL_HERE'));
