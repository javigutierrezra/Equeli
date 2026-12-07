import React, { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { DEMO_CONVERSATIONS, DEMO_MESSAGES } from '../../lib/demoData';
import { useConversations, useMessages, useStudents, useHorses } from '../../hooks/useEqueliData';
import { ChatCardMessage } from './ChatCardMessage';
import { MessageType } from '../../types/v2';
import { formatTimeCL } from '../../lib/format';
import {
  Search,
  Send,
  Plus,
  ArrowLeft,
  CheckCheck,
  Calendar,
  CreditCard,
  RefreshCw,
  AlertTriangle,
  Megaphone,
  MessageCircle,
  X,
} from 'lucide-react';

interface ChatModuleProps {
  onNavigateToPayments?: () => void;
}

export const ChatModule: React.FC<ChatModuleProps> = ({ onNavigateToPayments }) => {
  const { user, activeClub, isStaff, isDemoMode, profile } = useAuth();
  const qc = useQueryClient();

  const { data: conversations = [], isLoading: loadingConvs } = useConversations();
  const { data: students = [] } = useStudents();
  const { data: horses = [] } = useHorses();

  const [selectedConvId, setSelectedConvId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  // Modal de acción rápida para enviar tarjetas desde el chat
  const [cardModalType, setCardModalType] = useState<MessageType | null>(null);
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [announcementText, setAnnouncementText] = useState('');

  // Campos para tarjeta de propuesta / pago / cancelación
  const [cardDate, setCardDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [cardTime, setCardTime] = useState('10:00');
  const [cardDiscipline, setCardDiscipline] = useState('Salto');
  const [cardHorseId, setCardHorseId] = useState('');
  const [cardAmount, setCardAmount] = useState('120000');
  const [cardConcept, setCardConcept] = useState('Mensualidad Plan 4 Clases');
  const [cardReason, setCardReason] = useState('');

  const { data: messages = [] } = useMessages(selectedConvId);

  const selectedConv = useMemo(
    () => conversations.find((c) => c.id === selectedConvId) || null,
    [conversations, selectedConvId]
  );

  const getConversationTitle = (conv: typeof conversations[number]) => {
    if (conv.type === 'announcement') return conv.title || 'Comunicados del Centro';
    if (conv.title) return conv.title;
    const other = conv.participants?.find((p) => p.user_id !== user?.id);
    return other?.profile?.full_name || 'Conversación';
  };

  const filteredConvs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter((c) => getConversationTitle(c).toLowerCase().includes(q));
  }, [conversations, search]);

  const handleSendText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !selectedConvId || !activeClub || !user) return;
    const body = text.trim();
    setText('');
    setSending(true);
    try {
      if (isDemoMode) {
        const list = DEMO_MESSAGES[selectedConvId] || (DEMO_MESSAGES[selectedConvId] = []);
        list.push({
          id: `msg-demo-${Date.now()}`,
          club_id: activeClub.id,
          conversation_id: selectedConvId,
          sender_id: user.id,
          type: 'text',
          body,
          payload: {},
          attachment_path: null,
          created_at: new Date().toISOString(),
          sender: profile || undefined,
        });
        const conv = DEMO_CONVERSATIONS.find((c) => c.id === selectedConvId);
        if (conv) {
          conv.last_message_preview = body;
          conv.last_message_at = new Date().toISOString();
        }
        qc.invalidateQueries({ queryKey: ['messages', selectedConvId] });
        qc.invalidateQueries({ queryKey: ['conversations', activeClub.id] });
        return;
      }
      await supabase.from('messages').insert({
        club_id: activeClub.id,
        conversation_id: selectedConvId,
        sender_id: user.id,
        type: 'text',
        body,
      });
      qc.invalidateQueries({ queryKey: ['messages', selectedConvId] });
      qc.invalidateQueries({ queryKey: ['conversations', activeClub.id] });
    } finally {
      setSending(false);
    }
  };

  const handleSendInteractiveCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardModalType || !selectedConv || !activeClub || !user) return;

    const otherParticipant = selectedConv.participants?.find((p) => p.user_id !== user.id);
    const matchedStudent = students.find(
      (s) => s.user_id === otherParticipant?.user_id || s.guardian_user_id === otherParticipant?.user_id
    );

    let payload: Record<string, unknown> = { status: 'pending' };
    let body = '';

    if (cardModalType === 'class_proposal' || cardModalType === 'makeup_proposal') {
      const startIso = new Date(`${cardDate}T${cardTime}:00`).toISOString();
      const endIso = new Date(new Date(startIso).getTime() + 45 * 60 * 1000).toISOString();
      const horse = horses.find((h) => h.id === cardHorseId);
      payload = {
        status: 'pending',
        teacher_id: user.id,
        student_id: matchedStudent?.id || null,
        horse_id: cardHorseId || null,
        horse_name: horse?.name || null,
        start_at: startIso,
        end_at: endIso,
        arena: activeClub.arenas[0] || 'Pista Principal',
        discipline: cardDiscipline,
        is_makeup: cardModalType === 'makeup_proposal',
      };
      body = cardModalType === 'makeup_proposal' ? 'Te propongo este horario de recuperación:' : 'Te propongo esta clase:';
    } else if (cardModalType === 'payment_request' || cardModalType === 'monthly_due_notice') {
      payload = {
        status: 'pending',
        amount_clp: Number(cardAmount) || 0,
        concept: cardConcept,
        due_date: cardDate,
      };
      body = cardConcept;
    } else if (cardModalType === 'cancellation_notice') {
      payload = {
        status: 'confirmed',
        reason: cardReason,
      };
      body = `Aviso de cancelación / reprogramación para el ${cardDate} a las ${cardTime}`;
    }

    if (isDemoMode) {
      const list = DEMO_MESSAGES[selectedConv.id] || (DEMO_MESSAGES[selectedConv.id] = []);
      list.push({
        id: `msg-card-${Date.now()}`,
        club_id: activeClub.id,
        conversation_id: selectedConv.id,
        sender_id: user.id,
        type: cardModalType,
        body,
        payload,
        attachment_path: null,
        created_at: new Date().toISOString(),
        sender: profile || undefined,
      });
    } else {
      await supabase.from('messages').insert({
        club_id: activeClub.id,
        conversation_id: selectedConv.id,
        sender_id: user.id,
        type: cardModalType,
        body,
        payload,
      });
    }

    setCardModalType(null);
    setShowActionsMenu(false);
    qc.invalidateQueries({ queryKey: ['messages', selectedConv.id] });
    qc.invalidateQueries({ queryKey: ['conversations', activeClub.id] });
  };

  const handleSendAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText.trim() || !activeClub || !user) return;

    // Buscar o crear canal de comunicados
    let convId = conversations.find((c) => c.type === 'announcement')?.id;
    if (!convId) {
      const { data: newConv } = await supabase
        .from('conversations')
        .insert({
          club_id: activeClub.id,
          type: 'announcement',
          title: 'Comunicados del Centro',
          created_by: user.id,
        })
        .select('id')
        .single();
      convId = newConv?.id;
      if (convId) {
        await supabase.from('conversation_participants').insert({
          conversation_id: convId,
          club_id: activeClub.id,
          user_id: user.id,
        });
      }
    }

    if (convId) {
      await supabase.from('messages').insert({
        club_id: activeClub.id,
        conversation_id: convId,
        sender_id: user.id,
        type: 'text',
        body: announcementText.trim(),
      });
      qc.invalidateQueries({ queryKey: ['conversations', activeClub.id] });
    }
    setAnnouncementText('');
    setShowAnnouncementModal(false);
  };

  // Vista de conversación abierta (móvil o panel derecho en escritorio)
  if (selectedConv) {
    const title = getConversationTitle(selectedConv);
    const otherUser = selectedConv.participants?.find((p) => p.user_id !== user?.id);

    return (
      <div className="flex flex-col h-[calc(100vh-8.5rem)] md:h-[calc(100vh-5rem)] bg-[#f4efe6] rounded-3xl border border-[#E9E0D5] overflow-hidden">
        {/* Header del Chat */}
        <div className="bg-white border-b border-[#E9E0D5] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSelectedConvId(null)}
              className="p-1.5 rounded-xl hover:bg-[#FAF8F4] text-[#252020]"
              aria-label="Volver a chats"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-9 h-9 rounded-full bg-[#650D1B] text-white flex items-center justify-center font-bold text-sm shrink-0">
              {title.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm text-[#252020] truncate">{title}</div>
              <div className="text-[11px] text-[#7a5c43]">
                {selectedConv.type === 'announcement' ? 'Comunicados oficiales' : 'En línea · Equeli'}
              </div>
            </div>
          </div>
        </div>

        {/* Mensajes */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m) => {
            const isOwn = m.sender_id === user?.id;
            const isReadByOther =
              isOwn && otherUser && new Date(otherUser.last_read_at) >= new Date(m.created_at);
            const isCard = m.type !== 'text' && m.type !== 'image' && m.type !== 'file';

            return (
              <div key={m.id} className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}>
                {isCard ? (
                  <ChatCardMessage
                    message={m}
                    isOwn={isOwn}
                    onNavigateToPayments={onNavigateToPayments}
                  />
                ) : (
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm shadow-xs ${
                      isOwn
                        ? 'bg-[#650D1B] text-white rounded-br-sm'
                        : 'bg-white text-[#252020] border border-[#E9E0D5] rounded-bl-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{m.body}</p>
                    <div
                      className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                        isOwn ? 'text-white/75' : 'text-[#8a6e57]'
                      }`}
                    >
                      <span>{formatTimeCL(m.created_at)}</span>
                      {isOwn && (
                        <CheckCheck
                          className={`w-3.5 h-3.5 ${isReadByOther ? 'text-sky-300' : 'text-white/60'}`}
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Menú de tarjetas interactivas para profesor/admin */}
        {showActionsMenu && isStaff && (
          <div className="bg-white border-t border-[#E9E0D5] p-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setCardModalType('class_proposal')}
              className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#FAF8F4] hover:bg-[#E9E0D5]/40 text-xs font-bold text-[#252020]"
            >
              <Calendar className="w-4 h-4 text-[#650D1B]" />
              Propuesta de Clase
            </button>
            <button
              type="button"
              onClick={() => setCardModalType('makeup_proposal')}
              className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#FAF8F4] hover:bg-[#E9E0D5]/40 text-xs font-bold text-[#252020]"
            >
              <RefreshCw className="w-4 h-4 text-[#650D1B]" />
              Recuperación
            </button>
            <button
              type="button"
              onClick={() => setCardModalType('payment_request')}
              className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#FAF8F4] hover:bg-[#E9E0D5]/40 text-xs font-bold text-[#252020]"
            >
              <CreditCard className="w-4 h-4 text-amber-700" />
              Solicitud de Pago
            </button>
            <button
              type="button"
              onClick={() => setCardModalType('monthly_due_notice')}
              className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#FAF8F4] hover:bg-[#E9E0D5]/40 text-xs font-bold text-[#252020]"
            >
              <CreditCard className="w-4 h-4 text-rose-700" />
              Aviso Mensualidad
            </button>
            <button
              type="button"
              onClick={() => setCardModalType('cancellation_notice')}
              className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#FAF8F4] hover:bg-[#E9E0D5]/40 text-xs font-bold text-[#252020]"
            >
              <AlertTriangle className="w-4 h-4 text-rose-700" />
              Cancelación
            </button>
          </div>
        )}

        {/* Input de mensaje */}
        {(selectedConv.type !== 'announcement' || isStaff) && (
          <form onSubmit={handleSendText} className="bg-white border-t border-[#E9E0D5] p-2.5 flex items-center gap-2">
            {isStaff && selectedConv.type !== 'announcement' && (
              <button
                type="button"
                onClick={() => setShowActionsMenu((v) => !v)}
                className="p-2.5 rounded-full bg-[#FAF8F4] border border-[#E9E0D5] text-[#650D1B] hover:bg-[#E9E0D5]/40"
                aria-label="Enviar tarjeta administrativa"
              >
                <Plus className="w-5 h-5" />
              </button>
            )}
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Escribe un mensaje..."
              className="flex-1 px-4 py-2.5 rounded-full bg-[#FAF8F4] border border-[#E9E0D5] text-sm focus:outline-none focus:border-[#650D1B]"
            />
            <button
              type="submit"
              disabled={sending || !text.trim()}
              className="p-2.5 rounded-full bg-[#650D1B] text-white disabled:opacity-50"
              aria-label="Enviar"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        )}

        {/* Modal para configurar tarjeta */}
        {cardModalType && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-4">
            <form
              onSubmit={handleSendInteractiveCard}
              className="bg-white rounded-3xl p-5 w-full max-w-md space-y-4 border border-[#E9E0D5]"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-[#252020]">Enviar tarjeta al chat</h3>
                <button type="button" onClick={() => setCardModalType(null)}>
                  <X className="w-5 h-5 text-[#7a5c43]" />
                </button>
              </div>

              {(cardModalType === 'class_proposal' || cardModalType === 'makeup_proposal') && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold">Fecha</span>
                      <input
                        type="date"
                        required
                        value={cardDate}
                        onChange={(e) => setCardDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold">Hora</span>
                      <input
                        type="time"
                        required
                        value={cardTime}
                        onChange={(e) => setCardTime(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                      />
                    </label>
                  </div>
                  <label className="block space-y-1">
                    <span className="text-xs font-bold">Disciplina</span>
                    <input
                      type="text"
                      value={cardDiscipline}
                      onChange={(e) => setCardDiscipline(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                    />
                  </label>
                  {horses.length > 0 && (
                    <label className="block space-y-1">
                      <span className="text-xs font-bold">Caballo sugerido (opcional)</span>
                      <select
                        value={cardHorseId}
                        onChange={(e) => setCardHorseId(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                      >
                        <option value="">Por asignar</option>
                        {horses.map((h) => (
                          <option key={h.id} value={h.id}>
                            {h.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </>
              )}

              {(cardModalType === 'payment_request' || cardModalType === 'monthly_due_notice') && (
                <>
                  <label className="block space-y-1">
                    <span className="text-xs font-bold">Concepto</span>
                    <input
                      type="text"
                      required
                      value={cardConcept}
                      onChange={(e) => setCardConcept(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold">Monto (CLP)</span>
                      <input
                        type="number"
                        required
                        value={cardAmount}
                        onChange={(e) => setCardAmount(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold">Vencimiento</span>
                      <input
                        type="date"
                        required
                        value={cardDate}
                        onChange={(e) => setCardDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                      />
                    </label>
                  </div>
                </>
              )}

              {cardModalType === 'cancellation_notice' && (
                <label className="block space-y-1">
                  <span className="text-xs font-bold">Motivo de cancelación / reprogramación</span>
                  <textarea
                    required
                    value={cardReason}
                    onChange={(e) => setCardReason(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                  />
                </label>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-[#650D1B] text-white font-bold text-sm"
              >
                Enviar tarjeta al chat
              </button>
            </form>
          </div>
        )}
      </div>
    );
  }

  // Lista de conversaciones
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-extrabold text-[#252020]">Chats</h2>
        {isStaff && (
          <button
            type="button"
            onClick={() => setShowAnnouncementModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#650D1B] text-white text-xs font-bold"
          >
            <Megaphone className="w-3.5 h-3.5" />
            Comunicado
          </button>
        )}
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[#8a6e57] absolute left-3.5 top-3" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar conversación..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E9E0D5] text-sm focus:outline-none focus:border-[#650D1B]"
        />
      </div>

      {loadingConvs ? (
        <div className="p-8 text-center text-sm text-[#7a5c43]">Cargando conversaciones...</div>
      ) : filteredConvs.length === 0 ? (
        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-8 text-center space-y-2">
          <MessageCircle className="w-8 h-8 text-[#8a6e57] mx-auto" />
          <div className="font-bold text-[#252020] text-sm">Aún no tienes conversaciones</div>
          <p className="text-xs text-[#7a5c43]">
            Cuando un alumno se una con tu enlace de invitación, su chat aparecerá aquí automáticamente.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-[#E9E0D5] rounded-3xl divide-y divide-[#E9E0D5] overflow-hidden">
          {filteredConvs.map((conv) => {
            const title = getConversationTitle(conv);
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => setSelectedConvId(conv.id)}
                className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-[#FAF8F4] text-left transition"
              >
                <div className="w-11 h-11 rounded-full bg-[#650D1B] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {conv.type === 'announcement' ? (
                    <Megaphone className="w-5 h-5" />
                  ) : (
                    title.slice(0, 2).toUpperCase()
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#252020] truncate">{title}</span>
                    <span className="text-[11px] text-[#8a6e57] shrink-0">
                      {formatTimeCL(conv.last_message_at)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <span className="text-xs text-[#7a5c43] truncate">
                      {conv.last_message_preview || 'Sin mensajes aún'}
                    </span>
                    {(conv.unread_count || 0) > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#650D1B] text-white text-[10px] font-bold">
                        {conv.unread_count}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {showAnnouncementModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleSendAnnouncement}
            className="bg-white rounded-3xl p-5 w-full max-w-md space-y-4 border border-[#E9E0D5]"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#252020]">Nuevo Comunicado General</h3>
              <button type="button" onClick={() => setShowAnnouncementModal(false)}>
                <X className="w-5 h-5 text-[#7a5c43]" />
              </button>
            </div>
            <textarea
              required
              rows={4}
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              placeholder="Ej: Este sábado las pistas estarán disponibles desde las 09:00 hrs..."
              className="w-full p-3 rounded-2xl border border-[#E9E0D5] text-sm"
            />
            <button type="submit" className="w-full py-3 rounded-2xl bg-[#650D1B] text-white font-bold text-sm">
              Publicar comunicado
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
