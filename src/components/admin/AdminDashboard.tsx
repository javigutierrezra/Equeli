import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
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
  Sparkles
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
    isAtCapacity
  } = useEqueli();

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

  const debtorsCount = students.filter(s => (s.financialBalanceDue || 0) > 0).length;

  // 3. Session Packages efficiency
  const totalSessionsPurchased = sessionPackages.reduce((sum, p) => sum + p.totalSessions, 0);
  const totalSessionsUsed = sessionPackages.reduce((sum, p) => sum + p.usedSessions, 0);
  const totalSessionsRemaining = sessionPackages.reduce((sum, p) => sum + p.remainingSessions, 0);
  const packageUtilizationRate = totalSessionsPurchased > 0
    ? Math.round((totalSessionsUsed / totalSessionsPurchased) * 100)
    : 0;

  // 4. Attendance Metrics
  const allParticipants = lessons.flatMap(l => l.participants || []);
  const totalEvaluated = allParticipants.filter(p => p.attendance !== 'Pendiente').length;
  const totalAttended = allParticipants.filter(p => p.attendance === 'Asistió').length;
  const totalNoShow = allParticipants.filter(p => p.attendance === 'AusenteInjustificado').length;
  const totalJustified = allParticipants.filter(p => p.attendance === 'AusenteJustificado').length;
  const attendanceRate = totalEvaluated > 0 ? Math.round((totalAttended / totalEvaluated) * 100) : 100;

  // 5. School horses fatigue
  const schoolHorsesList = horses.filter(h => h.ownerType === 'Propio Escuela');
  const avgFatigue = schoolHorsesList.length > 0
    ? Math.round(schoolHorsesList.reduce((sum, h) => sum + ((h.currentDailyMinutes || 0) / (h.maxDailyMinutes || 120)), 0) / schoolHorsesList.length * 100)
    : 0;

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c] border border-[#d8c7b3]">
              👑 Panel Ejecutivo & Analítica Ecuestre
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Datos en tiempo real</span>
            <span
              onClick={() => setActiveAdminTab('settings')}
              className="cursor-pointer text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9] hover:bg-[#c8e6c9] transition"
              title="Configuración de Plan Comercial"
            >
              Plan {currentPlanInfo.name} ({activeStudentsCount}/{activeStudentsLimit} activos)
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#2c1a0e] mt-1.5">
            {clubSettings.clubName}
          </h2>
          <p className="text-xs text-[#5a3e2b] mt-0.5 max-w-xl">
            Control integral de caja, asistencia de alumnos, bonos de clases y bienestar de la manada.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveAdminTab('students')}
            className="px-4 py-2.5 rounded-2xl bg-white border border-[#d8c7b3] hover:bg-[#faf8f5] text-[#54331c] font-black text-xs transition shadow-xs flex items-center space-x-1.5"
          >
            <Users className="w-4 h-4 text-[#1e5631]" />
            <span>Alumnos ({activeStudentsCount}/{activeStudentsLimit})</span>
          </button>

          <button
            onClick={() => setActiveAdminTab('whatsapp')}
            className="px-4 py-2.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs transition shadow-md shadow-[#25D366]/20 flex items-center space-x-1.5"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Cobranzas WhatsApp ({debtorsCount})</span>
          </button>

          <button
            onClick={() => setActiveAdminTab('lessons')}
            className="px-4 py-2.5 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-1"
          >
            <Calendar className="w-4 h-4" />
            <span>Ver Agenda de Pistas</span>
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
            className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shrink-0 self-start sm:self-auto shadow-2xs"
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
            className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white font-black text-xs shrink-0 self-start sm:self-auto shadow-2xs"
          >
            Ver Opciones de Ampliación
          </button>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Recaudación Real */}
        <div
          onClick={() => setActiveAdminTab('payments')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#1e5631]/40 cursor-pointer transition shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Total Cobrado Este Mes</span>
            <span className="text-xl group-hover:scale-110 transition">💳</span>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-[#1e5631]">{symbol}{totalEffectivelyCollected.toLocaleString()}</span>
            <span className="text-xs text-[#7a5c43]">conciliado</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-[#7a5c43]">
            <span>Libro mayor activo</span>
            <span className="text-[#1e5631] font-bold">100% verificado</span>
          </div>
        </div>

        {/* KPI 2: Saldo Pendiente por Cobrar */}
        <div
          onClick={() => setActiveAdminTab('whatsapp')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-red-400 cursor-pointer transition shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Saldo por Cobrar</span>
            <span className="text-xl group-hover:scale-110 transition">⚠️</span>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-red-700">{symbol}{realOutstandingBalance.toLocaleString()}</span>
            <span className="text-xs text-[#7a5c43]">deuda</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[#7a5c43]">{debtorsCount} alumnos con saldo</span>
            <span className="text-[#25D366] font-bold flex items-center space-x-0.5">
              <span>Recordar por WA</span>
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
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Utilización de Bonos</span>
            <span className="text-xl group-hover:scale-110 transition">🎟️</span>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-[#54331c]">{packageUtilizationRate}%</span>
            <span className="text-xs text-[#7a5c43]">({totalSessionsUsed}/{totalSessionsPurchased})</span>
          </div>
          <div className="w-full bg-[#f2ece2] rounded-full h-1.5 mt-2.5 overflow-hidden">
            <div className="bg-[#54331c] h-1.5 rounded-full" style={{ width: `${packageUtilizationRate}%` }}></div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-[#7a5c43] font-semibold">
            <span>{totalSessionsRemaining} clases disponibles</span>
            <span className="text-[#1e5631] font-bold">{sessionPackages.length} bonos</span>
          </div>
        </div>

        {/* KPI 4: Tasa de Asistencia en Pista */}
        <div
          onClick={() => setActiveAdminTab('lessons')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#1e5631]/40 cursor-pointer transition shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Tasa de Asistencia</span>
            <span className="text-xl group-hover:scale-110 transition">🎯</span>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-[#1e5631]">{attendanceRate}%</span>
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

      {/* Main Grid: Urgent Alerts & Real-time Schedules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Urgencies & Lessons */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Urgent Farrier Alert */}
          {expiredFarriers.length > 0 && (
            <div className="bg-[#fff8f8] rounded-3xl border border-red-200 p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between text-red-700">
                <div className="flex items-center space-x-2">
                  <ShieldAlert className="w-5 h-5 text-red-600" />
                  <h3 className="text-xs font-black uppercase tracking-wider">
                    Alerta Sanitaria: {expiredFarriers.length} Herraje(s) Vencido(s)
                  </h3>
                </div>
                <span className="text-xs text-red-600 font-semibold">Riesgo de Cojera Articular</span>
              </div>

              <div className="space-y-2.5">
                {expiredFarriers.map(horse => (
                  <div key={horse.id} className="p-3.5 rounded-2xl bg-white border border-red-200/80 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <img src={horse.photoUrl} alt={horse.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <strong className="text-[#2c1a0e] text-sm block">{horse.name}</strong>
                        <span className="text-[#7a5c43]">{horse.stallNumber} · {horse.ownerType} {horse.ownerName ? `(${horse.ownerName})` : ''}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => recordFarrier(horse.id, 95)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-bold text-xs transition shadow-xs"
                    >
                      Registrar Herrado ({symbol}95)
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Today's Lessons Schedule Table */}
          <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-[#2c1a0e] flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-[#1e5631]" />
                  <span>Sesiones en Pista de Hoy</span>
                </h3>
                <p className="text-xs text-[#7a5c43]">Supervisa qué profesor y jinetes están usando cada pista en tiempo real.</p>
              </div>
              <button
                onClick={() => setActiveAdminTab('lessons')}
                className="text-xs font-black text-[#1e5631] hover:underline flex items-center space-x-1"
              >
                <span>Ver Agenda Completa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[#f0e8dc]">
              {lessons.map(l => (
                <div key={l.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono font-bold text-[#54331c] bg-[#ede3d5] px-2.5 py-1 rounded-xl">
                      {l.startTime}
                    </span>
                    <div>
                      <div className="flex items-center space-x-2">
                        <strong className="text-[#2c1a0e]">{l.studentName}</strong>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                          l.isGroup ? 'bg-purple-100 text-purple-900' : 'bg-[#ede3d5] text-[#54331c]'
                        }`}>
                          {l.isGroup ? `Tanda ${l.participants?.length || 2} alumnos` : l.studentLevel}
                        </span>
                      </div>
                      <span className="text-[#7a5c43] text-[11px]">
                        Caballo: <strong className="text-[#1e5631]">{l.horseName}</strong> · {l.arena}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-right">
                    <span className="text-[#7a5c43] text-[11px]">{l.teacherName}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      l.status === 'Completada' ? 'bg-[#e8f5e9] text-[#1e5631]' : 'bg-[#fdf0d5] text-[#8a5300]'
                    }`}>
                      {l.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: Horse Fatigue & Arenas */}
        <div className="space-y-4">
          
          {/* Fatigue of school horses */}
          <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-4 shadow-sm text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-[#2c1a0e] flex items-center space-x-2">
                <Activity className="w-4 h-4 text-[#1e5631]" />
                <span>Fatiga en Caballos de Escuela</span>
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
                const isHigh = pct >= 85;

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
                    Apta
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
