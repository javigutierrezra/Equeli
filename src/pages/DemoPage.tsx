import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EqueliLogo } from '../components/common/EqueliLogo';
import { DemoState, loadDemoState, resetDemoState, saveDemoState } from '../lib/demoStore';
import { DEMO_STUDENT_PROFILE, DEMO_TEACHER_PROFILE } from '../lib/demoData';
import { formatCLP, formatDateTimeCL, formatTimeCL, PAYMENT_STATUS_LABELS } from '../lib/format';
import { AttendanceStatus, MessageType } from '../types/v2';
import {
  Home,
  MessageCircle,
  Calendar,
  Briefcase,
  CreditCard,
  User,
  RotateCcw,
  HelpCircle,
  Plus,
  Send,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Shield,
  ArrowLeft,
  X,
  Upload,
} from 'lucide-react';

export const DemoPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialRoleParam = searchParams.get('role');

  const [rolePicked, setRolePicked] = useState<'teacher' | 'student' | null>(
    initialRoleParam === 'teacher' || initialRoleParam === 'student' ? initialRoleParam : null
  );
  const [demoState, setDemoState] = useState<DemoState>(() => loadDemoState());
  const [activeTab, setActiveTab] = useState<string>('home');
  const [showGuide, setShowGuide] = useState<boolean>(false);

  // Chat states
  const [selectedConvId, setSelectedConvId] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [showCardPicker, setShowCardPicker] = useState(false);

  // Modales interactivos
  const [showNewStudent, setShowNewStudent] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentLevel, setNewStudentLevel] = useState('Iniciación');

  const [showNewLesson, setShowNewLesson] = useState(false);
  const [lessonStudentId, setLessonStudentId] = useState('demo-stu-1');
  const [lessonHorseId, setLessonHorseId] = useState('demo-horse-1');
  const [lessonDate, setLessonDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [lessonTime, setLessonTime] = useState('16:00');

  const [mgmtSection, setMgmtSection] = useState<'students' | 'horses' | 'plans' | 'payments'>('students');

  useEffect(() => {
    saveDemoState(demoState);
  }, [demoState]);

  const updateState = (updater: (prev: DemoState) => DemoState) => {
    setDemoState((prev) => updater(structuredClone(prev)));
  };

  const handleReset = () => {
    const fresh = resetDemoState();
    setDemoState(fresh);
    setSelectedConvId(null);
    setActiveTab('home');
  };

  // Pantalla de bienvenida para elegir perfil
  if (!rolePicked) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-center px-4 py-10">
        <div className="max-w-xl w-full mx-auto bg-white border border-[#E9E0D5] rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <EqueliLogo size="sm" />
            <Link to="/" className="text-xs font-semibold text-[#650D1B] hover:underline inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Volver al sitio
            </Link>
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF5DF] border border-[#E9E0D5] text-[11px] font-bold text-[#650D1B]">
              Modo demostración · Datos ficticios aislados
            </span>
            <h1 className="font-serif-heading text-3xl font-bold text-[#252020]">
              Elige cómo quieres explorar Equeli
            </h1>
            <p className="text-sm text-[#252020]/75">
              Sin registro ni contraseña. Puedes cambiar entre profesor y alumno en cualquier momento para ver cómo se sincronizan el chat, el calendario y los pagos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                setRolePicked('teacher');
                setShowGuide(true);
              }}
              className="p-5 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-left space-y-2 transition"
            >
              <div className="font-bold text-base">Explorar como profesor</div>
              <p className="text-xs text-[#FFF5DF]/85">
                Gestiona agenda, alumnos, caballos, propuestas por chat, asistencias y pagos en CLP.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setRolePicked('student');
                setShowGuide(true);
              }}
              className="p-5 rounded-2xl bg-[#FAF8F4] hover:bg-[#FFF5DF] border border-[#E9E0D5] text-[#252020] text-left space-y-2 transition"
            >
              <div className="font-bold text-base">Explorar como alumno</div>
              <p className="text-xs text-[#252020]/75">
                Revisa tus clases disponibles, acepta propuestas en el chat, pide recuperaciones y sube comprobantes.
              </p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isTeacher = rolePicked === 'teacher';
  const currentUserId = isTeacher ? DEMO_TEACHER_PROFILE.id : DEMO_STUDENT_PROFILE.id;
  const studentSub = demoState.subscriptions.find((s) => s.student_id === 'demo-stu-1') || demoState.subscriptions[0];
  const remainingClasses = studentSub ? Math.max(studentSub.sessions_total - studentSub.sessions_used, 0) : 0;

  const navItems = isTeacher
    ? [
        { id: 'home', label: 'Inicio', icon: Home },
        { id: 'chats', label: 'Chats', icon: MessageCircle },
        { id: 'calendar', label: 'Agenda', icon: Calendar },
        { id: 'management', label: 'Gestión', icon: Briefcase },
        { id: 'profile', label: 'Perfil', icon: User },
      ]
    : [
        { id: 'home', label: 'Inicio', icon: Home },
        { id: 'chats', label: 'Chats', icon: MessageCircle },
        { id: 'calendar', label: 'Calendario', icon: Calendar },
        { id: 'payments', label: 'Pagos', icon: CreditCard },
        { id: 'profile', label: 'Perfil', icon: User },
      ];

  // Acciones interactivas de la Demo
  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !selectedConvId) return;
    const text = chatInput.trim();
    setChatInput('');
    updateState((s) => {
      const list = s.messages[selectedConvId] || (s.messages[selectedConvId] = []);
      list.push({
        id: `demo-m-${Date.now()}`,
        club_id: s.club.id,
        conversation_id: selectedConvId,
        sender_id: currentUserId,
        type: 'text',
        body: text,
        payload: {},
        attachment_path: null,
        created_at: new Date().toISOString(),
      });
      const conv = s.conversations.find((c) => c.id === selectedConvId);
      if (conv) {
        conv.last_message_preview = text;
        conv.last_message_at = new Date().toISOString();
      }
      return s;
    });
  };

  const handleSendQuickProposal = (type: MessageType) => {
    if (!selectedConvId) return;
    const start = new Date();
    start.setDate(start.getDate() + 1);
    start.setHours(16, 0, 0, 0);
    const end = new Date(start.getTime() + 45 * 60000);

    updateState((s) => {
      const list = s.messages[selectedConvId] || (s.messages[selectedConvId] = []);
      if (type === 'class_proposal' || type === 'makeup_proposal') {
        list.push({
          id: `demo-card-${Date.now()}`,
          club_id: s.club.id,
          conversation_id: selectedConvId,
          sender_id: currentUserId,
          type,
          body: type === 'makeup_proposal' ? 'Recuperación sugerida:' : 'Propuesta de clase:',
          payload: {
            status: 'pending',
            teacher_id: DEMO_TEACHER_PROFILE.id,
            student_id: 'demo-stu-1',
            horse_name: 'Relámpago',
            start_at: start.toISOString(),
            end_at: end.toISOString(),
            arena: 'Pista Principal',
            discipline: 'Salto',
            is_makeup: type === 'makeup_proposal',
          },
          attachment_path: null,
          created_at: new Date().toISOString(),
        });
      } else if (type === 'payment_request') {
        list.push({
          id: `demo-card-${Date.now()}`,
          club_id: s.club.id,
          conversation_id: selectedConvId,
          sender_id: currentUserId,
          type: 'payment_request',
          body: 'Solicitud de mensualidad',
          payload: {
            status: 'pending',
            amount_clp: 220000,
            concept: 'Mensualidad Plan 8 Clases',
            due_date: new Date().toISOString().slice(0, 10),
          },
          attachment_path: null,
          created_at: new Date().toISOString(),
        });
      }
      return s;
    });
    setShowCardPicker(false);
  };

  const handleAcceptCard = (convId: string, msgId: string) => {
    updateState((s) => {
      const msg = (s.messages[convId] || []).find((m) => m.id === msgId);
      if (!msg) return s;
      msg.payload.status = 'accepted';
      const newLessonId = `les-demo-${Date.now()}`;
      s.lessons.unshift({
        id: newLessonId,
        club_id: s.club.id,
        teacher_id: DEMO_TEACHER_PROFILE.id,
        arena: msg.payload.arena || 'Pista Principal',
        discipline: msg.payload.discipline || 'Salto',
        start_at: msg.payload.start_at || new Date().toISOString(),
        end_at: msg.payload.end_at || new Date(Date.now() + 45 * 60000).toISOString(),
        is_group: false,
        max_capacity: 1,
        recurrence_group_id: null,
        status: 'scheduled',
        cancellation_reason: null,
        notes: null,
        participants: [
          {
            id: `lp-${Date.now()}`,
            club_id: s.club.id,
            lesson_id: newLessonId,
            student_id: 'demo-stu-1',
            horse_id: 'demo-horse-1',
            attendance: 'pending',
            session_deducted: false,
            is_makeup: Boolean(msg.payload.is_makeup),
            student_confirmed: true,
            teacher_notes: null,
            student: s.students[0],
            horse: s.horses[0],
          },
        ],
      });
      s.messages[convId].push({
        id: `demo-conf-${Date.now()}`,
        club_id: s.club.id,
        conversation_id: convId,
        sender_id: currentUserId,
        type: 'class_confirmation',
        body: 'Clase confirmada y agendada en el calendario',
        payload: { ...msg.payload, status: 'confirmed' },
        attachment_path: null,
        created_at: new Date().toISOString(),
      });
      return s;
    });
  };

  const handleAttendance = (lessonId: string, studentId: string, status: AttendanceStatus) => {
    updateState((s) => {
      const lesson = s.lessons.find((l) => l.id === lessonId);
      const part = lesson?.participants?.find((p) => p.student_id === studentId);
      if (!lesson || !part) return s;
      part.attendance = status;
      if ((status === 'present' || status === 'absent') && !part.session_deducted) {
        part.session_deducted = true;
        const sub = s.subscriptions.find((sb) => sb.student_id === studentId);
        if (sub) sub.sessions_used += 1;
      }
      lesson.status = 'completed';
      return s;
    });
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    updateState((s) => {
      s.students.push({
        id: `demo-stu-${Date.now()}`,
        club_id: s.club.id,
        user_id: null,
        guardian_user_id: null,
        full_name: newStudentName.trim(),
        email: null,
        phone: null,
        birth_date: null,
        level: newStudentLevel,
        assigned_teacher_id: DEMO_TEACHER_PROFILE.id,
        objective: 'Alumno creado en demostración',
        notes: null,
        status: 'active',
      });
      return s;
    });
    setNewStudentName('');
    setShowNewStudent(false);
  };

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    const start = new Date(`${lessonDate}T${lessonTime}:00`);
    const end = new Date(start.getTime() + 45 * 60000);
    updateState((s) => {
      const stu = s.students.find((x) => x.id === lessonStudentId) || s.students[0];
      const hor = s.horses.find((x) => x.id === lessonHorseId);
      const id = `les-demo-${Date.now()}`;
      s.lessons.unshift({
        id,
        club_id: s.club.id,
        teacher_id: DEMO_TEACHER_PROFILE.id,
        arena: s.club.arenas[0],
        discipline: 'Salto',
        start_at: start.toISOString(),
        end_at: end.toISOString(),
        is_group: false,
        max_capacity: 1,
        recurrence_group_id: null,
        status: 'scheduled',
        cancellation_reason: null,
        notes: null,
        participants: [
          {
            id: `lp-${Date.now()}`,
            club_id: s.club.id,
            lesson_id: id,
            student_id: stu.id,
            horse_id: hor?.id || null,
            attendance: 'pending',
            session_deducted: false,
            is_makeup: false,
            student_confirmed: true,
            teacher_notes: null,
            student: stu,
            horse: hor,
          },
        ],
      });
      return s;
    });
    setShowNewLesson(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#252020] flex flex-col">
      {/* Banner permanente de Modo Demostración */}
      <div className="bg-[#400810] text-[#FFF5DF] px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold">
          <span className="px-2 py-0.5 rounded-full bg-[#650D1B] text-[10px] uppercase tracking-wider">
            Modo demostración
          </span>
          <span className="hidden sm:inline text-[#FFF5DF]/80">
            Datos ficticios · Club Ecuestre Los Robles
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setRolePicked(isTeacher ? 'student' : 'teacher');
              setActiveTab('home');
              setSelectedConvId(null);
            }}
            className="px-2.5 py-1 rounded-lg bg-[#FFF5DF] text-[#400810] font-bold"
          >
            Cambiar a {isTeacher ? 'Alumno' : 'Profesor'}
          </button>
          <button
            type="button"
            onClick={() => setShowGuide(true)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#FFF5DF]/30"
          >
            <HelpCircle className="w-3.5 h-3.5" /> Guía
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#FFF5DF]/30"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restablecer
          </button>
          <Link
            to="/registro"
            className="px-2.5 py-1 rounded-lg bg-[#650D1B] border border-[#FFF5DF]/30 font-bold"
          >
            Crear centro real
          </Link>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Desktop */}
        <aside className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-[#E9E0D5] p-5 justify-between">
          <div className="space-y-6">
            <EqueliLogo size="sm" subtext={demoState.club.name} />
            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-sm font-bold transition ${
                      active ? 'bg-[#650D1B] text-[#FFF5DF]' : 'text-[#252020]/75 hover:bg-[#FAF8F4]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
          <Link to="/" className="text-xs font-bold text-[#650D1B] hover:underline">
            ← Volver a la web
          </Link>
        </aside>

        {/* Contenido */}
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-5 pb-24 md:pb-8 space-y-4">
          {activeTab === 'home' && (
            <div className="space-y-4">
              <div>
                <div className="text-xs font-bold text-[#650D1B] uppercase">{demoState.club.name}</div>
                <h1 className="font-serif-heading text-2xl font-bold">
                  Hola, {isTeacher ? 'Prof. Santiago Méndez' : 'Camila Rojas'}
                </h1>
              </div>

              {isTeacher ? (
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setActiveTab('calendar')} className="bg-white border border-[#E9E0D5] rounded-2xl p-4 text-left">
                    <div className="text-2xl font-extrabold">{demoState.lessons.filter((l) => l.status === 'scheduled').length}</div>
                    <div className="text-xs text-[#252020]/70 font-semibold">Clases programadas</div>
                  </button>
                  <button type="button" onClick={() => setActiveTab('chats')} className="bg-white border border-[#E9E0D5] rounded-2xl p-4 text-left">
                    <div className="text-2xl font-extrabold">{demoState.conversations.length}</div>
                    <div className="text-xs text-[#252020]/70 font-semibold">Conversaciones activas</div>
                  </button>
                  <button type="button" onClick={() => setActiveTab('calendar')} className="bg-white border border-[#E9E0D5] rounded-2xl p-4 text-left">
                    <div className="text-2xl font-extrabold">{demoState.makeups.filter((m) => m.status === 'pending').length}</div>
                    <div className="text-xs text-[#252020]/70 font-semibold">Recuperaciones</div>
                  </button>
                  <button type="button" onClick={() => setActiveTab('management')} className="bg-white border border-[#E9E0D5] rounded-2xl p-4 text-left">
                    <div className="text-lg font-extrabold text-[#650D1B]">
                      {formatCLP(demoState.payments.filter((p) => p.status === 'approved').reduce((a, b) => a + b.amount_clp, 0))}
                    </div>
                    <div className="text-xs text-[#252020]/70 font-semibold">Ingresos aprobados</div>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-[#650D1B] text-[#FFF5DF] rounded-3xl p-5 space-y-1">
                    <div className="text-xs font-bold uppercase text-[#FFF5DF]/80">Próxima clase</div>
                    {demoState.lessons.find((l) => l.status === 'scheduled') ? (
                      <>
                        <div className="text-lg font-extrabold">
                          {formatDateTimeCL(demoState.lessons.find((l) => l.status === 'scheduled')!.start_at)}
                        </div>
                        <div className="text-xs text-[#FFF5DF]/85">Salto · Pista Principal · Prof. Santiago</div>
                      </>
                    ) : (
                      <div className="text-sm">Sin clases pendientes</div>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-[#E9E0D5] rounded-2xl p-4">
                      <div className="text-2xl font-extrabold">{remainingClasses}</div>
                      <div className="text-xs text-[#252020]/70 font-semibold">Clases disponibles</div>
                    </div>
                    <div className="bg-white border border-[#E9E0D5] rounded-2xl p-4">
                      <div className="text-2xl font-extrabold">{studentSub?.makeup_credits || 0}</div>
                      <div className="text-xs text-[#252020]/70 font-semibold">Recuperaciones</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'chats' && (
            selectedConvId ? (
              <div className="bg-white border border-[#E9E0D5] rounded-3xl overflow-hidden flex flex-col h-[70vh]">
                <div className="px-4 py-3 border-b border-[#E9E0D5] flex items-center gap-3">
                  <button type="button" onClick={() => setSelectedConvId(null)}>
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div className="font-bold text-sm">
                    {isTeacher ? 'Camila Rojas' : 'Prof. Santiago Méndez'}
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F4]">
                  {(demoState.messages[selectedConvId] || []).map((m) => {
                    const isOwn = m.sender_id === currentUserId;
                    const isCard = m.type !== 'text';
                    if (isCard) {
                      return (
                        <div key={m.id} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                          <div className="bg-white border border-[#E9E0D5] rounded-2xl p-3.5 max-w-xs space-y-2 text-xs">
                            <div className="font-bold text-[#650D1B]">
                              {m.type === 'class_proposal' && 'Propuesta de clase'}
                              {m.type === 'makeup_proposal' && 'Propuesta de recuperación'}
                              {m.type === 'class_confirmation' && 'Clase confirmada'}
                              {m.type === 'payment_request' && 'Solicitud de pago'}
                              {m.type === 'monthly_due_notice' && 'Aviso de mensualidad'}
                            </div>
                            {m.payload.start_at && <div className="font-bold">{formatDateTimeCL(m.payload.start_at)}</div>}
                            {m.payload.amount_clp && <div className="font-bold text-base">{formatCLP(m.payload.amount_clp)}</div>}
                            <div>{m.body}</div>
                            {m.payload.status === 'accepted' && (
                              <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">Aceptada</span>
                            )}
                            {m.payload.status === 'pending' && !isOwn && (m.type === 'class_proposal' || m.type === 'makeup_proposal') && (
                              <button
                                type="button"
                                onClick={() => handleAcceptCard(selectedConvId, m.id)}
                                className="w-full py-2 rounded-xl bg-[#650D1B] text-[#FFF5DF] font-bold"
                              >
                                Aceptar y agendar
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    }
                    return (
                      <div key={m.id} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-sm ${isOwn ? 'bg-[#650D1B] text-[#FFF5DF]' : 'bg-white border border-[#E9E0D5]'}`}>
                          <div>{m.body}</div>
                          <div className="text-[10px] opacity-70 text-right mt-1">{formatTimeCL(m.created_at)}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {showCardPicker && isTeacher && (
                  <div className="p-2.5 border-t border-[#E9E0D5] flex flex-wrap gap-2 bg-white">
                    <button type="button" onClick={() => handleSendQuickProposal('class_proposal')} className="px-3 py-1.5 rounded-xl bg-[#FFF5DF] border border-[#E9E0D5] text-xs font-bold text-[#650D1B]">
                      + Propuesta de clase
                    </button>
                    <button type="button" onClick={() => handleSendQuickProposal('makeup_proposal')} className="px-3 py-1.5 rounded-xl bg-[#FFF5DF] border border-[#E9E0D5] text-xs font-bold text-[#650D1B]">
                      + Recuperación
                    </button>
                    <button type="button" onClick={() => handleSendQuickProposal('payment_request')} className="px-3 py-1.5 rounded-xl bg-[#FFF5DF] border border-[#E9E0D5] text-xs font-bold text-[#650D1B]">
                      + Solicitud de pago
                    </button>
                  </div>
                )}
                <form onSubmit={handleSendText} className="p-2.5 border-t border-[#E9E0D5] flex items-center gap-2 bg-white">
                  {isTeacher && (
                    <button type="button" onClick={() => setShowCardPicker((v) => !v)} className="p-2 rounded-full bg-[#FAF8F4] border border-[#E9E0D5] text-[#650D1B]">
                      <Plus className="w-5 h-5" />
                    </button>
                  )}
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Escribe un mensaje en la demo..."
                    className="flex-1 px-4 py-2 rounded-full bg-[#FAF8F4] border border-[#E9E0D5] text-sm"
                  />
                  <button type="submit" className="p-2 rounded-full bg-[#650D1B] text-[#FFF5DF]">
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-3">
                <h2 className="font-serif-heading text-xl font-bold">Chats de demostración</h2>
                <div className="bg-white border border-[#E9E0D5] rounded-3xl divide-y divide-[#E9E0D5] overflow-hidden">
                  {demoState.conversations.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedConvId(c.id)}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-[#FAF8F4]"
                    >
                      <div>
                        <div className="font-bold text-sm">{c.title || (isTeacher ? 'Camila Rojas' : 'Prof. Santiago Méndez')}</div>
                        <div className="text-xs text-[#252020]/70">{c.last_message_preview}</div>
                      </div>
                      <span className="text-[11px] text-[#650D1B] font-bold">Abrir</span>
                    </button>
                  ))}
                </div>
              </div>
            )
          )}

          {activeTab === 'calendar' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-heading text-xl font-bold">{isTeacher ? 'Agenda' : 'Calendario'}</h2>
                {isTeacher ? (
                  <button type="button" onClick={() => setShowNewLesson(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold">
                    <Plus className="w-4 h-4" /> Agendar clase
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      updateState((s) => {
                        s.makeups.unshift({
                          id: `mk-${Date.now()}`,
                          club_id: s.club.id,
                          student_id: 'demo-stu-1',
                          original_lesson_id: null,
                          requested_by: currentUserId,
                          preferred_dates: 'Viernes tarde',
                          reason: 'Solicitada desde demo',
                          status: 'pending',
                          scheduled_lesson_id: null,
                          created_at: new Date().toISOString(),
                          student: s.students[0],
                        });
                        return s;
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold"
                  >
                    <RefreshCw className="w-4 h-4" /> Solicitar recuperación
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {demoState.lessons.map((l) => (
                  <div key={l.id} className="bg-white border border-[#E9E0D5] rounded-2xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-sm">{formatDateTimeCL(l.start_at)}</div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF5DF] text-[#650D1B]">
                        {l.status === 'completed' ? 'Completada' : 'Programada'}
                      </span>
                    </div>
                    <div className="text-xs text-[#252020]/70">{l.discipline} · {l.arena}</div>
                    {l.participants?.map((p) => (
                      <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E9E0D5] text-xs">
                        <span>{p.student?.full_name} {p.horse ? `· ${p.horse.name}` : ''}</span>
                        {isTeacher && l.status === 'scheduled' && (
                          <div className="flex gap-1.5">
                            <button type="button" onClick={() => handleAttendance(l.id, p.student_id, 'present')} className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Asistió
                            </button>
                            <button type="button" onClick={() => handleAttendance(l.id, p.student_id, 'absent')} className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 font-bold inline-flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> Faltó
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'payments' || (activeTab === 'management' && mgmtSection === 'payments')) && (
            <div className="space-y-4">
              <h2 className="font-serif-heading text-xl font-bold">Pagos ficticios (CLP)</h2>
              <div className="space-y-3">
                {demoState.payments.map((pay) => {
                  const st = PAYMENT_STATUS_LABELS[pay.status] || PAYMENT_STATUS_LABELS.pending;
                  return (
                    <div key={pay.id} className="bg-white border border-[#E9E0D5] rounded-2xl p-4 space-y-2.5">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-xs font-bold text-[#650D1B]">{pay.student?.full_name}</div>
                          <div className="font-bold text-sm">{pay.concept}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-extrabold">{formatCLP(pay.amount_clp)}</div>
                          <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.color}`}>{st.label}</span>
                        </div>
                      </div>
                      {!isTeacher && pay.status === 'pending' && (
                        <button
                          type="button"
                          onClick={() => {
                            updateState((s) => {
                              const p = s.payments.find((x) => x.id === pay.id);
                              if (p) p.status = 'in_review';
                              return s;
                            });
                          }}
                          className="w-full py-2 rounded-xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                        >
                          <Upload className="w-3.5 h-3.5" /> Simular envío de comprobante
                        </button>
                      )}
                      {isTeacher && (pay.status === 'pending' || pay.status === 'in_review') && (
                        <button
                          type="button"
                          onClick={() => {
                            updateState((s) => {
                              const p = s.payments.find((x) => x.id === pay.id);
                              if (p) {
                                p.status = 'approved';
                                p.paid_amount_clp = p.amount_clp;
                              }
                              return s;
                            });
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold"
                        >
                          Aprobar pago ficticio
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'management' && isTeacher && (
            <div className="space-y-4">
              <div className="flex gap-2 overflow-x-auto">
                {(['students', 'horses', 'plans', 'payments'] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setMgmtSection(sec)}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-bold ${
                      mgmtSection === sec ? 'bg-[#650D1B] text-[#FFF5DF]' : 'bg-white border border-[#E9E0D5]'
                    }`}
                  >
                    {sec === 'students' ? 'Alumnos' : sec === 'horses' ? 'Caballos' : sec === 'plans' ? 'Planes' : 'Pagos'}
                  </button>
                ))}
              </div>

              {mgmtSection === 'students' && (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setShowNewStudent(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold"
                  >
                    <Plus className="w-4 h-4" /> Crear alumno ficticio
                  </button>
                  <div className="bg-white border border-[#E9E0D5] rounded-2xl divide-y divide-[#E9E0D5]">
                    {demoState.students.map((s) => (
                      <div key={s.id} className="p-3.5 flex items-center justify-between text-sm">
                        <div>
                          <div className="font-bold">{s.full_name}</div>
                          <div className="text-xs text-[#252020]/70">{s.level}</div>
                        </div>
                        <span className="text-xs font-bold text-[#650D1B]">Activo</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {mgmtSection === 'horses' && (
                <div className="grid sm:grid-cols-2 gap-3">
                  {demoState.horses.map((h) => (
                    <div key={h.id} className="bg-white border border-[#E9E0D5] rounded-2xl p-4 space-y-1">
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <Shield className="w-4 h-4 text-[#650D1B]" /> {h.name}
                      </div>
                      <div className="text-xs text-[#252020]/70">{h.age} años · {h.recommended_level} · Máx {h.max_daily_minutes} min/día</div>
                    </div>
                  ))}
                </div>
              )}

              {mgmtSection === 'plans' && (
                <div className="grid sm:grid-cols-2 gap-3">
                  {demoState.plans.map((p) => (
                    <div key={p.id} className="bg-white border border-[#E9E0D5] rounded-2xl p-4 space-y-1">
                      <div className="font-bold text-sm">{p.name}</div>
                      <div className="text-lg font-extrabold text-[#650D1B]">{formatCLP(p.price_clp)}</div>
                      <div className="text-xs text-[#252020]/70">{p.sessions_count} clases</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white border border-[#E9E0D5] rounded-3xl p-5 space-y-3">
              <div className="font-bold text-base">{isTeacher ? 'Prof. Santiago Méndez' : 'Camila Rojas'}</div>
              <div className="text-xs text-[#252020]/70">Perfil de demostración aislado · {demoState.club.name}</div>
              <Link
                to="/registro"
                className="inline-block px-4 py-2.5 rounded-2xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold"
              >
                Crear mi centro ecuestre real
              </Link>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Navigation Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E9E0D5] px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-bold ${
                active ? 'text-[#650D1B]' : 'text-[#252020]/60'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Modales Demo */}
      {showGuide && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 border border-[#E9E0D5]">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-heading text-xl font-bold">Guía rápida de la Demo</h3>
              <button type="button" onClick={() => setShowGuide(false)}><X className="w-5 h-5" /></button>
            </div>
            <ul className="text-xs text-[#252020]/80 space-y-2 list-disc pl-4">
              <li>En <strong>Chats</strong>, el profesor puede enviar propuestas de clase con el botón <strong>+</strong>.</li>
              <li>Cambia a <strong>Alumno</strong> arriba para aceptar la propuesta y ver cómo se agenda sola en el calendario.</li>
              <li>En <strong>Agenda</strong> puedes registrar asistencia y ver cómo se descuentan las clases restantes.</li>
              <li>Puedes restablecer los datos ficticios en cualquier momento.</li>
            </ul>
            <button type="button" onClick={() => setShowGuide(false)} className="w-full py-2.5 rounded-2xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold">
              Comenzar a explorar
            </button>
          </div>
        </div>
      )}

      {showNewStudent && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <form onSubmit={handleCreateStudent} className="bg-white rounded-3xl p-5 max-w-sm w-full space-y-3 border border-[#E9E0D5]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Nuevo alumno ficticio</h3>
              <button type="button" onClick={() => setShowNewStudent(false)}><X className="w-5 h-5" /></button>
            </div>
            <input type="text" required value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} placeholder="Nombre completo" className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm" />
            <select value={newStudentLevel} onChange={(e) => setNewStudentLevel(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm">
              <option>Iniciación</option>
              <option>Intermedio</option>
              <option>Avanzado</option>
            </select>
            <button type="submit" className="w-full py-2.5 rounded-2xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold">Guardar</button>
          </form>
        </div>
      )}

      {showNewLesson && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <form onSubmit={handleCreateLesson} className="bg-white rounded-3xl p-5 max-w-sm w-full space-y-3 border border-[#E9E0D5]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Agendar clase ficticia</h3>
              <button type="button" onClick={() => setShowNewLesson(false)}><X className="w-5 h-5" /></button>
            </div>
            <select value={lessonStudentId} onChange={(e) => setLessonStudentId(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm">
              {demoState.students.map((s) => <option key={s.id} value={s.id}>{s.full_name}</option>)}
            </select>
            <select value={lessonHorseId} onChange={(e) => setLessonHorseId(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm">
              {demoState.horses.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" value={lessonDate} onChange={(e) => setLessonDate(e.target.value)} className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm" />
              <input type="time" value={lessonTime} onChange={(e) => setLessonTime(e.target.value)} className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm" />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-2xl bg-[#650D1B] text-[#FFF5DF] text-xs font-bold">Agendar</button>
          </form>
        </div>
      )}
    </div>
  );
};
