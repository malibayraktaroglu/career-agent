
-- 1. Tabloyu Temizle (Eğer varsa)
drop table if exists audits;

-- 2. Audit Tablosunu Oluştur
create table audits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  -- Analiz Sonuçları
  job_title text,
  target_role text,
  overall_score int,
  
  -- Detaylı JSON verisi (gelecekteki tüm detaylar için)
  full_report jsonb
);

-- 3. Güvenlik Politikalarını Aç (Row Level Security)
alter table audits enable row level security;

-- Herkes sadece kendi verisini ekleyebilir
create policy "Users can insert their own audits"
  on audits for insert
  with check (auth.uid() = user_id);

-- Herkes sadece kendi verisini görebilir
create policy "Users can view their own audits"
  on audits for select
  using (auth.uid() = user_id);

-- Herkes sadece kendi verisini silebilir
create policy "Users can delete their own audits"
  on audits for delete
  using (auth.uid() = user_id);
