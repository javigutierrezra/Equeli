-- ============================================================================
-- EQUELI v2 — Esquema Inicial Multi-Tenant (PostgreSQL + Supabase RLS)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. TIPOS ENUMERADOS
DO $$ BEGIN
  CREATE TYPE public.club_role AS ENUM ('owner', 'admin', 'teacher', 'student', 'guardian');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.subscription_plan AS ENUM ('independent', 'esencial', 'plus', 'custom');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.subscription_status AS ENUM ('trial', 'active', 'past_due', 'cancelled');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.conversation_type AS ENUM ('direct', 'group', 'announcement');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.message_type AS ENUM (
    'text',
    'image',
    'file',
    'class_proposal',
    'class_confirmation',
    'payment_request',
    'monthly_due_notice',
    'makeup_proposal',
    'cancellation_notice'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.lesson_status AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled', 'rescheduled');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.attendance_status AS ENUM ('pending', 'present', 'excused', 'absent');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.payment_status AS ENUM ('pending', 'in_review', 'approved', 'rejected', 'partial');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.horse_status AS ENUM ('fit', 'rest', 'vet');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- 2. TABLAS PRINCIPALES

-- Perfiles de usuario vinculados a auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text NOT NULL,
  phone text,
  avatar_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Centros ecuestres (Tenants)
CREATE TABLE IF NOT EXISTS public.clubs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  location text,
  phone text,
  email text,
  rut_tax_id text,
  arenas text[] NOT NULL DEFAULT ARRAY['Pista Principal'],
  bank_details jsonb NOT NULL DEFAULT '{
    "bank_name": "",
    "account_type": "Cuenta Vista / Corriente",
    "account_number": "",
    "holder_name": "",
    "holder_rut": "",
    "notification_email": ""
  }'::jsonb,
  rules jsonb NOT NULL DEFAULT '{
    "cancellation_deadline_hours": 24,
    "charge_late_cancellation": true,
    "charge_no_show": true,
    "allow_makeup_on_excused": true,
    "makeup_expiration_days": 30,
    "currency": "CLP"
  }'::jsonb,
  subscription_plan public.subscription_plan NOT NULL DEFAULT 'independent',
  subscription_status public.subscription_status NOT NULL DEFAULT 'trial',
  trial_ends_at timestamptz NOT NULL DEFAULT (now() + interval '14 days'),
  max_active_students integer NOT NULL DEFAULT 30,
  is_independent_teacher boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Membresías y roles por centro
CREATE TABLE IF NOT EXISTS public.club_memberships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role public.club_role NOT NULL,
  specialty text,
  bio text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (club_id, user_id)
);

-- Enlaces de invitación al centro
CREATE TABLE IF NOT EXISTS public.club_invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  token text NOT NULL UNIQUE DEFAULT encode(gen_random_bytes(12), 'hex'),
  role public.club_role NOT NULL DEFAULT 'student',
  created_by uuid NOT NULL REFERENCES public.profiles(id),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '14 days'),
  max_uses integer NOT NULL DEFAULT 50,
  used_count integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Alumnos (pueden tener cuenta propia o ser gestionados por un apoderado)
CREATE TABLE IF NOT EXISTS public.students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  guardian_user_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  email text,
  phone text,
  birth_date date,
  level text NOT NULL DEFAULT 'Iniciación',
  assigned_teacher_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  objective text,
  notes text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Caballos (privado para staff del centro)
