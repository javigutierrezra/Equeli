import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Student } from '../../types/equeli';
import { StudentAccountModal } from './StudentAccountModal';
import { DeactivateStudentModal } from '../modals/DeactivateStudentModal';
import {
  Search,
  Plus,
  Phone,
  Layers,
  Calendar,
  MessageSquare,
  Clock,
  UserCheck,
  UserX,
  FileText,
  AlertTriangle,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Info,
  CheckCircle2,
  X
} from 'lucide-react';

interface AdminStudentsProps {
  onOpenNewStudent: () => void;
}

export const AdminStudents: React.FC<AdminStudentsProps> = ({ onOpenNewStudent }) => {
  const {
    students,
    teachers,
    lessons,
    clubSettings,
    logWhatsAppReminder,
    activeStudentsCount,
    inactiveStudentsCount,
    currentPlanInfo,
    activeStudentsLimit,
    capacityPercentage,
    isNearCapacity,
    isAtCapacity,
    switchSubscriptionPlan,
    toggleStudentStatus,
    reactivateStudentWithAudit
  } = useEqueli();

  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Activo' | 'Inactivo'>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [selectedStudentForAccount, setSelectedStudentForAccount] = useState<Student | null>(null);
  const [selectedStudentForDeactivate, setSelectedStudentForDeactivate] = useState<Student | null>(null);
  const [quickMsg, setQuickMsg] = useState('');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const symbol = clubSettings.rules?.currencySymbol || '$';
  const bankInstructions = clubSettings.rules?.bankPaymentInstructions || '';

  const filteredStudents = students.filter(s => {
    const matchesSearch =
      (s.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (s.guardianName || '').toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;
    if (levelFilter !== 'all' && s.level !== levelFilter) return false;
    if (statusFilter !== 'all' && (s.status || 'Activo') !== statusFilter) return false;
    if (paymentFilter === 'pendiente' && (s.financialBalanceDue || 0) === 0) return false;
    if (paymentFilter === 'alDia' && (s.financialBalanceDue || 0) > 0) return false;
    return true;
  });

  const handleQuickWhatsApp = (student: Student) => {
    const debt = student.financialBalanceDue || 0;
    const rawPhone = student.guardianPhone.replace(/[^0-9]/g, '');
    const msg = `Hola ${student.guardianName || student.name}. Te compartimos un recordatorio del saldo pendiente de tus clases de equitación en ${clubSettings.clubName}.

📌 Monto adeudado: ${symbol}${debt}
📋 Concepto: Clases de equitación / Abono de sesiones

🏦 Datos para transferir:
${bankInstructions}

Si ya realizaste el pago, puedes enviarnos el comprobante para actualizar nuestros registros. ¡Muchas gracias!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${rawPhone}?text=${encoded}`, '_blank');

    logWhatsAppReminder({
      studentId: student.id,
      studentName: student.name,
      phone: student.guardianPhone,
      period: 'Cobranza Rápida',
      amountDue: debt,
      concepts: ['Saldo pendiente en ficha'],
      messageBody: msg,
      status: 'EnviadoWhatsApp',
      channel: 'ManualWhatsApp'
    });

    setQuickMsg(`Se abrió WhatsApp para contactar a ${student.guardianName}.`);
    setTimeout(() => setQuickMsg(''), 5000);
  };

  const handleToggleStatusWithFeedback = (student: Student) => {
    const currentStatus = student.status || 'Activo';
    if (currentStatus === 'Activo') {
      setSelectedStudentForDeactivate(student);
    } else {
      const res = reactivateStudentWithAudit(student.id, 'Administrador');
      setQuickMsg(res.message);
      setTimeout(() => setQuickMsg(''), 5000);
    }
  };

  const handleConsultWhatsAppUpgrade = () => {
    const text = encodeURIComponent(
      `Hola, me comunico desde la plataforma Equeli (${clubSettings.clubName}). Nos estamos aproximando a la capacidad de nuestro plan actual (${activeStudentsCount}/${activeStudentsLimit} alumnos activos) y me gustaría consultar las opciones para ampliar a Equeli Plus.`
    );
    window.open(`https://wa.me/56968449779?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]">
              Gestión Administrativa
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Control de Clases, Bonos & Cobranza</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] mt-1 flex items-center space-x-2">
            <span>👨‍🎓 Directorio y Fichas de Alumnos</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-0.5">
            Consulta en tiempo real las sesiones disponibles de cada alumno, asistencias en pista, deudas y estado de cuenta.
          </p>
        </div>

        <button
          onClick={onOpenNewStudent}
          className="px-5 py-2.5 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-1.5 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Matricular Nuevo Alumno</span>
        </button>
      </div>

      {/* Plan Capacity & Active Students Tracking Card */}
      <div className="bg-gradient-to-br from-[#faf8f5] to-white rounded-3xl border border-[#e8ded3] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3]">
                Plan Actual: {currentPlanInfo.name}
              </span>
              <span className="text-xs font-bold text-[#1e5631]">
                ${currentPlanInfo.priceCLP.toLocaleString('es-CL')} CLP / mes
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-[#2c1a0e] flex items-center space-x-2">
              <span>Capacidad de Alumnos Activos:</span>
              <span className={`px-2 py-0.5 rounded-xl text-sm font-black ${
                isAtCapacity
                  ? 'bg-red-100 text-red-800'
                  : isNearCapacity
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-[#e8f5e9] text-[#1e5631]'
              }`}>
                {activeStudentsCount} / {activeStudentsLimit} activos ({capacityPercentage}%)
              </span>
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-4 py-2 rounded-xl bg-white border border-[#d8c7b3] text-[#54331c] hover:bg-[#ede5d8] text-xs font-bold transition flex items-center space-x-1.5 shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1e5631]" />
              <span>Opciones de Ampliación</span>
            </button>
            <button
              onClick={handleConsultWhatsAppUpgrade}
              className="px-4 py-2 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white text-xs font-black transition flex items-center space-x-1.5 shadow-xs"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Consultar por WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="space-y-1.5">
          <div className="w-full h-3 rounded-full bg-[#ede5d8] overflow-hidden p-0.5 border border-[#d8c7b3]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isAtCapacity
                  ? 'bg-red-600'
                  : isNearCapacity
                  ? 'bg-amber-500'
                  : 'bg-[#1e5631]'
              }`}
              style={{ width: `${Math.min(100, capacityPercentage)}%` }}
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-[#7a5c43] gap-1">
            <span>
              Cupos disponibles en tu plan: <strong className="text-[#2c1a0e]">{Math.max(0, activeStudentsLimit - activeStudentsCount)} cupos</strong>
            </span>
            <span className="inline-flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1e5631]" />
              <span>
                Alumnos inactivos archivados: <strong className="text-[#2c1a0e]">{inactiveStudentsCount}</strong> (historial conservado sin computar en el límite)
              </span>
            </span>
          </div>
        </div>

        {/* Capacity Proximity Warning Alert */}
        {isNearCapacity && !isAtCapacity && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-start space-x-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-black">Te estás aproximando a la capacidad máxima de tu plan</strong>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Tienes {activeStudentsCount} de {activeStudentsLimit} alumnos activos registrados. Te recomendamos consultar la ampliación a <strong>Equeli Plus</strong> (hasta 100 alumnos) para matricular sin interrupciones.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-3.5 py-1.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shrink-0 flex items-center space-x-1 self-start sm:self-auto shadow-2xs"
            >
              <span>Ver Ampliación</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Capacity Reached Alert with Concrete Alternatives */}
        {isAtCapacity && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-950 text-xs space-y-2.5 animate-fade-in">
            <div className="flex items-start space-x-2.5">
              <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-black text-sm text-red-900">
                  Has alcanzado la capacidad de {activeStudentsLimit} alumnos activos de {currentPlanInfo.name}
                </strong>
                <p className="text-[11px] text-red-800 mt-0.5">
                  Tus datos existentes están completamente protegidos y operativos. Antes de matricular nuevos alumnos activos, dispones de las siguientes alternativas:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
              <div className="p-3 bg-white rounded-xl border border-red-200 text-[11px] space-y-1">
                <strong className="text-[#1e5631] font-black flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Opción 1: Ampliación a Equeli Plus</span>
                </strong>
                <p className="text-[#5a3e2b]">
                  Aumenta tu capacidad a <strong>100 alumnos activos</strong> por $30.000 CLP/mes manteniendo exactamente todas tus herramientas e historial.
                </p>
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="mt-1 text-xs font-black text-[#1e5631] underline hover:text-[#164324]"
                >
                  Consultar ampliación →
                </button>
              </div>

              <div className="p-3 bg-white rounded-xl border border-red-200 text-[11px] space-y-1">
                <strong className="text-[#54331c] font-black flex items-center space-x-1">
                  <UserX className="w-3.5 h-3.5" />
                  <span>Opción 2: Pasar alumnos a Inactivos</span>
                </strong>
                <p className="text-[#5a3e2b]">
                  Si tienes alumnos que ya terminaron su temporada o están de baja temporal, márcalos como <em>Inactivos</em>. Conservan todas sus clases y pagos pasados pero liberan cupo activo de inmediato.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {quickMsg && (
        <div className="p-3.5 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
          <Info className="w-4 h-4 shrink-0" />
          <span>{quickMsg}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => { setLevelFilter('all'); setStatusFilter('all'); setPaymentFilter('all'); }}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              levelFilter === 'all' && statusFilter === 'all' && paymentFilter === 'all'
                ? 'bg-[#54331c] text-white shadow-xs'
                : 'bg-white text-[#5a3e2b] border border-[#e8ded3] hover:bg-[#ede5d8]'
            }`}
          >
            Todos ({students.length})
          </button>

          <button
            onClick={() => setStatusFilter(statusFilter === 'Activo' ? 'all' : 'Activo')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              statusFilter === 'Activo'
                ? 'bg-[#1e5631] text-white shadow-xs'
                : 'bg-white text-[#1e5631] border border-[#c8e6c9] hover:bg-[#e8f5e9]'
            }`}
          >
            Activos ({activeStudentsCount})
          </button>

          <button
            onClick={() => setStatusFilter(statusFilter === 'Inactivo' ? 'all' : 'Inactivo')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              statusFilter === 'Inactivo'
                ? 'bg-[#7a5c43] text-white shadow-xs'
                : 'bg-white text-[#7a5c43] border border-[#d8c7b3] hover:bg-[#ede5d8]'
            }`}
          >
            Inactivos / Archivo ({inactiveStudentsCount})
          </button>

          <button
            onClick={() => setPaymentFilter(paymentFilter === 'pendiente' ? 'all' : 'pendiente')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              paymentFilter === 'pendiente'
                ? 'bg-red-700 text-white shadow-xs'
                : 'bg-white text-red-700 border border-red-200 hover:bg-red-50'
            }`}
          >
            Con Saldo Pendiente ({students.filter(s => (s.financialBalanceDue || 0) > 0).length})
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#8a6e57] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nombre o tutor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 bg-white border border-[#e8ded3] rounded-2xl pl-9 pr-4 py-2 text-xs text-[#2c1a0e] placeholder-[#a8907d] focus:outline-none focus:border-[#1e5631]"
          />
        </div>
      </div>

      {/* Students Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredStudents.map(student => {
          const debt = student.financialBalanceDue || 0;
          const sessions = student.sessionBalance || 0;
          const isActive = (student.status || 'Activo') === 'Activo';

          // Compute last and next lesson
          const studentLessons = lessons.filter(l =>
            l.studentId === student.id || (l.participants && l.participants.some(p => p.studentId === student.id))
          );
          const lastLesson = studentLessons
            .filter(l => l.status === 'Completada')
            .sort((a, b) => new Date(`${b.date}T${b.startTime}`).getTime() - new Date(`${a.date}T${a.startTime}`).getTime())[0];
          const nextLesson = studentLessons
            .filter(l => l.status === 'Programada')
            .sort((a, b) => new Date(`${a.date}T${a.startTime}`).getTime() - new Date(`${b.date}T${b.startTime}`).getTime())[0];

          return (
            <div
              key={student.id}
              className={`bg-white rounded-3xl border p-5 space-y-4 shadow-xs transition flex flex-col justify-between ${
                isActive
                  ? 'border-[#e8ded3] hover:border-[#1e5631]/40'
                  : 'border-[#ebdccb] bg-[#fbf9f6] opacity-90'
              }`}
            >
              <div className="space-y-3">
                {/* Header: Photo, Name, Level and Status Badges */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={student.photoUrl}
                      alt={student.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-[#e8ded3] shrink-0"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h3 className="font-black text-[#2c1a0e] text-base">{student.name}</h3>
                        <span className="text-[10px] text-[#7a5c43] font-semibold">({student.age} años)</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c] font-bold inline-block">
                          {student.level}
                        </span>
                        
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center space-x-1 ${
                          isActive
                            ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                            : 'bg-amber-100/70 text-[#54331c] border border-amber-200'
                        }`}>
                          {isActive ? <UserCheck className="w-3 h-3 inline" /> : <UserX className="w-3 h-3 inline" />}
                          <span>{isActive ? 'Activo (computa cupo)' : 'Inactivo (archivado)'}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                    debt === 0
                      ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {debt === 0 ? 'Al día' : `Deuda: ${symbol}${debt}`}
                  </span>
                </div>

                {/* Practical Administrative Metrics (Sessions & Plan) */}
                <div className="p-3 bg-[#faf7f2] rounded-2xl border border-[#e8ded3] space-y-2 text-xs">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#7a5c43] font-medium flex items-center space-x-1">
                      <Layers className="w-3.5 h-3.5 text-[#1e5631]" />
                      <span>Clases que le quedan:</span>
                    </span>
                    <strong className={`font-black text-xs ${sessions > 0 ? 'text-[#1e5631]' : 'text-red-700'}`}>
                      {sessions} disponibles
                    </strong>
                  </div>

                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#7a5c43] font-medium">Plan Contratado:</span>
                    <strong className="text-[#2c1a0e] truncate">{student.activePlan}</strong>
                  </div>

                  <div className="pt-1 border-t border-[#ebdccb] grid grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <span className="text-[10px] text-[#7a5c43] block">Última Clase:</span>
                      <strong className="text-[#2c1a0e] truncate block">
                        {lastLesson ? `${lastLesson.date}` : 'Sin registros'}
                      </strong>
                    </div>

                    <div>
                      <span className="text-[10px] text-[#7a5c43] block">Próxima Clase:</span>
                      <strong className="text-[#54331c] truncate block">
                        {nextLesson ? `${nextLesson.date} ${nextLesson.startTime}` : 'No programada'}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Contact information */}
                <div className="flex items-center justify-between text-[11px] text-[#7a5c43] px-1">
                  <span className="truncate">Tutor: <strong className="text-[#2c1a0e]">{student.guardianName}</strong></span>
                  <a
                    href={`tel:${student.guardianPhone}`}
                    className="text-[#1e5631] hover:underline font-bold flex items-center space-x-1 shrink-0"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{student.guardianPhone}</span>
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#f0e8dc] space-y-2">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedStudentForAccount(student)}
                    className="flex-1 py-2 px-3 rounded-2xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs transition flex items-center justify-center space-x-1.5 shadow-xs"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Ver Ficha</span>
                  </button>

                  <button
                    onClick={() => handleToggleStatusWithFeedback(student)}
                    className={`py-2 px-3 rounded-2xl border text-xs font-bold transition flex items-center space-x-1 shrink-0 ${
                      isActive
                        ? 'bg-white border-[#d8c7b3] text-[#7a5c43] hover:bg-amber-50'
                        : 'bg-[#e8f5e9] border-[#c8e6c9] text-[#1e5631] hover:bg-[#c8e6c9]'
                    }`}
                    title={isActive ? 'Pasar a inactivo (conserva historial y libera 1 cupo)' : 'Reactivar como alumno activo'}
                  >
                    {isActive ? (
                      <>
                        <UserX className="w-3.5 h-3.5" />
                        <span>Pasar a Inactivo</span>
                      </>
                    ) : (
                      <>
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Reactivar</span>
                      </>
                    )}
                  </button>
                </div>

                {debt > 0 && (
                  <button
                    onClick={() => handleQuickWhatsApp(student)}
                    className="w-full py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs transition flex items-center justify-center space-x-1.5 shadow-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Recordar Deuda ({symbol}${debt}) por WhatsApp</span>
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Centralized Administrative Student Record (Ficha) */}
      <StudentAccountModal
        student={selectedStudentForAccount}
        isOpen={Boolean(selectedStudentForAccount)}
        onClose={() => setSelectedStudentForAccount(null)}
      />

      {/* Modal: Opciones de Ampliación de Capacidad */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#1e5631]" />
                <h3 className="text-lg font-black text-[#2c1a0e]">
                  Opciones de Capacidad y Planes Equeli
                </h3>
              </div>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="p-1.5 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#5a3e2b] leading-relaxed">
                En Equeli todos los planes incluyen el <strong>100% de las herramientas</strong> (clases, asistencia, bonos, calendario del profesor, pagos y WhatsApp). La tarifa se diferencia exclusivamente por el número de alumnos activos.
              </p>
              <p className="text-[11px] text-[#7a5c43]">
                *Los límites de 30 y 100 alumnos son configuraciones comerciales iniciales adaptables a tu centro.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Esencial */}
              <div className={`p-5 rounded-2xl border space-y-3 transition ${
                currentPlanInfo.id === 'esencial'
                  ? 'border-2 border-[#1e5631] bg-[#e8f5e9]/20'
                  : 'border-[#e8ded3] bg-white'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-black text-sm text-[#2c1a0e]">Equeli Esencial</h4>
                    <span className="text-[10px] text-[#7a5c43]">Hasta 30 alumnos activos</span>
                  </div>
                  {currentPlanInfo.id === 'esencial' && (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#1e5631] text-white">
                      Plan Actual
                    </span>
                  )}
                </div>
                <div className="text-2xl font-black text-[#1e5631]">
                  $15.000 <span className="text-xs font-normal text-[#7a5c43]">CLP / mes</span>
                </div>
                <ul className="text-[11px] text-[#5a3e2b] space-y-1.5">
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1e5631] shrink-0" />
                    <span>Todas las funciones completas</span>
                  </li>
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1e5631] shrink-0" />
                    <span>Alumnos inactivos ilimitados</span>
                  </li>
                </ul>

                {currentPlanInfo.id !== 'esencial' && (
                  <button
                    onClick={() => {
                      switchSubscriptionPlan('esencial');
                      setShowUpgradeModal(false);
                      setQuickMsg('Cambiado a plan Equeli Esencial (Demo).');
                    }}
                    className="w-full py-2 rounded-xl bg-[#ede5d8] hover:bg-[#dfd4c3] text-[#4a2e19] font-black text-xs transition"
                  >
                    Activar en Demo (30 alumnos)
                  </button>
                )}
              </div>

              {/* Plus */}
              <div className={`p-5 rounded-2xl border space-y-3 transition ${
                currentPlanInfo.id === 'plus'
                  ? 'border-2 border-[#1e5631] bg-[#e8f5e9]/20'
                  : 'border-[#e8ded3] bg-white'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-black text-sm text-[#2c1a0e]">Equeli Plus</h4>
                    <span className="text-[10px] text-[#7a5c43]">Hasta 100 alumnos activos</span>
                  </div>
                  {currentPlanInfo.id === 'plus' && (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#1e5631] text-white">
                      Plan Actual
                    </span>
                  )}
                </div>
                <div className="text-2xl font-black text-[#1e5631]">
                  $30.000 <span className="text-xs font-normal text-[#7a5c43]">CLP / mes</span>
                </div>
                <ul className="text-[11px] text-[#5a3e2b] space-y-1.5">
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1e5631] shrink-0" />
                    <span>Todas las funciones completas</span>
                  </li>
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1e5631] shrink-0" />
                    <span>Capacidad para hasta 100 activos</span>
                  </li>
                </ul>

                {currentPlanInfo.id !== 'plus' ? (
                  <button
                    onClick={() => {
                      switchSubscriptionPlan('plus');
                      setShowUpgradeModal(false);
                      setQuickMsg('Plan actualizado a Equeli Plus con capacidad de 100 alumnos activos.');
                    }}
                    className="w-full py-2 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-xs"
                  >
                    Activar en Demo (100 alumnos)
                  </button>
                ) : (
                  <div className="text-center py-1.5 text-xs font-bold text-[#1e5631]">
                    ✓ Capacidad ampliada activa
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <strong className="text-[#2c1a0e] block font-bold">¿Necesitas coordinar la ampliación o más de 100 alumnos?</strong>
                <p className="text-[11px] text-[#7a5c43] mt-0.5">
                  Escríbenos a nuestro WhatsApp oficial (+56 9 6844 9779) y adaptamos tu plan sin pérdida de registros.
                </p>
              </div>
              <button
                onClick={handleConsultWhatsAppUpgrade}
                className="px-4 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs shrink-0 flex items-center space-x-1.5 shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Contactar por WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deactivate Student Warning & Audit Modal */}
      <DeactivateStudentModal
        isOpen={Boolean(selectedStudentForDeactivate)}
        student={selectedStudentForDeactivate}
        onClose={() => setSelectedStudentForDeactivate(null)}
        onSuccess={(msg) => {
          setQuickMsg(msg);
          setTimeout(() => setQuickMsg(''), 6000);
        }}
      />

    </div>
  );
};
