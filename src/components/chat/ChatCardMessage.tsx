import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { DEMO_LESSONS, DEMO_MESSAGES, DEMO_STUDENTS } from '../../lib/demoData';
import { MessageRecord } from '../../types/v2';
import { formatCLP, formatDateTimeCL } from '../../lib/format';
import { Calendar, CheckCircle2, CreditCard, RefreshCw, AlertTriangle, XCircle } from 'lucide-react';

interface ChatCardMessageProps {
  message: MessageRecord;
  isOwn: boolean;
  onNavigateToPayments?: () => void;
}

export const ChatCardMessage: React.FC<ChatCardMessageProps> = ({
  message,
  isOwn,
  onNavigateToPayments,
}) => {
  const { isDemoMode, user } = useAuth();
  const qc = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const p = message.payload || {};
  const status = p.status || 'pending';

  const handleAcceptProposal = async () => {
    setError(null);
    setLoading(true);
    try {
      if (isDemoMode) {
        message.payload = { ...p, status: 'accepted' };
        DEMO_LESSONS.push({
          id: `les-demo-${Date.now()}`,
          club_id: message.club_id,
          teacher_id: p.teacher_id || 'demo-teacher-1',
          arena: p.arena || 'Pista Principal',
          discipline: p.discipline || 'Salto',
          start_at: p.start_at || new Date().toISOString(),
          end_at: p.end_at || new Date(Date.now() + 45 * 60000).toISOString(),
          is_group: false,
          max_capacity: 1,
          recurrence_group_id: null,
          status: 'scheduled',
          cancellation_reason: null,
          notes: null,
          participants: [
            {
              id: `lp-${Date.now()}`,
              club_id: message.club_id,
              lesson_id: `les-demo-${Date.now()}`,
              student_id: p.student_id || 'demo-stu-1',
              horse_id: p.horse_id || null,
              attendance: 'pending',
              session_deducted: false,
              is_makeup: Boolean(p.is_makeup),
              student_confirmed: true,
              teacher_notes: null,
              student: DEMO_STUDENTS[0],
            },
          ],
        });
        const list = DEMO_MESSAGES[message.conversation_id] || [];
        list.push({
          id: `msg-conf-${Date.now()}`,
          club_id: message.club_id,
          conversation_id: message.conversation_id,
          sender_id: user?.id || 'demo-student-user-1',
          type: 'class_confirmation',
          body: 'Clase confirmada y agendada en el calendario',
          payload: { ...p, status: 'confirmed' },
          attachment_path: null,
          created_at: new Date().toISOString(),
        });
        qc.invalidateQueries({ queryKey: ['messages', message.conversation_id] });
        qc.invalidateQueries({ queryKey: ['lessons'] });
        return;
      }
      const { error: rpcErr } = await supabase.rpc('accept_class_proposal_message', {
        p_message_id: message.id,
      });
      if (rpcErr) throw rpcErr;
      qc.invalidateQueries({ queryKey: ['messages', message.conversation_id] });
      qc.invalidateQueries({ queryKey: ['lessons'] });
    } catch (err: any) {
      setError(err.message || 'No se pudo agendar la clase');
    } finally {
      setLoading(false);
    }
  };

  const handleRejectProposal = async () => {
    setError(null);
    setLoading(true);
    try {
      if (isDemoMode) {
        message.payload = { ...p, status: 'rejected' };
        qc.invalidateQueries({ queryKey: ['messages', message.conversation_id] });
        return;
      }
      const { error: updErr } = await supabase
        .from('messages')
        .update({ payload: { ...p, status: 'rejected' } })
        .eq('id', message.id);
      if (updErr) throw updErr;
      qc.invalidateQueries({ queryKey: ['messages', message.conversation_id] });
    } catch (err: any) {
      setError(err.message || 'Error al rechazar');
    } finally {
      setLoading(false);
    }
  };

  if (message.type === 'class_proposal' || message.type === 'makeup_proposal') {
    const isMakeup = message.type === 'makeup_proposal' || p.is_makeup;
    return (
      <div className="bg-white border border-[#E9E0D5] rounded-2xl p-3.5 shadow-xs space-y-2.5 max-w-xs text-[#252020]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#650D1B] bg-[#650D1B]/10 px-2.5 py-0.5 rounded-full">
            {isMakeup ? <RefreshCw className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
            {isMakeup ? 'Propuesta de Recuperación' : 'Propuesta de Clase'}
          </span>
          {status === 'accepted' && (
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              Aceptada
            </span>
          )}
          {status === 'rejected' && (
            <span className="text-[10px] font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
              Rechazada
            </span>
          )}
        </div>

        <div className="space-y-1 text-xs">
          {p.start_at && <div className="font-extrabold text-sm">{formatDateTimeCL(p.start_at)}</div>}
          {p.discipline && <div className="text-[#5a3e2b]">Disciplina: {p.discipline}</div>}
          {p.arena && <div className="text-[#7a5c43]">Pista: {p.arena}</div>}
          {p.horse_name && <div className="text-[#7a5c43]">Caballo: {p.horse_name}</div>}
          {message.body && <p className="text-[#7a5c43] pt-1">{message.body}</p>}
        </div>

        {error && <p className="text-[11px] text-rose-600 font-medium">{error}</p>}

        {status === 'pending' && !isOwn && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              disabled={loading}
              onClick={handleRejectProposal}
              className="py-2 rounded-xl border border-[#E9E0D5] text-xs font-bold text-[#7a5c43] hover:bg-[#FAF8F4] disabled:opacity-50"
            >
              Rechazar
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handleAcceptProposal}
              className="py-2 rounded-xl bg-[#650D1B] text-white text-xs font-bold hover:bg-[#400810] disabled:opacity-50"
            >
              {loading ? 'Agendando...' : 'Aceptar'}
            </button>
          </div>
        )}
      </div>
    );
  }

  if (message.type === 'class_confirmation') {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 max-w-xs space-y-1.5 text-emerald-950">
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
          <CheckCircle2 className="w-4 h-4" />
          <span>Clase Confirmada</span>
        </div>
        {p.start_at && <div className="text-sm font-extrabold">{formatDateTimeCL(p.start_at)}</div>}
        <div className="text-xs text-emerald-800">
          {[p.discipline, p.arena].filter(Boolean).join(' · ')}
        </div>
      </div>
    );
  }

  if (message.type === 'payment_request' || message.type === 'monthly_due_notice') {
    const isDue = message.type === 'monthly_due_notice';
    return (
      <div className="bg-white border border-amber-200 rounded-2xl p-3.5 max-w-xs space-y-2.5 text-[#252020]">
        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
          <CreditCard className="w-4 h-4" />
          <span>{isDue ? 'Aviso de Mensualidad' : 'Solicitud de Pago'}</span>
        </div>
        <div className="space-y-0.5">
          {p.amount_clp !== undefined && (
            <div className="text-lg font-extrabold text-[#252020]">{formatCLP(p.amount_clp)}</div>
          )}
          <div className="text-xs text-[#5a3e2b] font-semibold">{p.concept || message.body}</div>
          {p.due_date && <div className="text-[11px] text-[#7a5c43]">Vence: {p.due_date}</div>}
        </div>
        {!isOwn && onNavigateToPayments && (
          <button
            type="button"
            onClick={onNavigateToPayments}
            className="w-full py-2 rounded-xl bg-[#252020] text-white text-xs font-bold hover:opacity-90"
          >
            Ver datos bancarios / Subir comprobante
          </button>
        )}
      </div>
    );
  }

  if (message.type === 'cancellation_notice') {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3.5 max-w-xs space-y-1.5 text-rose-950">
        <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
          {p.start_at ? <AlertTriangle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
          <span>Cancelación / Reprogramación</span>
        </div>
        {message.body && <p className="text-xs">{message.body}</p>}
        {p.reason && <p className="text-[11px] text-rose-800">Motivo: {p.reason}</p>}
      </div>
    );
  }

  return null;
};
