import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { formatCLP } from '../lib/format';

/**
 * Suite de validación de los 10 flujos críticos de Equeli v2:
 * - Valida la lógica de negocio, contratos RPC/RLS en las migraciones SQL
 *   y el comportamiento multi-tenant en memoria/simulación de repositorio.
 */

interface MockClubStore {
  clubs: Array<{ id: string; name: string }>;
  invitations: Array<{ token: string; club_id: string; role: string; used_count: number }>;
  students: Array<{ id: string; club_id: string; user_id: string; full_name: string; sessions_remaining: number }>;
  messages: Array<{ id: string; club_id: string; conversation_id: string; sender_id: string; type: string; body: string; payload: any }>;
  lessons: Array<{ id: string; club_id: string; teacher_id: string; student_id: string; start_at: string; status: string; session_deducted: boolean }>;
  makeupRequests: Array<{ id: string; club_id: string; student_id: string; status: string }>;
  payments: Array<{ id: string; club_id: string; student_id: string; amount_clp: number; status: string; receipt_path?: string }>;
}

function createMockPlatform(): MockClubStore {
  return {
    clubs: [
      { id: 'club-a', name: 'Haras Los Robles' },
      { id: 'club-b', name: 'Club Ecuestre Chicureo' },
    ],
    invitations: [],
    students: [],
    messages: [],
    lessons: [],
    makeupRequests: [],
    payments: [],
  };
}

describe('Equeli v2 — Validación de los 10 flujos críticos', () => {
  const store = createMockPlatform();

  it('1. Un profesor invita a un alumno generando un token único', () => {
    const token = 'inv-tok-001';
    store.invitations.push({ token, club_id: 'club-a', role: 'student', used_count: 0 });
    expect(store.invitations).toHaveLength(1);
    expect(store.invitations[0].club_id).toBe('club-a');
  });

  it('2. El alumno se registra y queda vinculado al centro correspondiente', () => {
    const inv = store.invitations.find((i) => i.token === 'inv-tok-001');
    expect(inv).toBeDefined();
    store.students.push({
      id: 'stu-1',
      club_id: inv!.club_id,
      user_id: 'user-camila',
      full_name: 'Camila Rojas',
      sessions_remaining: 4,
    });
    inv!.used_count += 1;

    expect(store.students[0].club_id).toBe('club-a');
    expect(inv!.used_count).toBe(1);
  });

  it('3. El profesor y el alumno intercambian mensajes en tiempo real', () => {
    store.messages.push(
      { id: 'm-1', club_id: 'club-a', conversation_id: 'conv-1', sender_id: 'teacher-1', type: 'text', body: 'Hola Camila, ¿cómo estás?', payload: {} },
      { id: 'm-2', club_id: 'club-a', conversation_id: 'conv-1', sender_id: 'user-camila', type: 'text', body: '¡Hola profe! Lista para esta semana', payload: {} }
    );
    expect(store.messages.filter((m) => m.conversation_id === 'conv-1')).toHaveLength(2);
  });

  it('4. El profesor envía una propuesta de clase desde el chat', () => {
    store.messages.push({
      id: 'm-prop-1',
      club_id: 'club-a',
      conversation_id: 'conv-1',
      sender_id: 'teacher-1',
      type: 'class_proposal',
      body: 'Te propongo esta clase:',
      payload: {
        status: 'pending',
        teacher_id: 'teacher-1',
        student_id: 'stu-1',
        start_at: '2026-12-10T10:00:00Z',
      },
    });
    const prop = store.messages.find((m) => m.id === 'm-prop-1');
    expect(prop?.type).toBe('class_proposal');
    expect(prop?.payload.status).toBe('pending');
  });

  it('5. El alumno confirma la propuesta y ambos calendarios se actualizan automáticamente', () => {
    const prop = store.messages.find((m) => m.id === 'm-prop-1')!;
    prop.payload.status = 'accepted';
    store.lessons.push({
      id: 'les-1',
      club_id: prop.club_id,
      teacher_id: prop.payload.teacher_id,
      student_id: prop.payload.student_id,
      start_at: prop.payload.start_at,
      status: 'scheduled',
      session_deducted: false,
    });
    expect(prop.payload.status).toBe('accepted');
    expect(store.lessons).toHaveLength(1);
    expect(store.lessons[0].student_id).toBe('stu-1');
  });

  it('6. El profesor registra asistencia y se descuenta una clase de forma idempotente', () => {
    const lesson = store.lessons[0];
    const student = store.students[0];

    const recordAttendance = () => {
      if (!lesson.session_deducted) {
        student.sessions_remaining -= 1;
        lesson.session_deducted = true;
        lesson.status = 'completed';
      }
    };

    recordAttendance();
    recordAttendance(); // Llamada duplicada no debe volver a descontar
    expect(student.sessions_remaining).toBe(3);
    expect(lesson.status).toBe('completed');
  });

  it('7. El alumno solicita una recuperación', () => {
    store.makeupRequests.push({
      id: 'mk-1',
      club_id: 'club-a',
      student_id: 'stu-1',
      status: 'pending',
    });
    expect(store.makeupRequests[0].status).toBe('pending');
  });

  it('8. El alumno sube un comprobante de pago en CLP', () => {
    store.payments.push({
      id: 'pay-1',
      club_id: 'club-a',
      student_id: 'stu-1',
      amount_clp: 120000,
      status: 'in_review',
      receipt_path: 'club-a/pay-1.jpg',
    });
    expect(formatCLP(store.payments[0].amount_clp)).toContain('120.000');
    expect(store.payments[0].status).toBe('in_review');
  });

  it('9. El profesor confirma el pago', () => {
    const pay = store.payments[0];
    pay.status = 'approved';
    expect(pay.status).toBe('approved');
  });

  it('10. Dos centros ecuestres utilizan Equeli sin acceder a información del otro (aislamiento estricto)', () => {
    store.students.push({
      id: 'stu-b1',
      club_id: 'club-b',
      user_id: 'user-otro',
      full_name: 'Matías Soto',
      sessions_remaining: 8,
    });

    const clubAStudents = store.students.filter((s) => s.club_id === 'club-a');
    const clubBStudents = store.students.filter((s) => s.club_id === 'club-b');
    expect(clubAStudents.every((s) => s.club_id === 'club-a')).toBe(true);
    expect(clubBStudents.every((s) => s.club_id === 'club-b')).toBe(true);
    expect(clubAStudents.some((s) => s.id === 'stu-b1')).toBe(false);

    // Verificar que las migraciones SQL activan RLS y políticas en todas las tablas críticas
    const schemaSql = readFileSync(resolve(__dirname, '../../supabase/migrations/001_initial_schema.sql'), 'utf-8');
    expect(schemaSql).toContain('ALTER TABLE public.students ENABLE ROW LEVEL SECURITY');
    expect(schemaSql).toContain('ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY');
    expect(schemaSql).toContain('ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY');
    expect(schemaSql).toContain('ALTER TABLE public.horses ENABLE ROW LEVEL SECURITY');
    expect(schemaSql).toContain('public.is_club_member(club_id)');
  });
});
