# Simple Job Portal

A modern, full-stack job portal built with **Next.js, Supabase, and Tailwind CSS**, designed to help companies showcase their careers page and manage job applications seamlessly.

---

##  Features

### Company Management
- Create and manage a company profile
- Customize brand theme (logo, banner, colors)
- Build a dynamic careers page
- Add, remove, and reorder content sections (About, Culture, etc.)
- Preview careers page before publishing

### Job Management
- Post and manage job listings
- Add details like:
  - Title
  - Location
  - Job Type
  - Experience
  - Salary
  - Work Policy

### Job Discovery
- Search jobs by title
- Filter by:
  - Location
  - Job Type
- Clean and responsive job listing UI

### Applications
- Apply to jobs with:
  - Name
  - Email
  - Resume link
  - Cover letter
- Recruiter dashboard to view applicants

###  Authentication
- Email-based authentication using Supabase
- Session handling and protected routes

---

##  Tech Stack

- **Frontend:** Next.js (App Router)
- **Backend:** Supabase (Postgres + Auth)
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

---

##  Database Schema (Simplified)

### `companies`
- id
- name
- slug
- logo_url
- banner_url
- primary_color

### `jobs`
- id
- company_id
- title
- location
- job_type
- description
- experience
- salary
- work_policy

### `applications`
- id
- job_id
- name
- email
- resume_url
- cover_letter

---

##  How to Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/Vishnu917vj/whitecarrooT.git
cd whitecarrooT
npm install

```
### Setup environment variables

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key


### create Databatble tables with query : 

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

create table applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references jobs(id) on delete cascade,
  name text,
  email text,
  resume_url text,
  cover_letter text,
  created_at timestamp default now()
);

alter table companies
add column user_id uuid unique;

allow reading jobs
create policy "Allow public read jobs"
on jobs
for select
using (true);

alter table companies
add column is_published boolean default false;

### run the app with command 
npm run dev

## github : https://github.com/Vishnu917vj/whitecarrooT

## deployed site : https://whitecarroo-t.vercel.app/  [currently ratelimit exceeded ]

## video : https://drive.google.com/file/d/1-D_-7vcEIJGJOS9klVs4WQBT9lerqnlN/view?usp=sharing