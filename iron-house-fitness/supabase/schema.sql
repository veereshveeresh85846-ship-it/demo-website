-- =============================================================================
-- IRON HOUSE FITNESS — SUPABASE POSTGRESQL SCHEMA & ROW LEVEL SECURITY (RLS)
-- Use this SQL script if deploying independently with Supabase + Vercel.
-- =============================================================================

-- 1. PROFILES (Linked to Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. MEMBERSHIP PLANS
CREATE TABLE IF NOT EXISTS public.membership_plans (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  monthly_price_inr INTEGER NOT NULL CHECK (monthly_price_inr > 0),
  yearly_price_inr INTEGER NOT NULL CHECK (yearly_price_inr > 0),
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_popular BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. TRAINERS
CREATE TABLE IF NOT EXISTS public.trainers (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  specialization TEXT NOT NULL,
  experience_years INTEGER NOT NULL CHECK (experience_years >= 0),
  bio TEXT NOT NULL,
  image_url TEXT NOT NULL,
  instagram_url TEXT NOT NULL DEFAULT '',
  linkedin_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. TRIAL BOOKINGS
CREATE TABLE IF NOT EXISTS public.trial_bookings (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (char_length(full_name) >= 2),
  phone TEXT NOT NULL CHECK (char_length(phone) >= 8),
  email TEXT NOT NULL CHECK (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  fitness_goal TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),
  admin_notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. MEMBERSHIP ENQUIRIES
CREATE TABLE IF NOT EXISTS public.membership_enquiries (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (char_length(full_name) >= 2),
  phone TEXT NOT NULL CHECK (char_length(phone) >= 8),
  email TEXT NOT NULL CHECK (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  plan_id BIGINT REFERENCES public.membership_plans(id) ON DELETE SET NULL,
  plan_slug TEXT NOT NULL,
  plan_name TEXT NOT NULL,
  billing_cycle TEXT NOT NULL DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly', 'yearly')),
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. CONTACT MESSAGES
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (char_length(full_name) >= 2),
  phone TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL CHECK (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  subject TEXT NOT NULL DEFAULT 'General Enquiry',
  message TEXT NOT NULL CHECK (char_length(message) >= 5),
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. GYM SETTINGS
CREATE TABLE IF NOT EXISTS public.gym_settings (
  id BIGSERIAL PRIMARY KEY,
  business_name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  opening_hours_weekday TEXT NOT NULL,
  opening_hours_sunday TEXT NOT NULL,
  map_query TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_trial_bookings_status ON public.trial_bookings(status);
CREATE INDEX IF NOT EXISTS idx_trial_bookings_email_date ON public.trial_bookings(email, preferred_date);
CREATE INDEX IF NOT EXISTS idx_membership_enquiries_status ON public.membership_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_is_read ON public.contact_messages(is_read);

-- UPDATED_AT TRIGGER FUNCTION
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_profiles_updated BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_plans_updated BEFORE UPDATE ON public.membership_plans FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_trainers_updated BEFORE UPDATE ON public.trainers FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_trials_updated BEFORE UPDATE ON public.trial_bookings FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_enquiries_updated BEFORE UPDATE ON public.membership_enquiries FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_contacts_updated BEFORE UPDATE ON public.contact_messages FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_settings_updated BEFORE UPDATE ON public.gym_settings FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- SECURITY HELPER: CHECK ADMIN WITHOUT ALLOWING SELF-PROMOTION
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ENABLE ROW LEVEL SECURITY ON ALL TABLES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trainers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trial_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gym_settings ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES (Users can read own profile; cannot change own role)
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "Admins update profiles" ON public.profiles FOR UPDATE USING (public.is_admin());

-- PUBLIC READ CATALOG POLICIES
CREATE POLICY "Public reads active plans" ON public.membership_plans FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Admins manage plans" ON public.membership_plans FOR ALL USING (public.is_admin());

CREATE POLICY "Public reads active trainers" ON public.trainers FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Admins manage trainers" ON public.trainers FOR ALL USING (public.is_admin());

CREATE POLICY "Public reads gym settings" ON public.gym_settings FOR SELECT USING (TRUE);
CREATE POLICY "Admins update gym settings" ON public.gym_settings FOR ALL USING (public.is_admin());

-- PUBLIC INSERT / ADMIN-ONLY READ+MANAGE ENQUIRY POLICIES
CREATE POLICY "Public submits trial booking" ON public.trial_bookings FOR INSERT WITH CHECK (status = 'pending');
CREATE POLICY "Admins manage trial bookings" ON public.trial_bookings FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins update trial bookings" ON public.trial_bookings FOR UPDATE USING (public.is_admin());

CREATE POLICY "Public submits membership enquiry" ON public.membership_enquiries FOR INSERT WITH CHECK (status = 'new');
CREATE POLICY "Admins manage membership enquiries" ON public.membership_enquiries FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins update membership enquiries" ON public.membership_enquiries FOR UPDATE USING (public.is_admin());

CREATE POLICY "Public submits contact message" ON public.contact_messages FOR INSERT WITH CHECK (is_read = FALSE);
CREATE POLICY "Admins read contact messages" ON public.contact_messages FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins update contact messages" ON public.contact_messages FOR UPDATE USING (public.is_admin());
