-- ============================================================================
-- EQUELI v2 — Buckets Privados y Políticas de Storage
-- ============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES
  ('receipts', 'receipts', false),
  ('chat-attachments', 'chat-attachments', false),
  ('horses', 'horses', false)
ON CONFLICT (id) DO NOTHING;

-- Estructura de rutas: <club_id>/<archivo>
-- Comprobantes: lectura/subida solo miembros del mismo centro
CREATE POLICY receipts_select ON storage.objects FOR SELECT USING (
  bucket_id = 'receipts'
  AND public.is_club_member((storage.foldername(name))[1]::uuid)
);

CREATE POLICY receipts_insert ON storage.objects FOR INSERT WITH CHECK (
  bucket_id = 'receipts'
  AND public.is_club_member((storage.foldername(name))[1]::uuid)
);

-- Adjuntos de chat: solo miembros del centro
CREATE POLICY chat_attachments_select ON storage.objects FOR SELECT USING (
  bucket_id = 'chat-attachments'
  AND public.is_club_member((storage.foldername(name))[1]::uuid)
);

CREATE POLICY chat_attachments_insert ON storage.objects FOR INSERT WITH CHECK (
  bucket_id = 'chat-attachments'
  AND public.is_club_member((storage.foldername(name))[1]::uuid)
);

-- Fotos de caballos: solo staff del centro
CREATE POLICY horses_photos_staff ON storage.objects FOR ALL USING (
  bucket_id = 'horses'
  AND public.is_club_staff((storage.foldername(name))[1]::uuid)
);
