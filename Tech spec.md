# 🧩 Tech Specification — AI Job Portal

---

## 📌 Overview

This is a **simple multi-page job portal system** where:

1. A user registers/logs in  
2. Gets access to an **Admin Dashboard**  
3. Customizes their **Company Careers Page**  
4. Creates and manages **Jobs**  
5. Candidates can browse jobs and apply  

The system is designed to be **lightweight, fast, and easy to extend**.

---

## ⚙️ Core Assumptions

- One **company per account** (no multi-user org complexity)
- Each logged-in user = one recruiter/company owner
- Jobs belong to a single company
- Applications are tied to a job (not user accounts)
- No candidate authentication required (simple apply flow)
- Careers page is **public via slug** (e.g., `/[slug]/careers`)
- Admin pages are **protected (auth required)**

---

## 🏗️ Architecture

### 🔹 Frontend
- **Next.js (App Router)**
- Client-side rendering for dynamic pages
- Tailwind CSS for styling

### 🔹 Backend
- **Supabase**
  - Postgres database
  - Authentication (email/password)
  - API access via client SDK

### 🔹 Deployment
- **Vercel** (Frontend)
- **Supabase Cloud** (Backend)

---

## 🔄 High-Level Flow

### 👤 Recruiter Flow
1. Register/Login
2. Redirect to `/admin`
3. Customize:
   - Logo
   - Banner
   - Colors
   - Sections (About, Culture, etc.)
4. Create jobs via `/admin/jobs`
5. View applications

### 🌍 Candidate Flow
1. Visit `/[slug]/careers`
2. Browse jobs (`/[slug]/jobs`)
3. Apply to job (`/[slug]/jobs/[jobId]/apply`)

---

## 🗂️ Database Schema

### 🏢 `companies`
Stores company profile & branding

```sql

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
```
