import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Student } from '../../types/equeli';
import { DeactivateStudentModal } from '../modals/DeactivateStudentModal';
import {
  X,
  CreditCard,
  Plus,
  History,
  CheckCircle2,
  Calendar,
  AlertCircle,
  TrendingDown,
  Layers,
  MessageSquare,
  Clock,
  UserCheck,
  UserX,
  Phone,
  Mail,
  Edit3,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Ban
} from 'lucide-react';

interface StudentAccountModalProps {
  student: Student | null;
  isOpen: boolean;
  onClose: () => void;
}

export const StudentAccountModal: React.FC<StudentAccountModalProps> = ({
  student,
  isOpen,
  onClose
}) => {
  const {
    students,
    sessionPackages,
    accountMovements,
    lessons,
    invoices,
    purchasePackage,
    recordStudentPayment,
    addAccountAdjustment,
    updateStudent,
    logWhatsAppReminder,
    clubSettings,
    isAtCapacity,
    activeStudentsLimit,
    reactivateStudentWithAudit
  } = useEqueli();

  const [activeTab, setActiveTab] = useState<'attendance' | 'packages' | 'finance' | 'info'>('attendance');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [isDeactivateOpen, setIsDeactivateOpen] = useState(false);

  // Form states for new package
  const [packageName, setPackageName] = useState('Bono 8 Clases Intensivo');
  const [totalSessions, setTotalSessions] = useState(8);
  const [price, setPrice] = useState(240);
  const [expirationDate, setExpirationDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    return d.toISOString().split('T')[0];
  });
  const [isPaidImmediate, setIsPaidImmediate] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Transferencia Bancaria');

  // Form states for recording payment
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [recordMethod, setRecordMethod] = useState('Transferencia Bancaria');
  const [paymentConcept, setPaymentConcept] = useState('Abono de cuota / paquete pendiente');

  // Form states for manual adjustment
  const [adjAmount, setAdjAmount] = useState<number>(0);
  const [adjSessions, setAdjSessions] = useState<number>(0);
  const [adjReason, setAdjReason] = useState<string>('');

  // Administrative notes state
  const [adminNotes, setAdminNotes] = useState(student?.administrativeNotes || '');
  const [isEditingNotes, setIsEditingNotes] = useState(false);

  if (!isOpen || !student) return null;

  const currentStudent = students.find(s => s.id === student.id) || student;
  const symbol = clubSettings.rules?.currencySymbol || '$';
  const bankInstructions = clubSettings.rules?.bankPaymentInstructions || '';

  // 1. Calculations: Packages & Balances
  const studentPackages = sessionPackages.filter(p => p.studentId === currentStudent.id);
  const studentMovements = accountMovements.filter(m => m.studentId === currentStudent.id);
  const studentInvoices = invoices.filter(i => i.studentId === currentStudent.id || (Boolean(i.recipientName) && i.recipientName.includes(currentStudent.name)));
  
  const currentDebt = currentStudent.financialBalanceDue || 0;
  const availableSessions = currentStudent.sessionBalance || 0;
  const isUpToDate = currentDebt === 0;

  // 2. Calculations: Attendance & Lessons
  const studentLessons = lessons.filter(l =>
    l.studentId === currentStudent.id || (l.participants && l.participants.some(p => p.studentId === currentStudent.id))
  );

  const pastLessons = studentLessons
    .filter(l => l.status === 'Completada' || l.status === 'Cancelada')
    .sort((a, b) => new Date(`${b.date}T${b.startTime}`).getTime() - new Date(`${a.date}T${a.startTime}`).getTime());

  const upcomingLessons = studentLessons
    .filter(l => l.status === 'Programada' || l.status === 'En curso' || l.status === 'Reprogramada')
    .sort((a, b) => new Date(`${a.date}T${a.startTime}`).getTime() - new Date(`${b.date}T${b.startTime}`).getTime());

  const lastLesson = pastLessons.find(l => l.status === 'Completada') || pastLessons[0];
  const nextLesson = upcomingLessons[0];

  // Attendance metrics
  let totalAttended = 0;
  let totalNoShow = 0;
  let totalJustified = 0;

  studentLessons.forEach(l => {
    const participant = l.participants?.find(p => p.studentId === currentStudent.id);
    const att = participant ? participant.attendance : l.attendance;
    if (att === 'Asistió') totalAttended++;
    else if (att === 'AusenteInjustificado' || att === 'Ausente') totalNoShow++;
    else if (att === 'AusenteJustificado') totalJustified++;
  });

  const totalClassesBilled = studentPackages.reduce((sum, p) => sum + p.price, 0);
  const totalClassesPaid = studentPackages.reduce((sum, p) => sum + p.paidAmount, 0);

  // Handlers
  const handleToggleStatus = () => {
    const isCurrentlyActive = (currentStudent.status || 'Activo') === 'Activo';
    if (isCurrentlyActive) {
      setIsDeactivateOpen(true);
    } else {
      if (isAtCapacity) {
        setSuccessMsg(`No es posible reactivar al alumno: se alcanzó el límite de ${activeStudentsLimit} alumnos activos de tu plan. Consulta opciones de ampliación a Equeli Plus.`);
        setTimeout(() => setSuccessMsg(''), 6000);
        return;
      }
      const res = reactivateStudentWithAudit(currentStudent.id, 'Administrador');
      if (res.success) {
        setSuccessMsg(res.message);
        setTimeout(() => setSuccessMsg(''), 5000);
      }
    }
  };

  const handleSaveNotes = () => {
    updateStudent({
      ...currentStudent,
      administrativeNotes: adminNotes
    });
    setIsEditingNotes(false);
    setSuccessMsg('Observación administrativa guardada.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleBuyPackage = (e: React.FormEvent) => {
    e.preventDefault();
    const res = purchasePackage(
      currentStudent.id,
      packageName,
      Number(totalSessions),
      Number(price),
      expirationDate,
      isPaidImmediate,
      paymentMethod
    );

    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(''), 5000);
    }
  };

  const handleRecordPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentAmount <= 0) return;

    const res = recordStudentPayment(
      currentStudent.id,
      paymentAmount,
      recordMethod,
      paymentConcept
    );

    if (res.success) {
      setSuccessMsg(res.message);
      setPaymentAmount(0);
      setTimeout(() => setSuccessMsg(''), 5000);
    }
  };

  const handleAdjustmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjReason.trim()) return;

    addAccountAdjustment(currentStudent.id, Number(adjAmount), Number(adjSessions), adjReason);
    setSuccessMsg('Ajuste administrativo asentado en el libro mayor.');
    setAdjAmount(0);
    setAdjSessions(0);
    setAdjReason('');
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const handleSendWhatsAppReminder = () => {
    const rawPhone = currentStudent.guardianPhone.replace(/[^0-9]/g, '');
    const msg = `Hola ${currentStudent.guardianName || currentStudent.name}. Te compartimos un recordatorio del saldo pendiente de tus clases de equitación en ${clubSettings.clubName}.

📌 Monto adeudado: ${symbol}${currentDebt}
📋 Concepto: Clases de equitación / Abono de sesiones

🏦 Datos para transferir:
${bankInstructions}

Si ya realizaste el pago, puedes enviarnos el comprobante para actualizar la ficha de ${currentStudent.name}. ¡Muchas gracias!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${rawPhone}?text=${encoded}`, '_blank');

    logWhatsAppReminder({
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      phone: currentStudent.guardianPhone,
      period: 'Cobranza Ficha Alumno',
      amountDue: currentDebt,
      concepts: ['Saldo pendiente en ficha'],
      messageBody: msg,
      status: 'EnviadoWhatsApp',
      channel: 'ManualWhatsApp'
    });

    setSuccessMsg(`Se abrió WhatsApp y se registró el recordatorio de ${currentStudent.name} en la bitácora.`);
    setTimeout(() => setSuccessMsg(''), 6000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#2c1a0e]/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-5 sm:p-7 max-w-4xl w-full space-y-5 shadow-2xl my-6">
        
        {/* Header: Student Identity & Administrative Status */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#f0e8dc] pb-4">
          <div className="flex items-center space-x-4">
            <img
              src={currentStudent.photoUrl}
              alt={currentStudent.name}
              className="w-16 h-16 rounded-2xl object-cover border border-[#e8ded3] shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-black text-[#2c1a0e]">{currentStudent.name}</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c] font-bold">
                  Nivel {currentStudent.level}
                </span>
                <button
                  onClick={handleToggleStatus}
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border transition flex items-center space-x-1 ${
                    (currentStudent.status || 'Activo') === 'Activo'
                      ? 'bg-[#e8f5e9] text-[#1e5631] border-[#c8e6c9] hover:bg-[#c8e6c9]'
                      : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                  }`}
                  title="Clic para cambiar estado activo/inactivo"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    (currentStudent.status || 'Activo') === 'Activo' ? 'bg-[#1e5631]' : 'bg-gray-400'
                  }`} />
                  <span>Alumno {currentStudent.status || 'Activo'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#7a5c43] mt-1">
                <span>Tutor: <strong className="text-[#2c1a0e]">{currentStudent.guardianName}</strong></span>
                <a href={`tel:${currentStudent.guardianPhone}`} className="text-[#1e5631] hover:underline flex items-center space-x-1 font-semibold">
                  <Phone className="w-3 h-3" />
                  <span>{currentStudent.guardianPhone}</span>
                </a>
                <span className="text-[#5a3e2b] flex items-center space-x-1">
                  <Mail className="w-3 h-3" />
                  <span>{currentStudent.email}</span>
                </span>
                <span className="text-[11px] text-[#8a6e57]">
                  Matriculado: {currentStudent.enrollmentDate}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] hover:bg-[#ede5d8] transition self-start"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 5 IMMEDIATE IDENTIFIERS (As requested: 1. Clases que quedan, 2. Estado pagos, 3. Última clase, 4. Próxima clase, 5. Deuda) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
          
          {/* 1. Clases que le quedan */}
          <div className="p-3.5 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-0.5">
            <span className="text-[10px] font-bold text-[#8a6e57] uppercase block">1. Clases Disponibles</span>
            <div className="text-xl sm:text-2xl font-black text-[#1e5631]">
              {availableSessions}
            </div>
            <span className="text-[10px] text-[#7a5c43] block">
              {availableSessions > 0 ? '✓ Bono habilitado' : '⚠️ Sin bono activo'}
            </span>
          </div>

          {/* 2. Estado de Pagos */}
          <div className={`p-3.5 rounded-2xl border space-y-0.5 ${
            isUpToDate ? 'bg-[#e8f5e9] border-[#c8e6c9]' : 'bg-[#fff8f8] border-red-200'
          }`}>
            <span className={`text-[10px] font-black uppercase block ${
              isUpToDate ? 'text-[#1e5631]' : 'text-red-700'
            }`}>
              2. Estado de Pagos
            </span>
            <div className={`text-xl sm:text-2xl font-black ${
              isUpToDate ? 'text-[#1e5631]' : 'text-red-700'
            }`}>
              {isUpToDate ? 'Al día' : 'Pendiente'}
            </div>
            <span className="text-[10px] font-semibold block">
              {isUpToDate ? 'Sin pagos adeudados' : `${symbol}${currentDebt} por cobrar`}
            </span>
          </div>

          {/* 3. Última clase realizada */}
          <div className="p-3.5 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-0.5">
            <span className="text-[10px] font-bold text-[#8a6e57] uppercase block">3. Última Clase</span>
            <div className="text-xs font-black text-[#2c1a0e] mt-1 truncate">
              {lastLesson ? lastLesson.date : 'Sin registro'}
            </div>
            <span className="text-[10px] text-[#7a5c43] block truncate">
              {lastLesson ? `🐎 ${lastLesson.horseName}` : 'No registra sesiones'}
            </span>
          </div>

          {/* 4. Próxima clase programada */}
          <div className="p-3.5 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-0.5">
            <span className="text-[10px] font-bold text-[#8a6e57] uppercase block">4. Próxima Clase</span>
            <div className="text-xs font-black text-[#54331c] mt-1 truncate">
              {nextLesson ? `${nextLesson.date} ${nextLesson.startTime}` : 'No programada'}
            </div>
            <span className="text-[10px] text-[#1e5631] font-bold block truncate">
              {nextLesson ? `Pista: ${nextLesson.arena}` : 'Agenda disponible'}
            </span>
          </div>

          {/* 5. Situación / Alertas Pendientes */}
          <div className={`p-3.5 rounded-2xl border space-y-0.5 col-span-2 sm:col-span-1 ${
            currentDebt > 0 ? 'bg-[#fdf0d5] border-[#fae2b1]' : 'bg-[#faf7f2] border-[#e8ded3]'
          }`}>
            <span className="text-[10px] font-bold text-[#8a6e57] uppercase block">5. Alertas</span>
            <div className="text-xs font-black text-[#2c1a0e] mt-1">
              {currentDebt > 0 ? `Deuda ${symbol}${currentDebt}` : availableSessions === 0 ? 'Bono Agotado' : 'Todo en Orden'}
            </div>
            <span className="text-[10px] text-[#7a5c43] block">
              {currentDebt > 0 ? 'Cobro pendiente' : availableSessions === 0 ? 'Renovar paquete' : 'Al día'}
            </span>
          </div>

        </div>

        {/* DIRECT QUICK ACTIONS BAR */}
        <div className="p-3 bg-[#fcfaf7] border border-[#ebdccb] rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setActiveTab('finance');
                setPaymentAmount(currentDebt);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black transition flex items-center space-x-1.5 shadow-xs"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Registrar Cobro</span>
            </button>

            <button
              onClick={() => setActiveTab('packages')}
              className="px-3.5 py-1.5 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black transition flex items-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Adquirir Paquete</span>
            </button>

            <button
              onClick={() => setActiveTab('attendance')}
              className="px-3.5 py-1.5 rounded-xl bg-white border border-[#e8ded3] hover:bg-[#ede5d8] text-[#2c1a0e] font-bold transition flex items-center space-x-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#1e5631]" />
              <span>Ver Asistencias</span>
            </button>
          </div>

          {currentDebt > 0 && (
            <button
              onClick={handleSendWhatsAppReminder}
              className="px-3.5 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black transition flex items-center space-x-1.5 shadow-xs"
              title="Generar mensaje y abrir WhatsApp con la deuda"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Recordar Deuda por WhatsApp</span>
            </button>
          )}
        </div>

        {successMsg && (
          <div className="p-3.5 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#e8ded3] space-x-4 text-xs font-black">
          <button
            onClick={() => setActiveTab('attendance')}
            className={`pb-2.5 transition flex items-center space-x-1.5 border-b-2 ${
              activeTab === 'attendance'
                ? 'border-[#1e5631] text-[#1e5631]'
                : 'border-transparent text-[#7a5c43] hover:text-[#2c1a0e]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Asistencia & Clases ({studentLessons.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('packages')}
            className={`pb-2.5 transition flex items-center space-x-1.5 border-b-2 ${
              activeTab === 'packages'
                ? 'border-[#1e5631] text-[#1e5631]'
                : 'border-transparent text-[#7a5c43] hover:text-[#2c1a0e]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Paquetes & Clases Disponibles ({studentPackages.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('finance')}
            className={`pb-2.5 transition flex items-center space-x-1.5 border-b-2 ${
              activeTab === 'finance'
                ? 'border-[#1e5631] text-[#1e5631]'
                : 'border-transparent text-[#7a5c43] hover:text-[#2c1a0e]'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Estado Financiero & Pagos</span>
          </button>

          <button
            onClick={() => setActiveTab('info')}
            className={`pb-2.5 transition flex items-center space-x-1.5 border-b-2 ${
              activeTab === 'info'
                ? 'border-[#1e5631] text-[#1e5631]'
                : 'border-transparent text-[#7a5c43] hover:text-[#2c1a0e]'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Notas Administrativas</span>
          </button>
        </div>

        {/* TAB 1: ASISTENCIA Y CLASES */}
        {activeTab === 'attendance' && (
          <div className="space-y-4 text-xs">
            {/* Attendance Counters Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-[#faf7f2] rounded-2xl border border-[#e8ded3] flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-[#e8f5e9] text-[#1e5631] flex items-center justify-center font-black">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Asistencias</span>
                  <strong className="text-base text-[#1e5631]">{totalAttended}</strong>
                </div>
              </div>

              <div className="p-3 bg-[#faf7f2] rounded-2xl border border-[#e8ded3] flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-black">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Ausencias Justificadas</span>
                  <strong className="text-base text-blue-700">{totalJustified}</strong>
                </div>
              </div>

              <div className="p-3 bg-[#faf7f2] rounded-2xl border border-[#e8ded3] flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-red-50 text-red-700 flex items-center justify-center font-black">
                  <UserX className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Inasistencias (No-Show)</span>
                  <strong className="text-base text-red-700">{totalNoShow}</strong>
                </div>
              </div>

              <div className="p-3 bg-[#faf7f2] rounded-2xl border border-[#e8ded3] flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-[#ede3d5] text-[#54331c] flex items-center justify-center font-black">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Próximas Agendadas</span>
                  <strong className="text-base text-[#54331c]">{upcomingLessons.length}</strong>
                </div>
              </div>
            </div>

            {/* Upcoming Scheduled Lessons */}
            {upcomingLessons.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-black text-[#2c1a0e] uppercase tracking-wider flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1e5631]" />
                  <span>Próximas Clases Programadas:</span>
                </h4>
                <div className="space-y-2">
                  {upcomingLessons.map(l => (
                    <div key={l.id} className="p-3 bg-white rounded-xl border border-[#e8ded3] flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="font-mono font-bold text-[#54331c] bg-[#ede3d5] px-2 py-0.5 rounded-lg text-xs">
                          {l.date} · {l.startTime}
                        </span>
                        <div>
                          <strong className="text-xs text-[#2c1a0e] block">{l.discipline} ({l.durationMinutes} min)</strong>
                          <span className="text-[11px] text-[#7a5c43]">🐎 Caballo: {l.horseName} · Instructor: {l.teacherName} · {l.arena}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#fdf0d5] text-[#8a5300] border border-[#fae2b1]">
                        {l.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Past Classes Attendance History */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-[#2c1a0e] uppercase tracking-wider flex items-center space-x-1.5">
                <History className="w-3.5 h-3.5 text-[#54331c]" />
                <span>Historial de Clases Realizadas & Asistencia:</span>
              </h4>

              {pastLessons.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#faf7f2] border border-[#e8ded3] text-center text-[#7a5c43]">
                  No registra clases previas realizadas.
                </div>
              ) : (
                <div className="overflow-x-auto border border-[#e8ded3] rounded-2xl bg-white">
                  <table className="w-full text-left text-xs divide-y divide-[#f0e8dc]">
                    <thead className="bg-[#fbf9f4] text-[#7a5c43] font-bold text-[10px] uppercase">
                      <tr>
                        <th className="p-3">Fecha & Hora</th>
                        <th className="p-3">Disciplina & Pista</th>
                        <th className="p-3">Caballo</th>
                        <th className="p-3">Instructor</th>
                        <th className="p-3 text-center">Asistencia</th>
                        <th className="p-3 text-center">Bono Descontado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f0e8dc]">
                      {pastLessons.map(l => {
                        const p = l.participants?.find(part => part.studentId === student.id);
                        const att = p ? p.attendance : l.attendance;
                        const isDeducted = p ? p.sessionDeducted : l.status === 'Completada';

                        return (
                          <tr key={l.id} className="hover:bg-[#faf7f2]/80 transition">
                            <td className="p-3 font-mono text-[11px] text-[#5a3e2b] whitespace-nowrap">
                              {l.date} {l.startTime}
                            </td>
                            <td className="p-3 text-[#2c1a0e]">
                              <strong className="block">{l.discipline}</strong>
                              <span className="text-[10px] text-[#7a5c43]">{l.arena}</span>
                            </td>
                            <td className="p-3 text-[#1e5631] font-bold">
                              {p ? p.horseName : l.horseName}
                            </td>
                            <td className="p-3 text-[#7a5c43]">
                              {l.teacherName}
                            </td>
                            <td className="p-3 text-center whitespace-nowrap">
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                att === 'Asistió'
                                  ? 'bg-[#e8f5e9] text-[#1e5631]'
                                  : att === 'AusenteJustificado'
                                  ? 'bg-blue-50 text-blue-700'
                                  : 'bg-red-50 text-red-700'
                              }`}>
                                {att || 'Completada'}
                              </span>
                            </td>
                            <td className="p-3 text-center">
                              {isDeducted ? (
                                <span className="text-[10px] font-bold text-[#1e5631] bg-[#e8f5e9] px-2 py-0.5 rounded">
                                  ✓ Sí (-1)
                                </span>
                              ) : (
                                <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                                  No descontado
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PAQUETES Y CLASES DISPONIBLES */}
        {activeTab === 'packages' && (
          <div className="space-y-5 text-xs">
            {/* Packages List */}
            <div className="space-y-3">
              <h4 className="text-xs font-black text-[#2c1a0e] uppercase tracking-wider">
                Paquetes de Sesiones Adquiridos:
              </h4>

              {studentPackages.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] text-center text-[#7a5c43]">
                  No hay bonos registrados para este alumno. Puedes asignar uno nuevo abajo.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {studentPackages.map(pkg => {
                    const usagePct = Math.round((pkg.usedSessions / pkg.totalSessions) * 100);

                    return (
                      <div
                        key={pkg.id}
                        className="p-4 rounded-2xl bg-white border border-[#e8ded3] space-y-3 shadow-xs"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <strong className="text-sm font-black text-[#2c1a0e] block">
                              {pkg.packageName}
                            </strong>
                            <span className="text-[10px] text-[#7a5c43] flex items-center space-x-1 mt-0.5">
                              <Calendar className="w-3 h-3" />
                              <span>Comprado: {pkg.purchaseDate} · Vence: {pkg.expirationDate}</span>
                            </span>
                          </div>

                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            pkg.status === 'Activo'
                              ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                              : pkg.status === 'PendientePago'
                              ? 'bg-[#fdf0d5] text-[#8a5300] border border-[#fae2b1]'
                              : 'bg-gray-100 text-gray-700 border border-gray-200'
                          }`}>
                            {pkg.status}
                          </span>
                        </div>

                        {/* Sessions usage progress */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-[#7a5c43]">Sesiones Utilizadas:</span>
                            <strong className="text-[#54331c]">
                              {pkg.usedSessions} de {pkg.totalSessions} ({pkg.remainingSessions} disponibles)
                            </strong>
                          </div>
                          <div className="w-full bg-[#ede5d8] rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-[#1e5631] h-2 rounded-full"
                              style={{ width: `${Math.min(usagePct, 100)}%` }}
                            />
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#f0e8dc] flex items-center justify-between text-[11px]">
                          <div>
                            <span className="text-[#7a5c43]">Precio: </span>
                            <strong className="text-[#2c1a0e]">{symbol}{pkg.price}</strong>
                          </div>
                          <div>
                            <span className="text-[#7a5c43]">Saldo pendiente: </span>
                            <strong className={pkg.balanceDue > 0 ? 'text-red-700 font-bold' : 'text-[#1e5631]'}>
                              {pkg.balanceDue > 0 ? `${symbol}${pkg.balanceDue}` : 'Pagado'}
                            </strong>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Buy Package Form */}
            <div className="p-5 rounded-2xl bg-[#fcfaf7] border border-[#ebdccb] space-y-3">
              <h4 className="text-xs font-black text-[#2c1a0e] uppercase tracking-wider flex items-center space-x-1.5">
                <Plus className="w-4 h-4 text-[#1e5631]" />
                <span>Asignar Nuevo Paquete a {student.name}</span>
              </h4>

              <form onSubmit={handleBuyPackage} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#2c1a0e] font-bold mb-1">Nombre del Bono / Plan</label>
                    <input
                      type="text"
                      value={packageName}
                      onChange={e => setPackageName(e.target.value)}
                      className="w-full bg-white border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[#2c1a0e] font-bold mb-1">Número de Sesiones</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={totalSessions}
                      onChange={e => setTotalSessions(Number(e.target.value))}
                      className="w-full bg-white border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#2c1a0e] font-bold mb-1">Precio Total ({symbol})</label>
                    <input
                      type="number"
                      min={0}
                      value={price}
                      onChange={e => setPrice(Number(e.target.value))}
                      className="w-full bg-white border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[#2c1a0e] font-bold mb-1">Fecha de Vigencia</label>
                    <input
                      type="date"
                      value={expirationDate}
                      onChange={e => setExpirationDate(e.target.value)}
                      className="w-full bg-white border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
                      required
                    />
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-[#e8ded3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="immediatePaid"
                      checked={isPaidImmediate}
                      onChange={e => setIsPaidImmediate(e.target.checked)}
                      className="w-4 h-4 rounded text-[#1e5631] focus:ring-[#1e5631]"
                    />
                    <label htmlFor="immediatePaid" className="font-bold text-[#2c1a0e] cursor-pointer">
                      Registrar cobrado inmediatamente (pago ya recibido)
                    </label>
                  </div>

                  {isPaidImmediate && (
                    <select
                      value={paymentMethod}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className="bg-[#faf7f2] border border-[#e6ddd2] rounded-lg px-2.5 py-1 text-[#2c1a0e]"
                    >
                      <option value="Transferencia Bancaria">Transferencia</option>
                      <option value="Tarjeta de Crédito (Stripe)">Tarjeta (Stripe)</option>
                      <option value="Efectivo en Administración">Efectivo</option>
                      <option value="Bizum / Débito">Bizum / Débito</option>
                    </select>
                  )}
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#1e5631] hover:bg-[#164324] text-white font-black rounded-xl transition shadow-xs flex items-center space-x-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Confirmar & Habilitar Clases</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: ESTADO FINANCIERO Y MOVIMIENTOS */}
        {activeTab === 'finance' && (
          <div className="space-y-5 text-xs">
            {/* Financial Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-[#faf7f2] rounded-2xl border border-[#e8ded3] space-y-1">
                <span className="text-[10px] font-bold text-[#8a6e57] uppercase block">Total Contratado</span>
                <strong className="text-xl font-black text-[#2c1a0e]">{symbol}{totalClassesBilled}</strong>
                <span className="text-[10px] text-[#7a5c43] block">en paquetes y cuotas</span>
              </div>

              <div className="p-3.5 bg-[#e8f5e9] rounded-2xl border border-[#c8e6c9] space-y-1">
                <span className="text-[10px] font-black text-[#1e5631] uppercase block">Total Pagado</span>
                <strong className="text-xl font-black text-[#1e5631]">{symbol}{totalClassesPaid}</strong>
                <span className="text-[10px] text-[#1e5631] block">efectivamente acreditado</span>
              </div>

              <div className={`p-3.5 rounded-2xl border space-y-1 ${
                currentDebt > 0 ? 'bg-[#fff8f8] border-red-200' : 'bg-[#e8f5e9] border-[#c8e6c9]'
              }`}>
                <span className="text-[10px] font-bold uppercase block text-red-700">Saldo Pendiente</span>
                <strong className="text-xl font-black text-red-700">{symbol}{currentDebt}</strong>
                <span className="text-[10px] text-red-700 font-bold block">
                  {currentDebt > 0 ? 'Cobro pendiente' : 'Al día'}
                </span>
              </div>
            </div>

            {/* Record Payment Form */}
            <div className="p-5 rounded-2xl bg-[#e8f5e9]/40 border border-[#c8e6c9] space-y-3">
              <h4 className="text-xs font-black text-[#1e5631] uppercase tracking-wider flex items-center space-x-1.5">
                <CreditCard className="w-4 h-4 text-[#1e5631]" />
                <span>Registrar Pago o Abono de Deuda</span>
              </h4>

              <form onSubmit={handleRecordPaymentSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <div>
                  <label className="block text-[#2c1a0e] font-bold mb-1">Monto ({symbol})</label>
                  <input
                    type="number"
                    min={1}
                    value={paymentAmount}
                    onChange={e => setPaymentAmount(Number(e.target.value))}
                    className="w-full bg-white border border-[#c8e6c9] rounded-xl px-3 py-2 text-[#2c1a0e] font-bold"
                    placeholder="Monto a cobrar..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#2c1a0e] font-bold mb-1">Método</label>
                  <select
                    value={recordMethod}
                    onChange={e => setRecordMethod(e.target.value)}
                    className="w-full bg-white border border-[#c8e6c9] rounded-xl px-3 py-2 text-[#2c1a0e]"
                  >
                    <option value="Transferencia Bancaria">Transferencia Bancaria</option>
                    <option value="Tarjeta de Crédito (Stripe)">Tarjeta (Stripe)</option>
                    <option value="Efectivo en Administración">Efectivo en Sede</option>
                    <option value="Bizum / Débito">Bizum / Débito</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={paymentAmount <= 0}
                  className="w-full py-2.5 bg-[#1e5631] hover:bg-[#164324] text-white font-black rounded-xl transition shadow-xs disabled:opacity-50"
                >
                  Confirmar Cobro
                </button>
              </form>
            </div>

            {/* Ledger Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-[#2c1a0e] uppercase tracking-wider flex items-center space-x-1.5">
                <History className="w-3.5 h-3.5 text-[#54331c]" />
                <span>Historial de Movimientos Contables:</span>
              </h4>

              <div className="overflow-x-auto border border-[#e8ded3] rounded-2xl bg-white">
                <table className="w-full text-left text-xs divide-y divide-[#f0e8dc]">
                  <thead className="bg-[#fbf9f4] text-[#7a5c43] font-bold text-[10px] uppercase">
                    <tr>
                      <th className="p-3">Fecha</th>
                      <th className="p-3">Operación</th>
                      <th className="p-3">Concepto</th>
                      <th className="p-3 text-center">Δ Sesiones</th>
                      <th className="p-3 text-right">Monto</th>
                      <th className="p-3 text-right">Saldo Posterior</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0e8dc]">
                    {studentMovements.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-4 text-center text-[#7a5c43]">Sin movimientos registrados.</td>
                      </tr>
                    ) : (
                      studentMovements.map(m => (
                        <tr key={m.id} className="hover:bg-[#faf7f2]/80 transition">
                          <td className="p-3 font-mono text-[11px] text-[#5a3e2b] whitespace-nowrap">{m.date}</td>
                          <td className="p-3 whitespace-nowrap">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              m.type === 'PagoRecibido'
                                ? 'bg-[#e8f5e9] text-[#1e5631]'
                                : m.type === 'CompraPaquete'
                                ? 'bg-[#fdf0d5] text-[#8a5300]'
                                : 'bg-blue-50 text-blue-800'
                            }`}>
                              {m.type}
                            </span>
                          </td>
                          <td className="p-3 text-[#2c1a0e] font-medium">{m.concept}</td>
                          <td className="p-3 text-center font-bold">
                            {m.sessionsChange !== 0 ? (
                              <span className={m.sessionsChange > 0 ? 'text-[#1e5631]' : 'text-[#8a5300]'}>
                                {m.sessionsChange > 0 ? `+${m.sessionsChange}` : m.sessionsChange}
                              </span>
                            ) : '—'}
                          </td>
                          <td className="p-3 text-right font-black">
                            {m.amount !== 0 ? (
                              <span className={m.amount > 0 ? 'text-red-700' : 'text-[#1e5631]'}>
                                {m.amount > 0 ? `+${symbol}${m.amount}` : `-${symbol}${Math.abs(m.amount)}`}
                              </span>
                            ) : '—'}
                          </td>
                          <td className="p-3 text-right font-mono font-bold text-[#2c1a0e]">
                            {m.balanceAfter !== undefined ? `${symbol}${m.balanceAfter}` : '—'}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DATOS ADMINISTRATIVOS & NOTAS */}
        {activeTab === 'info' && (
          <div className="space-y-4 text-xs">
            <div className="p-5 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-3">
              <div className="flex items-center justify-between border-b border-[#ebdccb] pb-2">
                <span className="font-black text-[#2c1a0e] uppercase text-[10px]">Observaciones Administrativas:</span>
                {!isEditingNotes ? (
                  <button
                    onClick={() => setIsEditingNotes(true)}
                    className="text-[#1e5631] font-bold hover:underline flex items-center space-x-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Editar Notas</span>
                  </button>
                ) : (
                  <button
                    onClick={handleSaveNotes}
                    className="px-3 py-1 rounded-lg bg-[#1e5631] text-white font-bold"
                  >
                    Guardar
                  </button>
                )}
              </div>

              {isEditingNotes ? (
                <textarea
                  rows={4}
                  value={adminNotes}
                  onChange={e => setAdminNotes(e.target.value)}
                  className="w-full bg-white border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                  placeholder="ej: Autorizado para clases de los sábados por la tarde. El tutor solicita factura con CUIT..."
                />
              ) : (
                <p className="text-[#5a3e2b] italic bg-white p-3 rounded-xl border border-[#e8ded3] leading-relaxed">
                  {adminNotes || 'Sin observaciones administrativas registradas.'}
                </p>
              )}
            </div>

            {/* Audit log banner if inactive */}
            {currentStudent.status === 'Inactivo' && (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-1">
                <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs">
                  <ShieldCheck className="w-4 h-4 text-amber-700" />
                  <span>Registro de Auditoría de Desactivación</span>
                </div>
                <div className="text-[11px] text-amber-800 space-y-0.5 pt-1">
                  <p>Operador: <strong>{currentStudent.statusChangedBy || 'Administrador'}</strong></p>
                  <p>Fecha de registro: <strong>{currentStudent.statusChangedAt || 'Registro previo'}</strong></p>
                  <p>Motivo registrado: <em>"{currentStudent.statusChangeReason || 'Sin motivo especificado'}"</em></p>
                  <p className="text-[10px] text-amber-700 pt-1">
                    ℹ️ Todas sus clases históricas, asistencias y saldos se mantienen conservados sin alterar métricas pasadas.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 bg-white rounded-2xl border border-[#e8ded3] space-y-1">
                <span className="text-[10px] text-[#7a5c43] block">Contacto de Emergencia / Tutor</span>
                <strong className="text-sm text-[#2c1a0e] block">{currentStudent.guardianName}</strong>
                <span className="text-xs text-[#1e5631] block">{currentStudent.guardianPhone}</span>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-[#e8ded3] space-y-1">
                <span className="text-[10px] text-[#7a5c43] block">Plan Mensual Registrado</span>
                <strong className="text-sm text-[#2c1a0e] block">{currentStudent.activePlan}</strong>
                <span className="text-xs text-[#54331c] block">{symbol}{currentStudent.monthlyFee} / mes</span>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-end pt-3 border-t border-[#f0e8dc]">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs transition"
          >
            Cerrar Ficha de Alumno
          </button>
        </div>

        {/* Modal de Desactivación con Auditoría y Advertencia de Compromisos */}
        <DeactivateStudentModal
          student={currentStudent}
          isOpen={isDeactivateOpen}
          onClose={() => setIsDeactivateOpen(false)}
          onSuccess={(msg) => {
            setSuccessMsg(msg);
            setTimeout(() => setSuccessMsg(''), 5000);
          }}
        />

      </div>
    </div>
  );
};
