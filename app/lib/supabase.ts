import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// 3️⃣ DATABASE SQL (run in Supabase SQL editor)
/*
create table companies (
  id uuid primary key default gen_random_uuid(),
  name text,
  slug text unique,
  logo_url text,
  banner_url text,
  primary_color text,
  culture_video_url text,
  created_at timestamp default now()
);

create table sections (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete cascade,
  type text,
  content jsonb,
  order_index int
);

create table jobs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete cascade,
  title text,
  location text,
  job_type text,
  description text,
  experience text,
  salary text,
  emplyment_type text,
  department text,
  work_policy text, 
  created_at timestamp default now()
);
*/
