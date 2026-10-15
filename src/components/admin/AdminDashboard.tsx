import React, { useState, useMemo } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Lesson } from '../../types/equeli';
import { LessonAttendanceModal } from './LessonAttendanceModal';
import {
  Calendar,
  Activity,
  ShieldAlert,
  MessageSquare,
  TrendingUp,
  Layers,
  Users,
  CheckCircle2,
  Clock,
  ArrowRight,
  AlertTriangle,
  Sparkles,
  BarChart3,
  Check,
  Flame,
  FileText
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    horses,
    students,
    teachers,
    lessons,
    invoices,
    sessionPackages,
    accountMovements,
    clubSettings,
    setActiveAdminTab,
    recordFarrier,
    activeStudentsCount,
    inactiveStudentsCount,
    currentPlanInfo,
    activeStudentsLimit,
    capacityPercentage,
    isNearCapacity,
    isAtCapacity,
    formatMoney
  } = useEqueli();

  const [periodFilter, setPeriodFilter] = useState<'today' | 'week' | 'month'>('today');
  const [selectedLessonForAttendance, setSelectedLessonForAttendance] = useState<Lesson | null>(null);

  const symbol = clubSettings.rules?.currencySymbol || '$';

  // 1. Horses and stalls metrics
  const totalHorses = horses.length;
  const schoolHorses = horses.filter(h => h.ownerType === 'Propio Escuela').length;
  const privateHorses = horses.filter(h => h.ownerType === 'Pensionista Privado').length;
  const expiredFarriers = horses.filter(h => h.farrierStatus === 'Vencido');
  const stallsCapacity = clubSettings.totalStallsCapacity || 25;
  const occupancyRate = Math.min(Math.round((totalHorses / stallsCapacity) * 100), 100);

  // 2. Financial Metrics connected with Ledger & Packages
  const totalPaidMovements = accountMovements
    .filter(m => m.type === 'PagoRecibido')
    .reduce((sum, m) => sum + Math.abs(m.amount), 0);

  const totalInvoicesPaid = invoices
    .filter(i => i.status === 'Pagado')
    .reduce((sum, i) => sum + i.amount, 0);

  const totalEffectivelyCollected = Math.max(totalPaidMovements, totalInvoicesPaid);

  const totalPendingInvoices = invoices
    .filter(i => i.status === 'Pendiente')
    .reduce((sum, i) => sum + i.amount, 0);

  const totalStudentDebt = students.reduce((sum, s) => sum + (s.financialBalanceDue || 0), 0);
  const totalPackagesDue = sessionPackages.reduce((sum, p) => sum + p.balanceDue, 0);
  const realOutstandingBalance = Math.max(totalStudentDebt, totalPendingInvoices, totalPackagesDue);

  const debtors = students.filter(s => (s.financialBalanceDue || 0) > 0);
  const debtorsCount = debtors.length;

  // 3. Critical Session Packages: Active students with 0 or 1 session remaining
  const criticalPackages = useMemo(() => {
    return students
      .filter(s => (s.status || 'Activo') === 'Activo' && (s.sessionBalance || 0) <= 1)
      .map(s => {
        const pkg = sessionPackages.find(p => p.studentId === s.id && p.status === 'Activo');
        return {
          student: s,
          remaining: s.sessionBalance || 0,
          packageName: pkg?.packageName || s.activePlan || 'Plan de Clases'
        };
      });
  }, [students, sessionPackages]);

  // 4. Session Packages efficiency
  const totalSessionsPurchased = sessionPackages.reduce((sum, p) => sum + p.totalSessions, 0);
  const totalSessionsUsed = sessionPackages.reduce((sum, p) => sum + p.usedSessions, 0);
  const totalSessionsRemaining = sessionPackages.reduce((sum, p) => sum + p.remainingSessions, 0);
  const packageUtilizationRate = totalSessionsPurchased > 0
    ? Math.round((totalSessionsUsed / totalSessionsPurchased) * 100)
    : 0;

  // 5. Attendance Metrics
  const allParticipants = lessons.flatMap(l => l.participants || []);
  const totalEvaluated = allParticipants.filter(p => p.attendance !== 'Pendiente').length;
  const totalAttended = allParticipants.filter(p => p.attendance === 'Asistió').length;
  const totalNoShow = allParticipants.filter(p => p.attendance === 'AusenteInjustificado').length;
  const totalJustified = allParticipants.filter(p => p.attendance === 'AusenteJustificado').length;
  const attendanceRate = totalEvaluated > 0 ? Math.round((totalAttended / totalEvaluated) * 100) : 100;

  // 6. Today's Lessons and Arenas
  const todayDateStr = '2026-10-14';
  const todayLessons = lessons.filter(l => l.date === todayDateStr || !l.date);

  // 7. School horses fatigue
  const schoolHorsesList = horses.filter(h => h.ownerType === 'Propio Escuela');
  const avgFatigue = schoolHorsesList.length > 0
    ? Math.round(schoolHorsesList.reduce((sum, h) => sum + ((h.currentDailyMinutes || 0) / (h.maxDailyMinutes || 120)), 0) / schoolHorsesList.length * 100)
    : 0;

  const highFatigueHorses = schoolHorsesList.filter(h => ((h.currentDailyMinutes || 0) / (h.maxDailyMinutes || 120)) >= 0.75);

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c] border border-[#d8c7b3]">
              👑 Panel Ejecutivo de Operaciones
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Actualizado en tiempo real</span>
            <span
              onClick={() => setActiveAdminTab('settings')}
              className="cursor-pointer text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9] hover:bg-[#c8e6c9] transition"
              title="Configuración de Plan Comercial"
            >
              Plan {currentPlanInfo.name} ({activeStudentsCount}/{activeStudentsLimit} alumnos activos)
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#2c1a0e] mt-1.5">
            {clubSettings.clubName}
          </h2>
          <p className="text-xs text-[#5a3e2b] mt-0.5 max-w-xl">
            Control de caja, asistencia en pista, bonos de alumnos, disponibilidad de profesores y salud de los caballos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Period selector */}
          <div className="bg-[#faf7f2] p-1 rounded-2xl border border-[#e8ded3] flex items-center space-x-1 text-xs">
            <button
              onClick={() => setPeriodFilter('today')}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${
                periodFilter === 'today'
                  ? 'bg-[#1e5631] text-white shadow-2xs'
                  : 'text-[#7a5c43] hover:text-[#2c1a0e]'
              }`}
            >
              Hoy
            </button>
            <button
              onClick={() => setPeriodFilter('week')}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${
                periodFilter === 'week'
                  ? 'bg-[#1e5631] text-white shadow-2xs'
                  : 'text-[#7a5c43] hover:text-[#2c1a0e]'
              }`}
            >
              Esta Semana
            </button>
            <button
              onClick={() => setPeriodFilter('month')}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${
                periodFilter === 'month'
                  ? 'bg-[#1e5631] text-white shadow-2xs'
                  : 'text-[#7a5c43] hover:text-[#2c1a0e]'
              }`}
            >
              Este Mes
            </button>
          </div>

          <button
            onClick={() => setActiveAdminTab('reports')}
            className="px-4 py-2.5 rounded-2xl bg-[#ede3d5] hover:bg-[#e0d2c1] text-[#54331c] font-black text-xs transition shadow-xs flex items-center space-x-1.5 cursor-pointer"
          >
            <BarChart3 className="w-4 h-4 text-[#1e5631]" />
            <span>Informes & Reportes</span>
          </button>

          <button
            onClick={() => setActiveAdminTab('whatsapp')}
            className="px-4 py-2.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs transition shadow-md shadow-[#25D366]/20 flex items-center space-x-1.5 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Cobranzas ({debtorsCount})</span>
          </button>
        </div>
      </div>

      {/* Proximity / At Capacity Alert Banner */}
      {isNearCapacity && !isAtCapacity && (
        <div className="p-4 rounded-3xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <strong className="block font-black text-amber-900">
                Aproximándote al límite de alumnos activos ({activeStudentsCount} / {activeStudentsLimit})
              </strong>
              <p className="text-[11px] text-amber-800 mt-0.5">
                Te quedan {activeStudentsLimit - activeStudentsCount} cupos en {currentPlanInfo.name}. Recuerda que los alumnos inactivos no consumen cupo y puedes ampliar a Equeli Plus en cualquier momento.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveAdminTab('students')}
            className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shrink-0 self-start sm:self-auto shadow-2xs cursor-pointer"
          >
            Gestionar Alumnos
          </button>
        </div>
      )}

      {isAtCapacity && (
        <div className="p-4 rounded-3xl bg-red-50 border border-red-200 text-red-950 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <div>
              <strong className="block font-black text-red-900">
                Capacidad de alumnos activos alcanzada ({activeStudentsLimit} de {activeStudentsLimit})
              </strong>
              <p className="text-[11px] text-red-800 mt-0.5">
                Tus datos siguen activos y operativos. Puedes pasar alumnos retirados a inactivos para liberar cupo o consultar la ampliación a Equeli Plus.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveAdminTab('students')}
            className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white font-black text-xs shrink-0 self-start sm:self-auto shadow-2xs cursor-pointer"
          >
            Ver Opciones de Ampliación
          </button>
        </div>
      )}

      {/* ACTIONABLE ALERTS CENTER (Real operational value) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Alert 1: Paquetes por agotarse (<= 1 clase) */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-[#ebdccb] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
              <h3 className="text-xs font-black text-[#2c1a0e] uppercase tracking-wider">
                Bonos por Renovar ({criticalPackages.length})
              </h3>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              ≤ 1 sesión
            </span>
          </div>

          {criticalPackages.length === 0 ? (
            <p className="text-xs text-[#7a5c43]">Todos los alumnos tienen saldo de clases suficiente.</p>
          ) : (
            <div className="space-y-2">
              {criticalPackages.slice(0, 3).map(({ student, remaining, packageName }) => (
                <div
                  key={student.id}
                  onClick={() => setActiveAdminTab('students')}
                  className="p-2.5 rounded-xl bg-[#faf7f2] hover:bg-[#ede5d8] cursor-pointer transition flex items-center justify-between text-xs"
                >
                  <div className="truncate pr-2">
                    <strong className="text-[#2c1a0e] block truncate">{student.name}</strong>
                    <span className="text-[10px] text-[#7a5c43] block truncate">{packageName}</span>
                  </div>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 ${
                    remaining === 0 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {remaining} disp.
                  </span>
                </div>
              ))}
              {criticalPackages.length > 3 && (
                <button
                  onClick={() => setActiveAdminTab('students')}
                  className="text-[11px] font-bold text-[#1e5631] hover:underline block pt-1"
                >
                  Ver los {criticalPackages.length} alumnos →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Alert 2: Alumnos con Saldo Pendiente */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-[#ebdccb] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              <h3 className="text-xs font-black text-[#2c1a0e] uppercase tracking-wider">
                Saldos Deudores ({debtorsCount})
              </h3>
            </div>
            <span className="text-[10px] font-black text-red-700 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
              {formatMoney(realOutstandingBalance)}
            </span>
          </div>

          {debtorsCount === 0 ? (
            <p className="text-xs text-[#1e5631] font-medium">✓ Todos los alumnos están al día con sus cuotas.</p>
          ) : (
            <div className="space-y-2">
              {debtors.slice(0, 3).map(d => (
                <div
                  key={d.id}
                  onClick={() => setActiveAdminTab('whatsapp')}
                  className="p-2.5 rounded-xl bg-[#faf7f2] hover:bg-[#ede5d8] cursor-pointer transition flex items-center justify-between text-xs"
                >
                  <div className="truncate pr-2">
                    <strong className="text-[#2c1a0e] block truncate">{d.name}</strong>
                    <span className="text-[10px] text-[#7a5c43] block truncate">Apoderado: {d.guardianName}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[11px] font-black text-red-700 block">
                      {formatMoney(d.financialBalanceDue || 0)}
                    </span>
                    <span className="text-[9px] text-[#25D366] font-bold">Enviar WhatsApp →</span>
                  </div>
                </div>
              ))}
              <button
                onClick={() => setActiveAdminTab('whatsapp')}
                className="text-[11px] font-black text-[#25D366] hover:underline flex items-center space-x-1 pt-1"
              >
                <span>Abrir Gestor de Cobranzas WhatsApp</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {/* Alert 3: Bienestar & Herrajes */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-[#ebdccb] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className={`w-2.5 h-2.5 rounded-full ${expiredFarriers.length > 0 ? 'bg-red-500' : 'bg-[#1e5631]'}`}></span>
              <h3 className="text-xs font-black text-[#2c1a0e] uppercase tracking-wider">
                Bienestar Equino ({expiredFarriers.length} vencidos)
              </h3>
            </div>
            <span className="text-[10px] font-bold text-[#7a5c43]">
              {horses.length} caballos
            </span>
          </div>

          <div className="space-y-2">
            {expiredFarriers.length > 0 ? (
              expiredFarriers.slice(0, 2).map(h => (
                <div key={h.id} className="p-2.5 rounded-xl bg-red-50/70 border border-red-200 flex items-center justify-between text-xs">
                  <div className="truncate pr-2">
                    <strong className="text-red-950 block truncate">{h.name}</strong>
                    <span className="text-[10px] text-red-800 block truncate">{h.stallNumber} · {h.ownerType}</span>
                  </div>
                  <button
                    onClick={() => recordFarrier(h.id, 35000)}
                    className="px-2.5 py-1 rounded-lg bg-[#1e5631] text-white text-[10px] font-black shadow-2xs hover:bg-[#164324] transition shrink-0 cursor-pointer"
                  >
                    Herrar ({formatMoney(35000)})
                  </button>
                </div>
              ))
            ) : (
              <div className="p-2.5 rounded-xl bg-[#e8f5e9] border border-[#c8e6c9] text-xs text-[#1e5631]">
                ✓ Todos los herrajes y controles sanitarios al día.
              </div>
            )}

            {highFatigueHorses.length > 0 && (
              <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-center space-x-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>{highFatigueHorses.length} caballo(s) en alta carga hoy (≥90 min).</span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Recaudación Real */}
        <div
          onClick={() => setActiveAdminTab('payments')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#1e5631]/40 cursor-pointer transition shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Recaudación Real</span>
            <span className="text-xl group-hover:scale-110 transition">💳</span>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-black text-[#1e5631]">{formatMoney(totalEffectivelyCollected)}</span>
            <span className="text-xs text-[#7a5c43]">ingresado</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-[#7a5c43]">
            <span>{invoices.filter(i => i.status === 'Pagado').length} recibos pagados</span>
            <span className="text-[#1e5631] font-bold">Ver libro mayor →</span>
          </div>
        </div>

        {/* KPI 2: Saldo Pendiente por Cobrar */}
        <div
          onClick={() => setActiveAdminTab('whatsapp')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-red-400 cursor-pointer transition shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Por Cobrar</span>
            <span className="text-xl group-hover:scale-110 transition">⚠️</span>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-black text-red-700">{formatMoney(realOutstandingBalance)}</span>
            <span className="text-xs text-[#7a5c43]">deuda</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[#7a5c43]">{debtorsCount} alumnos con saldo</span>
            <span className="text-[#25D366] font-bold flex items-center space-x-0.5">
              <span>WhatsApp</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* KPI 3: Paquetes y Sesiones Vendidas vs Usadas */}
        <div
          onClick={() => setActiveAdminTab('students')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#1e5631]/40 cursor-pointer transition shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Uso de Bonos</span>
            <span className="text-xl group-hover:scale-110 transition">🎟️</span>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-black text-[#54331c]">{packageUtilizationRate}%</span>
            <span className="text-xs text-[#7a5c43]">({totalSessionsUsed}/{totalSessionsPurchased})</span>
          </div>
          <div className="w-full bg-[#f2ece2] rounded-full h-1.5 mt-2.5 overflow-hidden">
            <div className="bg-[#54331c] h-1.5 rounded-full" style={{ width: `${packageUtilizationRate}%` }}></div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-[#7a5c43] font-semibold">
            <span>{totalSessionsRemaining} clases disponibles</span>
            <span className="text-[#1e5631] font-bold">{sessionPackages.length} paquetes</span>
          </div>
        </div>

        {/* KPI 4: Tasa de Asistencia en Pista */}
        <div
          onClick={() => setActiveAdminTab('lessons')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#1e5631]/40 cursor-pointer transition shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Tasa Asistencia</span>
            <span className="text-xl group-hover:scale-110 transition">🎯</span>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-black text-[#1e5631]">{attendanceRate}%</span>
            <span className="text-xs text-[#7a5c43]">efectiva</span>
          </div>
          <div className="w-full bg-[#f2ece2] rounded-full h-1.5 mt-2.5 overflow-hidden">
            <div className="bg-[#1e5631] h-1.5 rounded-full" style={{ width: `${attendanceRate}%` }}></div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-[#7a5c43] font-semibold">
            <span>{totalAttended} asistieron</span>
            <span className={totalNoShow > 0 ? 'text-red-700 font-bold' : 'text-[#1e5631]'}>
              {totalNoShow} inasistencias
            </span>
          </div>
        </div>

      </div>

      {/* Main Grid: Today's Lessons & Arenas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Today's Live Schedule */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-black text-[#2c1a0e] flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-[#1e5631]" />
                  <span>Clases de Hoy ({todayLessons.length} turnos programados)</span>
                </h3>
                <p className="text-xs text-[#7a5c43]">
                  Supervisa la pista, profesor asignado, caballo y pasa asistencia con descuento automático de bono.
                </p>
              </div>
              <button
                onClick={() => setActiveAdminTab('lessons')}
                className="text-xs font-black text-[#1e5631] hover:underline flex items-center space-x-1 cursor-pointer self-start sm:self-auto"
              >
                <span>Ver Calendario Completo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[#f0e8dc]">
              {todayLessons.map(l => (
                <div key={l.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono font-bold text-[#54331c] bg-[#ede3d5] px-2.5 py-1.5 rounded-xl shrink-0">
                      {l.startTime}
                    </span>
                    <div>
                      <div className="flex items-center space-x-2">
                        <strong className="text-[#2c1a0e] text-sm">{l.studentName}</strong>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                          l.isGroup ? 'bg-purple-100 text-purple-900' : 'bg-[#ede3d5] text-[#54331c]'
                        }`}>
                          {l.isGroup ? `Tanda ${l.participants?.length || 2} alumnos` : l.studentLevel}
                        </span>
                      </div>
                      <span className="text-[#7a5c43] text-xs">
                        Caballo: <strong className="text-[#1e5631]">{l.horseName}</strong> · Pista: <strong>{l.arena}</strong> · Instructor: {l.teacherName}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 self-end sm:self-center">
                    <span className={`px-2.5 py-1 rounded-xl text-[10px] font-bold ${
                      l.status === 'Completada'
                        ? 'bg-[#e8f5e9] text-[#1e5631]'
                        : l.status === 'Cancelada'
                        ? 'bg-red-50 text-red-700'
                        : 'bg-[#fdf0d5] text-[#8a5300]'
                    }`}>
                      {l.status}
                    </span>

                    <button
                      onClick={() => setSelectedLessonForAttendance(l)}
                      className="px-3 py-1.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white text-xs font-bold transition shadow-xs cursor-pointer flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Asistencia</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Horse Fatigue & Arenas Status */}
        <div className="space-y-4">
          
          {/* Fatigue of school horses */}
          <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-4 shadow-sm text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-[#2c1a0e] flex items-center space-x-2">
                <Activity className="w-4 h-4 text-[#1e5631]" />
                <span>Carga de Caballos de Escuela</span>
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#faf7f2] text-[#7a5c43]">
                {avgFatigue}% promedio
              </span>
            </div>

            <div className="space-y-3">
              {schoolHorsesList.map(h => {
                const currentMins = h.currentDailyMinutes || 0;
                const maxMins = h.maxDailyMinutes || 120;
                const pct = Math.round((currentMins / maxMins) * 100);
                const isHigh = pct >= 80;

                return (
                  <div key={h.id} className="p-3 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs text-[#2c1a0e]">{h.name}</strong>
                      <span className={`text-[10px] font-bold ${isHigh ? 'text-red-700' : 'text-[#1e5631]'}`}>
                        {currentMins}/{maxMins} min ({pct}%)
                      </span>
                    </div>
                    <div className="w-full bg-[#ede5d8] rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${isHigh ? 'bg-red-600' : 'bg-[#1e5631]'}`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Arenas Status */}
          <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-3 shadow-sm text-xs">
            <h3 className="text-sm font-black text-[#2c1a0e] flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-[#1e5631]" />
              <span>Pistas Disponibles ({(clubSettings.arenasAvailable || []).length})</span>
            </h3>

            <div className="space-y-2">
              {(clubSettings.arenasAvailable || []).map((arena, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-[#fbf9f4] border border-[#ebdccb] flex items-center justify-between">
                  <span className="text-xs text-[#2c1a0e] truncate font-medium">{arena}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#e8f5e9] text-[#1e5631] shrink-0">
                    Operativa
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Attendance Modal when clicked from Dashboard */}
      {selectedLessonForAttendance && (
        <LessonAttendanceModal
          lesson={selectedLessonForAttendance}
          isOpen={Boolean(selectedLessonForAttendance)}
          onClose={() => setSelectedLessonForAttendance(null)}
        />
      )}

    </div>
  );
};