CREATE TABLE IF NOT EXISTS public.horses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  name text NOT NULL,
  photo_url text,
  age integer,
  breed text,
  recommended_level text NOT NULL DEFAULT 'Todos los niveles',
  discipline text NOT NULL DEFAULT 'Escuela',
  status public.horse_status NOT NULL DEFAULT 'fit',
  max_daily_minutes integer NOT NULL DEFAULT 120,
  max_daily_jumps integer NOT NULL DEFAULT 30,
  rest_schedule text,
  observations text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.horse_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  horse_id uuid NOT NULL REFERENCES public.horses(id) ON DELETE CASCADE,
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  reason text NOT NULL,
  created_by uuid REFERENCES public.profiles(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Disponibilidad y bloqueos de profesores
CREATE TABLE IF NOT EXISTS public.teacher_availability (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  teacher_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  day_of_week integer NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  start_time time NOT NULL,
  end_time time NOT NULL,
  break_start time,
  break_end time,
  slot_duration_min integer NOT NULL DEFAULT 45,
  is_active boolean NOT NULL DEFAULT true,
  UNIQUE (club_id, teacher_id, day_of_week)
);

CREATE TABLE IF NOT EXISTS public.teacher_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  teacher_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Planes y suscripciones de alumnos (CLP)
CREATE TABLE IF NOT EXISTS public.club_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  sessions_count integer NOT NULL CHECK (sessions_count > 0),
  price_clp integer NOT NULL CHECK (price_clp >= 0),
  validity_days integer NOT NULL DEFAULT 30,
  is_trial boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.student_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  plan_id uuid REFERENCES public.club_plans(id) ON DELETE SET NULL,
  plan_name text NOT NULL,
  sessions_total integer NOT NULL,
  sessions_used integer NOT NULL DEFAULT 0,
  makeup_credits integer NOT NULL DEFAULT 0,
  price_clp integer NOT NULL,
  starts_at date NOT NULL DEFAULT CURRENT_DATE,
  expires_at date NOT NULL DEFAULT (CURRENT_DATE + 30),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'exhausted', 'expired', 'pending_payment')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Clases y participantes
CREATE TABLE IF NOT EXISTS public.lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  teacher_id uuid NOT NULL REFERENCES public.profiles(id),
  arena text NOT NULL DEFAULT 'Pista Principal',
  discipline text NOT NULL DEFAULT 'Equitación',
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  is_group boolean NOT NULL DEFAULT false,
  max_capacity integer NOT NULL DEFAULT 1,
  recurrence_group_id uuid,
  status public.lesson_status NOT NULL DEFAULT 'scheduled',
  cancellation_reason text,
  notes text,
  created_by uuid REFERENCES public.profiles(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.lesson_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  horse_id uuid REFERENCES public.horses(id) ON DELETE SET NULL,
  attendance public.attendance_status NOT NULL DEFAULT 'pending',
  session_deducted boolean NOT NULL DEFAULT false,
  is_makeup boolean NOT NULL DEFAULT false,
  student_confirmed boolean NOT NULL DEFAULT false,
  teacher_notes text,
  UNIQUE (lesson_id, student_id)
);

