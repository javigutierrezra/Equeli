import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  useConversations,
  useLessons,
  useMakeupRequests,
  usePayments,
  useStudents,
  useStudentSubscriptions,
} from '../../hooks/useEqueliData';
import { formatCLP, formatDateTimeCL } from '../../lib/format';
import { Calendar, MessageCircle, CreditCard, RefreshCw, ArrowRight, Sparkles } from 'lucide-react';

interface RoleHomeViewProps {
  onGoToTab: (tab: string) => void;
}

export const RoleHomeView: React.FC<RoleHomeViewProps> = ({ onGoToTab }) => {
  const { activeClub, isStaff, profile } = useAuth();
  const { data: students = [] } = useStudents();
  const { data: lessons = [] } = useLessons();
  const { data: payments = [] } = usePayments();
  const { data: makeups = [] } = useMakeupRequests();
  const { data: conversations = [] } = useConversations();

  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const activeStudent = students.find((s) => s.id === selectedStudentId) || students[0] || null;
  const { data: subs = [] } = useStudentSubscriptions(activeStudent?.id);

  const unreadMessages = conversations.reduce((acc, c) => acc + (c.unread_count || 0), 0);
  const todayStr = new Date().toISOString().slice(0, 10);

  if (isStaff) {
    const todayLessons = lessons.filter(
      (l) => l.status === 'scheduled' && l.start_at.slice(0, 10) === todayStr
    );
    const pendingMakeups = makeups.filter((m) => m.status === 'pending').length;
    const pendingPayments = payments.filter((p) => p.status === 'pending' || p.status === 'in_review').length;
    const monthIncome = payments
      .filter((p) => p.status === 'approved' || p.status === 'partial')
      .reduce((sum, p) => sum + (p.paid_amount_clp || p.amount_clp), 0);

    return (
      <div className="space-y-4">
        <div>
          <p className="text-xs font-bold text-[#650D1B] uppercase tracking-wider">{activeClub?.name}</p>
          <h1 className="text-2xl font-extrabold text-[#252020]">
            Hola, {profile?.full_name?.split(' ')[0] || 'Profesor'}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onGoToTab('calendar')}
            className="bg-white border border-[#E9E0D5] rounded-3xl p-4 text-left space-y-1 hover:border-[#650D1B] transition"
          >
            <Calendar className="w-5 h-5 text-[#650D1B]" />
            <div className="text-2xl font-extrabold text-[#252020]">{todayLessons.length}</div>
            <div className="text-xs text-[#7a5c43] font-semibold">Clases de hoy</div>
          </button>

          <button
            type="button"
            onClick={() => onGoToTab('chats')}
            className="bg-white border border-[#E9E0D5] rounded-3xl p-4 text-left space-y-1 hover:border-[#650D1B] transition"
          >
            <MessageCircle className="w-5 h-5 text-[#650D1B]" />
            <div className="text-2xl font-extrabold text-[#252020]">{unreadMessages}</div>
            <div className="text-xs text-[#7a5c43] font-semibold">Mensajes pendientes</div>
          </button>

          <button
            type="button"
            onClick={() => onGoToTab('calendar')}
            className="bg-white border border-[#E9E0D5] rounded-3xl p-4 text-left space-y-1 hover:border-[#650D1B] transition"
          >
            <RefreshCw className="w-5 h-5 text-amber-700" />
            <div className="text-2xl font-extrabold text-[#252020]">{pendingMakeups}</div>
            <div className="text-xs text-[#7a5c43] font-semibold">Recuperaciones</div>
          </button>

          <button
            type="button"
            onClick={() => onGoToTab('management')}
            className="bg-white border border-[#E9E0D5] rounded-3xl p-4 text-left space-y-1 hover:border-[#650D1B] transition"
          >
            <CreditCard className="w-5 h-5 text-[#650D1B]" />
            <div className="text-lg font-extrabold text-[#650D1B]">{formatCLP(monthIncome)}</div>
            <div className="text-xs text-[#7a5c43] font-semibold">
              Ingresos ({pendingPayments} por revisar)
            </div>
          </button>
        </div>

        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-sm text-[#252020]">Próximas clases de hoy</h2>
            <button type="button" onClick={() => onGoToTab('calendar')} className="text-xs font-bold text-[#650D1B]">
              Ver agenda
            </button>
          </div>
          {todayLessons.length === 0 ? (
            <p className="text-xs text-[#7a5c43]">No tienes clases agendadas para hoy.</p>
          ) : (
            <div className="space-y-2">
              {todayLessons.slice(0, 4).map((l) => (
                <div key={l.id} className="p-3 rounded-2xl bg-[#FAF8F4] flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-[#252020]">
                      {l.participants?.map((p) => p.student?.full_name).join(', ') || l.discipline}
                    </div>
                    <div className="text-[#7a5c43]">{formatDateTimeCL(l.start_at)} · {l.arena}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8a6e57]" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Vista Inicio del Alumno / Apoderado
  const activeSub = subs.find((s) => s.status === 'active') || subs[0];
  const remaining = activeSub ? Math.max(activeSub.sessions_total - activeSub.sessions_used, 0) : 0;
  const makeupCredits = activeSub?.makeup_credits || 0;
  const nextLesson = lessons.find(
    (l) =>
      l.status === 'scheduled' &&
      new Date(l.start_at) >= new Date() &&
      l.participants?.some((p) => p.student_id === activeStudent?.id)
  );
  const myPendingPayment = payments.find(
    (p) => p.student_id === activeStudent?.id && (p.status === 'pending' || p.status === 'in_review')
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-[#650D1B] uppercase tracking-wider">{activeClub?.name}</p>
          <h1 className="text-2xl font-extrabold text-[#252020]">
            Hola, {activeStudent?.full_name?.split(' ')[0] || profile?.full_name}
          </h1>
        </div>
        {students.length > 1 && (
          <select
            value={activeStudent?.id || ''}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#E9E0D5] bg-white text-xs font-bold"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>{s.full_name}</option>
            ))}
          </select>
        )}
      </div>

      {/* Próxima clase */}
      <div className="bg-[#650D1B] text-white rounded-3xl p-5 space-y-2 shadow-sm">
        <div className="text-xs font-bold uppercase tracking-wider text-white/80">Tu próxima clase</div>
        {nextLesson ? (
          <>
            <div className="text-xl font-extrabold">{formatDateTimeCL(nextLesson.start_at)}</div>
            <div className="text-xs text-white/90">
              {nextLesson.discipline} · {nextLesson.arena}
            </div>
          </>
        ) : (
          <div className="text-sm text-white/90">No tienes clases agendadas próximamente.</div>
        )}
      </div>

      {/* Clases disponibles, recuperaciones y mensualidad */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-1">
          <Sparkles className="w-4 h-4 text-[#650D1B]" />
          <div className="text-2xl font-extrabold text-[#252020]">{remaining}</div>
          <div className="text-xs text-[#7a5c43] font-semibold">Clases disponibles</div>
        </div>
        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-1">
          <RefreshCw className="w-4 h-4 text-amber-700" />
          <div className="text-2xl font-extrabold text-[#252020]">{makeupCredits}</div>
          <div className="text-xs text-[#7a5c43] font-semibold">Recuperaciones</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onGoToTab('payments')}
        className="w-full bg-white border border-[#E9E0D5] rounded-3xl p-4 flex items-center justify-between text-left"
      >
        <div>
          <div className="text-xs font-bold text-[#7a5c43]">Estado de mensualidad</div>
          <div className="text-base font-extrabold text-[#252020]">
            {myPendingPayment ? `${formatCLP(myPendingPayment.amount_clp)} pendiente` : 'Al día'}
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-[#650D1B]" />
      </button>

      <button
        type="button"
        onClick={() => onGoToTab('chats')}
        className="w-full bg-[#252020] text-white rounded-3xl p-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <MessageCircle className="w-5 h-5" />
          <div className="text-left">
            <div className="text-sm font-bold">Hablar con tu profesor</div>
            <div className="text-xs text-white/75">
              {unreadMessages > 0 ? `${unreadMessages} mensajes sin leer` : 'Coordina horarios y clases'}
            </div>
          </div>
        </div>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};
