-- ============================================================================
-- EQUELI v2 — Funciones RPC Atómicas en Servidor
-- ============================================================================

-- 1. Crear centro ecuestre (soporta profesor independiente o escuela)
CREATE OR REPLACE FUNCTION public.create_club_with_owner(
  p_name text,
  p_location text DEFAULT '',
  p_phone text DEFAULT '',
  p_is_independent boolean DEFAULT false
)
RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_club_id uuid;
  v_slug text;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Usuario no autenticado';
  END IF;

  v_slug := lower(regexp_replace(p_name, '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substr(gen_random_uuid()::text, 1, 6);

  INSERT INTO public.clubs (
    name, slug, location, phone, is_independent_teacher,
    subscription_plan, subscription_status, created_by
  )
  VALUES (
    p_name, v_slug, p_location, p_phone, p_is_independent,
    CASE WHEN p_is_independent THEN 'independent'::public.subscription_plan ELSE 'esencial'::public.subscription_plan END,
    'trial',
    v_user_id
  )
  RETURNING id INTO v_club_id;

  INSERT INTO public.club_memberships (club_id, user_id, role, status)
  VALUES (v_club_id, v_user_id, 'owner', 'active');

  -- Planes iniciales por defecto en CLP
  INSERT INTO public.club_plans (club_id, name, description, sessions_count, price_clp, validity_days, is_trial)
  VALUES
    (v_club_id, 'Clase de Prueba', 'Primera clase de evaluación', 1, 25000, 15, true),
    (v_club_id, 'Plan 4 Clases Mensuales', '1 clase semanal', 4, 120000, 30, false),
    (v_club_id, 'Plan 8 Clases Mensuales', '2 clases semanales', 8, 220000, 30, false),
    (v_club_id, 'Plan 12 Clases Mensuales', '3 clases semanales', 12, 300000, 30, false);

  -- Horario base del creador si es profesor
  INSERT INTO public.teacher_availability (club_id, teacher_id, day_of_week, start_time, end_time, slot_duration_min)
  SELECT v_club_id, v_user_id, d, '09:00'::time, '19:00'::time, 45
  FROM generate_series(1, 6) AS d;

  INSERT INTO public.audit_logs (club_id, actor_id, action, entity_type, entity_id, metadata)
  VALUES (v_club_id, v_user_id, 'club_created', 'clubs', v_club_id, jsonb_build_object('is_independent', p_is_independent));

  RETURN v_club_id;
END;
$$;

-- 2. Vista previa pública de una invitación por token (sin exponer datos sensibles)
CREATE OR REPLACE FUNCTION public.get_invitation_preview(p_token text)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_inv record;
BEGIN
  SELECT i.id, i.club_id, i.role, i.expires_at, i.max_uses, i.used_count, i.is_active, c.name AS club_name, c.location AS club_location
  INTO v_inv
  FROM public.club_invitations i
  JOIN public.clubs c ON c.id = i.club_id
  WHERE i.token = p_token
  LIMIT 1;

  IF NOT FOUND OR NOT v_inv.is_active OR v_inv.expires_at < now() OR v_inv.used_count >= v_inv.max_uses THEN
    RETURN jsonb_build_object('valid', false, 'reason', 'Invitación inválida o expirada');
  END IF;

  RETURN jsonb_build_object(
    'valid', true,
    'club_id', v_inv.club_id,
    'club_name', v_inv.club_name,
    'club_location', v_inv.club_location,
    'role', v_inv.role
  );
END;
$$;

-- 3. Aceptar invitación y vincular alumno/apoderado o profesor
CREATE OR REPLACE FUNCTION public.accept_club_invitation(
  p_token text,
  p_student_name text DEFAULT NULL,
  p_is_guardian boolean DEFAULT false,
  p_minor_names text[] DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_inv record;
  v_profile record;
  v_role public.club_role;
  v_minor text;
  v_teacher_id uuid;
  v_student_id uuid;
  v_conv_id uuid;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Debes iniciar sesión para aceptar la invitación';
  END IF;

  SELECT * INTO v_inv
  FROM public.club_invitations
  WHERE token = p_token AND is_active = true AND expires_at >= now() AND used_count < max_uses
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'El enlace de invitación es inválido o ha expirado';
  END IF;

  SELECT * INTO v_profile FROM public.profiles WHERE id = v_user_id;

  v_role := CASE
    WHEN p_is_guardian THEN 'guardian'::public.club_role
    ELSE v_inv.role
  END;

  INSERT INTO public.club_memberships (club_id, user_id, role, status)
  VALUES (v_inv.club_id, v_user_id, v_role, 'active')
  ON CONFLICT (club_id, user_id) DO UPDATE SET status = 'active';

  -- Buscar un profesor por defecto del centro (creador o primer teacher/owner)
  SELECT user_id INTO v_teacher_id
  FROM public.club_memberships
  WHERE club_id = v_inv.club_id AND role IN ('teacher', 'owner') AND status = 'active'
  ORDER BY CASE WHEN role = 'teacher' THEN 0 ELSE 1 END, created_at ASC
  LIMIT 1;

  IF v_role = 'student' THEN
    INSERT INTO public.students (club_id, user_id, full_name, email, phone, assigned_teacher_id)
    VALUES (
      v_inv.club_id,
      v_user_id,
      COALESCE(NULLIF(p_student_name, ''), v_profile.full_name),
      v_profile.email,
      v_profile.phone,
      v_teacher_id
    )
    ON CONFLICT DO NOTHING
    RETURNING id INTO v_student_id;
  ELSIF v_role = 'guardian' AND p_minor_names IS NOT NULL THEN
    FOREACH v_minor IN ARRAY p_minor_names LOOP
      IF length(trim(v_minor)) > 0 THEN
        INSERT INTO public.students (club_id, guardian_user_id, full_name, assigned_teacher_id)
        VALUES (v_inv.club_id, v_user_id, trim(v_minor), v_teacher_id);
      END IF;
    END LOOP;
  END IF;

  -- Crear conversación directa automática con el profesor asignado
  IF v_teacher_id IS NOT NULL AND v_teacher_id <> v_user_id THEN
    SELECT c.id INTO v_conv_id
    FROM public.conversations c
    JOIN public.conversation_participants p1 ON p1.conversation_id = c.id AND p1.user_id = v_user_id
    JOIN public.conversation_participants p2 ON p2.conversation_id = c.id AND p2.user_id = v_teacher_id
    WHERE c.club_id = v_inv.club_id AND c.type = 'direct'
    LIMIT 1;

    IF v_conv_id IS NULL THEN
      INSERT INTO public.conversations (club_id, type, created_by)
      VALUES (v_inv.club_id, 'direct', v_user_id)
      RETURNING id INTO v_conv_id;

      INSERT INTO public.conversation_participants (conversation_id, club_id, user_id)
      VALUES
        (v_conv_id, v_inv.club_id, v_user_id),
        (v_conv_id, v_inv.club_id, v_teacher_id);
    END IF;
  END IF;

  UPDATE public.club_invitations
  SET used_count = used_count + 1
  WHERE id = v_inv.id;

  INSERT INTO public.audit_logs (club_id, actor_id, action, entity_type, entity_id, metadata)
  VALUES (v_inv.club_id, v_user_id, 'invitation_accepted', 'club_invitations', v_inv.id, jsonb_build_object('role', v_role));

  RETURN v_inv.club_id;
END;
$$;

-- 4. Aceptar propuesta de clase desde el chat -> valida conflicto y crea la clase en el calendario
CREATE OR REPLACE FUNCTION public.accept_class_proposal_message(p_message_id uuid)
RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_msg record;
  v_start_at timestamptz;
  v_end_at timestamptz;
  v_teacher_id uuid;
  v_student_id uuid;
  v_horse_id uuid;
  v_arena text;
  v_discipline text;
  v_conflict_exists boolean;
  v_lesson_id uuid;
BEGIN
  SELECT * INTO v_msg FROM public.messages WHERE id = p_message_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Mensaje no encontrado';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.conversation_participants
    WHERE conversation_id = v_msg.conversation_id AND user_id = v_user_id
  ) THEN
    RAISE EXCEPTION 'No tienes permiso para responder esta propuesta';
  END IF;

  IF (v_msg.payload->>'status') = 'accepted' THEN
    RETURN (v_msg.payload->>'lesson_id')::uuid;
  END IF;

  v_start_at := (v_msg.payload->>'start_at')::timestamptz;
  v_end_at := (v_msg.payload->>'end_at')::timestamptz;
  v_teacher_id := (v_msg.payload->>'teacher_id')::uuid;
  v_student_id := (v_msg.payload->>'student_id')::uuid;
  v_horse_id := NULLIF(v_msg.payload->>'horse_id', '')::uuid;
  v_arena := COALESCE(NULLIF(v_msg.payload->>'arena', ''), 'Pista Principal');
  v_discipline := COALESCE(NULLIF(v_msg.payload->>'discipline', ''), 'Equitación');

  -- Validar que el profesor no tenga otra clase en el mismo horario
  SELECT EXISTS (
    SELECT 1 FROM public.lessons
    WHERE club_id = v_msg.club_id
      AND teacher_id = v_teacher_id
      AND status IN ('scheduled', 'in_progress')
      AND tstzrange(start_at, end_at) && tstzrange(v_start_at, v_end_at)
  ) INTO v_conflict_exists;

  IF v_conflict_exists THEN
    RAISE EXCEPTION 'El horario ya no está disponible para el profesor';
  END IF;

  -- Validar conflicto de caballo si fue asignado
  IF v_horse_id IS NOT NULL THEN
    SELECT EXISTS (
      SELECT 1 FROM public.lesson_participants lp
      JOIN public.lessons l ON l.id = lp.lesson_id
      WHERE l.club_id = v_msg.club_id
        AND lp.horse_id = v_horse_id
        AND l.status IN ('scheduled', 'in_progress')
        AND tstzrange(l.start_at, l.end_at) && tstzrange(v_start_at, v_end_at)
    ) INTO v_conflict_exists;

    IF v_conflict_exists THEN
      RAISE EXCEPTION 'El caballo asignado ya tiene otra clase en ese horario';
    END IF;
  END IF;

  -- Crear la clase en el calendario
  INSERT INTO public.lessons (club_id, teacher_id, arena, discipline, start_at, end_at, status, created_by)
  VALUES (v_msg.club_id, v_teacher_id, v_arena, v_discipline, v_start_at, v_end_at, 'scheduled', v_user_id)
  RETURNING id INTO v_lesson_id;

  INSERT INTO public.lesson_participants (club_id, lesson_id, student_id, horse_id, student_confirmed, is_makeup)
  VALUES (
    v_msg.club_id,
    v_lesson_id,
    v_student_id,
    v_horse_id,
    true,
    COALESCE((v_msg.payload->>'is_makeup')::boolean, false)
  );

  -- Marcar la tarjeta como aceptada y guardar el lesson_id
  UPDATE public.messages
  SET payload = v_msg.payload || jsonb_build_object('status', 'accepted', 'lesson_id', v_lesson_id, 'accepted_at', now())
  WHERE id = p_message_id;

  -- Enviar mensaje automático de confirmación en el mismo chat
  INSERT INTO public.messages (club_id, conversation_id, sender_id, type, body, payload)
  VALUES (
    v_msg.club_id,
    v_msg.conversation_id,
    v_user_id,
    'class_confirmation',
    'Clase confirmada y agendada en el calendario',
    jsonb_build_object(
      'lesson_id', v_lesson_id,
      'start_at', v_start_at,
      'end_at', v_end_at,
      'arena', v_arena,
      'discipline', v_discipline,
      'status', 'confirmed'
    )
  );

  RETURN v_lesson_id;
END;
$$;

-- 5. Registrar asistencia con descuento idempotente de clase
CREATE OR REPLACE FUNCTION public.record_lesson_attendance(
  p_lesson_id uuid,
  p_student_id uuid,
  p_attendance public.attendance_status,
  p_notes text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_lp record;
  v_club_rules jsonb;
  v_should_deduct boolean := false;
  v_sub record;
BEGIN
  SELECT lp.*, l.club_id
  INTO v_lp
  FROM public.lesson_participants lp
  JOIN public.lessons l ON l.id = lp.lesson_id
  WHERE lp.lesson_id = p_lesson_id AND lp.student_id = p_student_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Participante no encontrado en la clase';
  END IF;

  IF NOT public.is_club_staff(v_lp.club_id) THEN
    RAISE EXCEPTION 'Solo profesores o administradores pueden registrar asistencia';
  END IF;

  SELECT rules INTO v_club_rules FROM public.clubs WHERE id = v_lp.club_id;

  v_should_deduct := (
    p_attendance = 'present'
    OR (p_attendance = 'absent' AND COALESCE((v_club_rules->>'charge_no_show')::boolean, true))
  );

  UPDATE public.lesson_participants
  SET
    attendance = p_attendance,
    teacher_notes = COALESCE(p_notes, teacher_notes),
    session_deducted = CASE WHEN v_should_deduct THEN true ELSE session_deducted END
  WHERE id = v_lp.id;

  -- Descuento idempotente: solo si no se había descontado antes
  IF v_should_deduct AND NOT v_lp.session_deducted THEN
    SELECT * INTO v_sub
    FROM public.student_subscriptions
    WHERE club_id = v_lp.club_id AND student_id = p_student_id AND status = 'active'
    ORDER BY expires_at ASC
    LIMIT 1
    FOR UPDATE;

    IF FOUND THEN
      IF v_lp.is_makeup AND v_sub.makeup_credits > 0 THEN
        UPDATE public.student_subscriptions
        SET makeup_credits = makeup_credits - 1
        WHERE id = v_sub.id;

        INSERT INTO public.account_movements (club_id, student_id, movement_type, sessions_delta, concept, reference_id, created_by)
        VALUES (v_lp.club_id, p_student_id, 'makeup_used', -1, 'Uso de recuperación en clase', p_lesson_id, v_user_id);
      ELSE
        UPDATE public.student_subscriptions
        SET
          sessions_used = sessions_used + 1,
          status = CASE WHEN sessions_used + 1 >= sessions_total THEN 'exhausted' ELSE status END
        WHERE id = v_sub.id;

        INSERT INTO public.account_movements (club_id, student_id, movement_type, sessions_delta, concept, reference_id, created_by)
        VALUES (v_lp.club_id, p_student_id, 'lesson_deduction', -1, 'Asistencia registrada a clase', p_lesson_id, v_user_id);
      END IF;
    END IF;
  END IF;

  -- Si es ausente justificado y el club permite recuperación, otorgar crédito
  IF p_attendance = 'excused' AND COALESCE((v_club_rules->>'allow_makeup_on_excused')::boolean, true) THEN
    UPDATE public.student_subscriptions
    SET makeup_credits = makeup_credits + 1
    WHERE club_id = v_lp.club_id AND student_id = p_student_id AND status = 'active';
  END IF;

  -- Marcar clase como completada si todos los participantes tienen asistencia distinta de pending
  IF NOT EXISTS (
    SELECT 1 FROM public.lesson_participants
    WHERE lesson_id = p_lesson_id AND attendance = 'pending'
  ) THEN
    UPDATE public.lessons SET status = 'completed', updated_at = now() WHERE id = p_lesson_id;
  END IF;
END;
$$;

-- 6. Aprobar o rechazar comprobante de pago (CLP)
CREATE OR REPLACE FUNCTION public.review_payment_receipt(
  p_payment_id uuid,
  p_approved boolean,
  p_paid_amount_clp integer DEFAULT NULL,
  p_notes text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_pay record;
  v_final_paid integer;
  v_new_status public.payment_status;
BEGIN
  SELECT * INTO v_pay FROM public.payments WHERE id = p_payment_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Pago no encontrado';
  END IF;

  IF NOT public.is_club_staff(v_pay.club_id) THEN
    RAISE EXCEPTION 'Solo profesores o administradores pueden revisar pagos';
  END IF;

  IF p_approved THEN
    v_final_paid := COALESCE(p_paid_amount_clp, v_pay.amount_clp);
    v_new_status := CASE WHEN v_final_paid < v_pay.amount_clp THEN 'partial'::public.payment_status ELSE 'approved'::public.payment_status END;

    UPDATE public.payments
    SET
      status = v_new_status,
      paid_amount_clp = v_final_paid,
      notes = COALESCE(p_notes, notes),
      reviewed_by = v_user_id,
      reviewed_at = now()
    WHERE id = p_payment_id;

    INSERT INTO public.account_movements (club_id, student_id, movement_type, amount_clp_delta, concept, reference_id, created_by)
    VALUES (v_pay.club_id, v_pay.student_id, 'payment_approved', -v_final_paid, 'Pago aprobado: ' || v_pay.concept, p_payment_id, v_user_id);

    IF v_pay.subscription_id IS NOT NULL AND v_new_status = 'approved' THEN
      UPDATE public.student_subscriptions SET status = 'active' WHERE id = v_pay.subscription_id AND status = 'pending_payment';
    END IF;
  ELSE
    UPDATE public.payments
    SET
      status = 'rejected',
      notes = COALESCE(p_notes, notes),
      reviewed_by = v_user_id,
      reviewed_at = now()
    WHERE id = p_payment_id;
  END IF;

  INSERT INTO public.audit_logs (club_id, actor_id, action, entity_type, entity_id, metadata)
  VALUES (v_pay.club_id, v_user_id, CASE WHEN p_approved THEN 'payment_approved' ELSE 'payment_rejected' END, 'payments', p_payment_id, jsonb_build_object('amount_clp', v_pay.amount_clp));
END;
$$;