-- Solicitudes de recuperación
CREATE TABLE IF NOT EXISTS public.makeup_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  original_lesson_id uuid REFERENCES public.lessons(id) ON DELETE SET NULL,
  requested_by uuid NOT NULL REFERENCES public.profiles(id),
  preferred_dates text,
  reason text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'proposed', 'scheduled', 'rejected')),
  scheduled_lesson_id uuid REFERENCES public.lessons(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Pagos y comprobantes (CLP)
CREATE TABLE IF NOT EXISTS public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  subscription_id uuid REFERENCES public.student_subscriptions(id) ON DELETE SET NULL,
  concept text NOT NULL,
  amount_clp integer NOT NULL CHECK (amount_clp > 0),
  paid_amount_clp integer NOT NULL DEFAULT 0,
  due_date date NOT NULL DEFAULT CURRENT_DATE,
  status public.payment_status NOT NULL DEFAULT 'pending',
  method text NOT NULL DEFAULT 'transfer' CHECK (method IN ('transfer', 'cash', 'webpay', 'flow', 'mercadopago')),
  receipt_path text,
  external_reference text,
  notes text,
  submitted_by uuid REFERENCES public.profiles(id),
  reviewed_by uuid REFERENCES public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Libro mayor inmutable de clases y movimientos financieros
CREATE TABLE IF NOT EXISTS public.account_movements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  movement_type text NOT NULL CHECK (movement_type IN ('plan_purchase', 'lesson_deduction', 'makeup_credit', 'makeup_used', 'payment_approved', 'manual_adjustment')),
  sessions_delta integer NOT NULL DEFAULT 0,
  amount_clp_delta integer NOT NULL DEFAULT 0,
  concept text NOT NULL,
  reference_id uuid,
  created_by uuid REFERENCES public.profiles(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Mensajería en tiempo real + Tarjetas interactivas
CREATE TABLE IF NOT EXISTS public.conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  type public.conversation_type NOT NULL DEFAULT 'direct',
  title text,
  last_message_at timestamptz NOT NULL DEFAULT now(),
  last_message_preview text,
  created_by uuid REFERENCES public.profiles(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.conversation_participants (
  conversation_id uuid NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  last_read_at timestamptz NOT NULL DEFAULT now(),
  joined_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (conversation_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  conversation_id uuid NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  sender_id uuid NOT NULL REFERENCES public.profiles(id),
  type public.message_type NOT NULL DEFAULT 'text',
  body text NOT NULL DEFAULT '',
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  attachment_path text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Registro de auditoría administrativa
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id uuid NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  actor_id uuid REFERENCES public.profiles(id),
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. ÍNDICES DE RENDIMIENTO
CREATE INDEX IF NOT EXISTS idx_memberships_user ON public.club_memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_memberships_club ON public.club_memberships(club_id);
CREATE INDEX IF NOT EXISTS idx_students_club ON public.students(club_id);
CREATE INDEX IF NOT EXISTS idx_students_guardian ON public.students(guardian_user_id);
CREATE INDEX IF NOT EXISTS idx_lessons_club_start ON public.lessons(club_id, start_at);
CREATE INDEX IF NOT EXISTS idx_lessons_teacher_start ON public.lessons(teacher_id, start_at);
CREATE INDEX IF NOT EXISTS idx_lesson_participants_student ON public.lesson_participants(student_id);
CREATE INDEX IF NOT EXISTS idx_messages_conv_created ON public.messages(conversation_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payments_club_status ON public.payments(club_id, status);
CREATE INDEX IF NOT EXISTS idx_movements_student ON public.account_movements(student_id, created_at DESC);

-- 4. FUNCIONES HELPER PARA RLS (SECURITY DEFINER, SIN RECURSIÓN)
CREATE OR REPLACE FUNCTION public.is_club_member(p_club_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.club_memberships
    WHERE club_id = p_club_id
      AND user_id = auth.uid()
      AND status = 'active'
  );
$$;

CREATE OR REPLACE FUNCTION public.get_club_role(p_club_id uuid)
RETURNS public.club_role
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT role FROM public.club_memberships
  WHERE club_id = p_club_id
    AND user_id = auth.uid()
    AND status = 'active'
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.is_club_staff(p_club_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.club_memberships
    WHERE club_id = p_club_id
      AND user_id = auth.uid()
      AND status = 'active'
      AND role IN ('owner', 'admin', 'teacher')
  );
$$;

CREATE OR REPLACE FUNCTION public.is_student_owner_or_guardian(p_student_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.students
    WHERE id = p_student_id
      AND (user_id = auth.uid() OR guardian_user_id = auth.uid())
  );
$$;

-- 5. HABILITAR RLS EN TODAS LAS TABLAS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.club_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.club_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.horses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.horse_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.club_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.makeup_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.account_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- 6. POLÍTICAS RLS MULTI-TENANT ESTRICTAS

-- Profiles: ver compañeros de un mismo centro o propio perfil
CREATE POLICY profiles_select ON public.profiles FOR SELECT USING (
  id = auth.uid() OR EXISTS (
    SELECT 1 FROM public.club_memberships m1
    JOIN public.club_memberships m2 ON m1.club_id = m2.club_id
    WHERE m1.user_id = auth.uid() AND m2.user_id = profiles.id AND m1.status = 'active'
  )
);
CREATE POLICY profiles_insert ON public.profiles FOR INSERT WITH CHECK (id = auth.uid());
CREATE POLICY profiles_update ON public.profiles FOR UPDATE USING (id = auth.uid());

-- Clubs
CREATE POLICY clubs_select ON public.clubs FOR SELECT USING (public.is_club_member(id));
CREATE POLICY clubs_update ON public.clubs FOR UPDATE USING (public.get_club_role(id) IN ('owner', 'admin'));
CREATE POLICY clubs_insert ON public.clubs FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Memberships
CREATE POLICY memberships_select ON public.club_memberships FOR SELECT USING (public.is_club_member(club_id));
CREATE POLICY memberships_staff_manage ON public.club_memberships FOR ALL USING (public.get_club_role(club_id) IN ('owner', 'admin'));

-- Invitations (solo staff del centro; lectura pública por token vía RPC)
CREATE POLICY invitations_staff ON public.club_invitations FOR ALL USING (public.is_club_staff(club_id));

-- Students: staff ve todos los del centro; alumno/apoderado solo los suyos
CREATE POLICY students_select ON public.students FOR SELECT USING (
  public.is_club_staff(club_id) OR user_id = auth.uid() OR guardian_user_id = auth.uid()
);
CREATE POLICY students_staff_write ON public.students FOR ALL USING (public.is_club_staff(club_id));

-- Horses & Blocks (privado para profesores y administradores)
CREATE POLICY horses_staff_only ON public.horses FOR ALL USING (public.is_club_staff(club_id));
CREATE POLICY horse_blocks_staff_only ON public.horse_blocks FOR ALL USING (public.is_club_staff(club_id));

-- Teacher Availability & Blocks (lectura para miembros del centro; escritura para staff)
CREATE POLICY availability_select ON public.teacher_availability FOR SELECT USING (public.is_club_member(club_id));
CREATE POLICY availability_staff ON public.teacher_availability FOR ALL USING (public.is_club_staff(club_id));
CREATE POLICY teacher_blocks_select ON public.teacher_blocks FOR SELECT USING (public.is_club_member(club_id));
CREATE POLICY teacher_blocks_staff ON public.teacher_blocks FOR ALL USING (public.is_club_staff(club_id));

-- Plans
CREATE POLICY plans_select ON public.club_plans FOR SELECT USING (public.is_club_member(club_id));
CREATE POLICY plans_staff ON public.club_plans FOR ALL USING (public.get_club_role(club_id) IN ('owner', 'admin', 'teacher'));

-- Subscriptions
CREATE POLICY subs_select ON public.student_subscriptions FOR SELECT USING (
  public.is_club_staff(club_id) OR public.is_student_owner_or_guardian(student_id)
);
CREATE POLICY subs_staff ON public.student_subscriptions FOR ALL USING (public.is_club_staff(club_id));

-- Lessons & Participants
CREATE POLICY lessons_select ON public.lessons FOR SELECT USING (public.is_club_member(club_id));
CREATE POLICY lessons_staff ON public.lessons FOR ALL USING (public.is_club_staff(club_id));

CREATE POLICY lp_select ON public.lesson_participants FOR SELECT USING (
  public.is_club_staff(club_id) OR public.is_student_owner_or_guardian(student_id)
);
CREATE POLICY lp_staff ON public.lesson_participants FOR ALL USING (public.is_club_staff(club_id));

-- Makeup Requests
CREATE POLICY makeup_select ON public.makeup_requests FOR SELECT USING (
  public.is_club_staff(club_id) OR public.is_student_owner_or_guardian(student_id)
);
CREATE POLICY makeup_insert_student ON public.makeup_requests FOR INSERT WITH CHECK (
  public.is_club_member(club_id) AND (public.is_club_staff(club_id) OR public.is_student_owner_or_guardian(student_id))
);
CREATE POLICY makeup_staff_update ON public.makeup_requests FOR UPDATE USING (public.is_club_staff(club_id));

-- Payments
CREATE POLICY payments_select ON public.payments FOR SELECT USING (
  public.is_club_staff(club_id) OR public.is_student_owner_or_guardian(student_id)
);
CREATE POLICY payments_insert_member ON public.payments FOR INSERT WITH CHECK (
  public.is_club_member(club_id) AND (public.is_club_staff(club_id) OR public.is_student_owner_or_guardian(student_id))
);
CREATE POLICY payments_update_member ON public.payments FOR UPDATE USING (
  public.is_club_staff(club_id) OR (public.is_student_owner_or_guardian(student_id) AND status IN ('pending', 'rejected'))
);

-- Account Movements (solo lectura para alumnos/apoderados; staff inserta vía RPC/app)
CREATE POLICY movements_select ON public.account_movements FOR SELECT USING (
  public.is_club_staff(club_id) OR public.is_student_owner_or_guardian(student_id)
);
CREATE POLICY movements_staff_insert ON public.account_movements FOR INSERT WITH CHECK (public.is_club_staff(club_id));

-- Conversations & Messages (solo participantes de la conversación dentro del mismo centro)
CREATE POLICY conv_select ON public.conversations FOR SELECT USING (
  public.is_club_member(club_id) AND (
    type = 'announcement' OR EXISTS (
      SELECT 1 FROM public.conversation_participants cp
      WHERE cp.conversation_id = conversations.id AND cp.user_id = auth.uid()
    )
  )
);
CREATE POLICY conv_insert ON public.conversations FOR INSERT WITH CHECK (public.is_club_member(club_id));

CREATE POLICY cp_select ON public.conversation_participants FOR SELECT USING (
  public.is_club_member(club_id) AND (
    user_id = auth.uid() OR EXISTS (
      SELECT 1 FROM public.conversation_participants cp2
      WHERE cp2.conversation_id = conversation_participants.conversation_id AND cp2.user_id = auth.uid()
    )
  )
);
CREATE POLICY cp_insert ON public.conversation_participants FOR INSERT WITH CHECK (public.is_club_member(club_id));
CREATE POLICY cp_update_own ON public.conversation_participants FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY msg_select ON public.messages FOR SELECT USING (
  public.is_club_member(club_id) AND EXISTS (
    SELECT 1 FROM public.conversation_participants cp
    WHERE cp.conversation_id = messages.conversation_id AND cp.user_id = auth.uid()
  )
);
CREATE POLICY msg_insert ON public.messages FOR INSERT WITH CHECK (
  sender_id = auth.uid() AND public.is_club_member(club_id) AND EXISTS (
    SELECT 1 FROM public.conversation_participants cp
    WHERE cp.conversation_id = messages.conversation_id AND cp.user_id = auth.uid()
  )
);
CREATE POLICY msg_update_participants ON public.messages FOR UPDATE USING (
  public.is_club_member(club_id) AND EXISTS (
    SELECT 1 FROM public.conversation_participants cp
    WHERE cp.conversation_id = messages.conversation_id AND cp.user_id = auth.uid()
  )
);

-- Audit Logs (solo staff del centro)
CREATE POLICY audit_select ON public.audit_logs FOR SELECT USING (public.is_club_staff(club_id));
CREATE POLICY audit_insert ON public.audit_logs FOR INSERT WITH CHECK (public.is_club_member(club_id));

-- 7. TRIGGER: Sincronizar último mensaje de conversación y perfil al registrarse
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'phone'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE OR REPLACE FUNCTION public.update_conversation_last_message()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.conversations
  SET
    last_message_at = NEW.created_at,
    last_message_preview = CASE
      WHEN NEW.type = 'text' THEN left(NEW.body, 80)
      WHEN NEW.type = 'class_proposal' THEN '📅 Propuesta de clase'
      WHEN NEW.type = 'class_confirmation' THEN '✅ Confirmación de clase'
      WHEN NEW.type = 'payment_request' THEN '💳 Solicitud de pago'
      WHEN NEW.type = 'monthly_due_notice' THEN '🔔 Aviso de mensualidad'
      WHEN NEW.type = 'makeup_proposal' THEN '🔄 Propuesta de recuperación'
      WHEN NEW.type = 'cancellation_notice' THEN '⚠️ Cancelación / Reprogramación'
      ELSE '📎 Archivo adjunto'
    END
  WHERE id = NEW.conversation_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_message_inserted ON public.messages;
CREATE TRIGGER on_message_inserted
  AFTER INSERT ON public.messages
  FOR EACH ROW EXECUTE FUNCTION public.update_conversation_last_message();

-- 8. REALTIME
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.conversation_participants;
ALTER PUBLICATION supabase_realtime ADD TABLE public.lessons;
ALTER PUBLICATION supabase_realtime ADD TABLE public.lesson_participants;
ALTER PUBLICATION supabase_realtime ADD TABLE public.payments;
ALTER PUBLICATION supabase_realtime ADD TABLE public.makeup_requests;
