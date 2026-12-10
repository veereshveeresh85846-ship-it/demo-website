# Iron House Fitness — Setup & Deployment Guide

## Architecture Overview
This application runs with a **React + Vite + Express + PostgreSQL (Drizzle ORM)** full-stack server (`server.ts`) and Firebase Authentication in AI Studio, and also includes `supabase/schema.sql` for standalone Supabase PostgreSQL + Vercel deployments.

---

## 1. Environment Variables
Configure the following variables when hosting:

### Full-Stack PostgreSQL (Cloud SQL / Node Server)
- `SQL_HOST` — PostgreSQL host / socket path
- `SQL_USER` — App database user
- `SQL_PASSWORD` — App database password
- `SQL_DB_NAME` — Database name
- `SQL_ADMIN_USER` — Admin user for schema migrations
- `SQL_ADMIN_PASSWORD` — Admin password for schema migrations
- `ADMIN_EMAILS` — Comma-separated authorized admin email addresses

### Optional Standalone Supabase Deployment
If deploying purely static frontend to **Vercel** with **Supabase**:
- `VITE_SUPABASE_URL` — Your Supabase Project URL
- `VITE_SUPABASE_ANON_KEY` — Your Supabase public `anon` key (never expose `service_role` in frontend code)

---

## 2. Supabase SQL Setup (If Deploying with Supabase)
1. Create a new Supabase project.
2. Open **SQL Editor** in the Supabase dashboard and run `/supabase/schema.sql`.
3. Create an admin account in **Authentication -> Users**, then promote that single user in SQL Editor:
   ```sql
   INSERT INTO public.profiles (id, email, full_name, role)
   VALUES ('<USER_UUID>', 'admin@yourdomain.com', 'Gym Owner', 'admin')
   ON CONFLICT (id) DO UPDATE SET role = 'admin';
   ```
4. Never expose `SUPABASE_SERVICE_ROLE_KEY` in client code.

---

## 3. Deploying to Vercel
1. Push this repository to GitHub.
2. Import the project in **Vercel**.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variables in **Project Settings -> Environment Variables**.
6. Deploy.
