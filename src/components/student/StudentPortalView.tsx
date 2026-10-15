import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  User,
  MapPin,
  ChevronRight,
  ShieldCheck,
  Star,
  Award,
  ArrowRight
} from 'lucide-react';

export const StudentPortalView: React.FC = () => {
  const {
    students,
    teachers,
    activeStudent,
    setActiveStudent,
    lessons,
    sessionPackages,
    accountMovements,
    clubSettings,
    formatMoney,
    logoutToLanding,
    setUserRole
  } = useEqueli();

  const student = activeStudent || students[0];
  const assignedTeacher = teachers.find(t => t.id === student?.assignedTeacherId);
  const symbol = clubSettings.rules?.currencySymbol || '$';

  // Student's lessons
  const myLessons = lessons.filter(l =>
    l.studentId === student.id ||
    (l.participants && l.participants.some(p => p.studentId === student.id))
  );

  const upcomingLessons = myLessons.filter(l => l.status === 'Programada');
  const pastLessons = myLessons.filter(l => l.status === 'Completada');

  // Student's active package
  const activePackage = sessionPackages.find(p => p.studentId === student.id && p.status === 'Activo') ||
    sessionPackages.find(p => p.studentId === student.id);

  // Student's movements
  const myMovements = accountMovements.filter(m => m.studentId === student.id);

  const remainingSessions = student.sessionBalance || (activePackage ? activePackage.remainingSessions : 0);
  const totalSessions = activePackage ? activePackage.totalSessions : 8;
  const usedSessions = activePackage ? activePackage.usedSessions : (student.totalSessionsUsed || 0);
  const progressPct = totalSessions > 0 ? Math.min(Math.round((remainingSessions / totalSessions) * 100), 100) : 0;

  const debt = student.financialBalanceDue || 0;
  const isUpToDate = debt === 0;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Student Welcome Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={student.photoUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80'}
            alt={student.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#1e5631]/20 shadow-xs"
          />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]">
                Portal del Jinete & Apoderado
              </span>
              <span className="text-xs text-[#7a5c43] font-medium">Nivel {student.level}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#2c1a0e] mt-1">
              {student.name}
            </h2>
            <p className="text-xs text-[#7a5c43] mt-0.5">
              Profesor asignado: <strong>{assignedTeacher?.name || 'Profesor Titular'}</strong> · {student.activePlan}
            </p>
          </div>
        </div>

        {/* Demo Switcher for students */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 text-xs">
          <select
            value={student.id}
            onChange={(e) => {
              const found = students.find(s => s.id === e.target.value);
              if (found) setActiveStudent(found);
            }}
            className="bg-[#faf7f2] border border-[#e8ded3] rounded-xl px-3 py-2 text-xs font-bold text-[#54331c] focus:outline-none focus:border-[#1e5631]"
          >
            {students.map(s => (
              <option key={s.id} value={s.id}>Ver como: {s.name}</option>
            ))}
          </select>

          <button
            onClick={() => setUserRole('admin')}
            className="px-4 py-2 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-bold text-xs transition shadow-xs"
          >
            Volver a Admin
          </button>
        </div>
      </div>

      {/* Main KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Card 1: Sesiones Disponibles */}
        <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-[#7a5c43]">Bono de Clases Activo</span>
            <span className="text-xl">🎟️</span>
          </div>

          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black text-[#1e5631]">{remainingSessions}</span>
            <span className="text-xs text-[#7a5c43]">clases disponibles de {totalSessions}</span>
          </div>

          <div className="space-y-1">
            <div className="w-full bg-[#f2ece2] rounded-full h-2 overflow-hidden">
              <div
                className={`h-2 rounded-full ${remainingSessions <= 1 ? 'bg-amber-600' : 'bg-[#1e5631]'}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#7a5c43] pt-0.5">
              <span>{usedSessions} clases tomadas</span>
              <span>{activePackage ? `Vence: ${activePackage.expirationDate}` : 'Vigente'}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Estado de Cuenta */}
        <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-[#7a5c43]">Estado de Cuenta</span>
            <CreditCard className="w-5 h-5 text-[#1e5631]" />
          </div>

          <div>
            <div className="flex items-baseline space-x-2">
              <span className={`text-4xl font-black ${isUpToDate ? 'text-[#1e5631]' : 'text-red-700'}`}>
                {isUpToDate ? 'Al Día' : formatMoney(debt)}
              </span>
            </div>
            <p className="text-xs text-[#7a5c43] mt-1">
              {isUpToDate
                ? 'No tienes saldos pendientes en el club.'
                : 'Saldo pendiente de abono por clases o pensión.'}
            </p>
          </div>

          <div className="pt-1 text-[11px] text-[#7a5c43] border-t border-[#f0e8dc] flex items-center justify-between">
            <span>Cuota base mensual:</span>
            <strong className="font-mono text-[#2c1a0e]">{formatMoney(student.monthlyFee || 15000)}</strong>
          </div>
        </div>

        {/* Card 3: Datos de Contacto & Apoderado */}
        <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-[#7a5c43]">Tutor Responsable</span>
            <User className="w-5 h-5 text-[#1e5631]" />
          </div>

          <div className="space-y-1.5 text-xs text-[#5a3e2b]">
            <div>
              <strong className="text-sm font-bold text-[#2c1a0e] block">{student.guardianName || student.name}</strong>
              <span className="text-[11px] text-[#7a5c43]">WhatsApp: {student.guardianPhone || '+56 9 6844 9779'}</span>
            </div>
            <div className="pt-2 border-t border-[#f0e8dc] text-[11px] text-[#7a5c43]">
              <span>Centro: <strong>{clubSettings.clubName}</strong></span>
            </div>
          </div>
        </div>

      </div>

      {/* Grid: Upcoming Lessons & Attendance History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Upcoming Lessons */}
        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
            <h3 className="font-black text-base text-[#2c1a0e] flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-[#1e5631]" />
              <span>Próximas Clases Agendadas</span>
            </h3>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631]">
              {upcomingLessons.length} turnos
            </span>
          </div>

          {upcomingLessons.length === 0 ? (
            <p className="text-xs text-[#7a5c43] py-4">No tienes clases agendadas en los próximos días.</p>
          ) : (
            <div className="space-y-3">
              {upcomingLessons.map(l => (
                <div key={l.id} className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm text-[#2c1a0e] flex items-center space-x-1.5">
                      <Clock className="w-4 h-4 text-[#1e5631]" />
                      <span>{l.date} · {l.startTime}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#fdf0d5] text-[#8a5300] font-black text-[10px]">
                      {l.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-[#5a3e2b] pt-1 border-t border-[#ede5d8]">
                    <div>
                      <span className="text-[#8a6e57] block">Caballo asignado:</span>
                      <strong className="text-[#1e5631]">{l.horseName}</strong>
                    </div>
                    <div>
                      <span className="text-[#8a6e57] block">Pista & Picadero:</span>
                      <strong className="text-[#2c1a0e]">{l.arena}</strong>
                    </div>
                    <div>
                      <span className="text-[#8a6e57] block">Profesor:</span>
                      <span>{l.teacherName}</span>
                    </div>
                    <div>
                      <span className="text-[#8a6e57] block">Disciplina:</span>
                      <span>{l.discipline} ({l.durationMinutes} min)</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past Lessons & Attendance */}
        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
            <h3 className="font-black text-base text-[#2c1a0e] flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-[#1e5631]" />
              <span>Historial de Asistencias & Clases</span>
            </h3>
            <span className="text-xs font-bold text-[#7a5c43]">
              {pastLessons.length} realizadas
            </span>
          </div>

          {pastLessons.length === 0 ? (
            <p className="text-xs text-[#7a5c43] py-4">Aún no se registran clases completadas este mes.</p>
          ) : (
            <div className="divide-y divide-[#f0e8dc]">
              {pastLessons.map(l => {
                const part = l.participants?.find(p => p.studentId === student.id);
                const att = part?.attendance || l.attendance || 'Asistió';

                return (
                  <div key={l.id} className="py-3 flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <strong className="text-[#2c1a0e]">{l.date} · {l.startTime}</strong>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          att === 'Asistió'
                            ? 'bg-[#e8f5e9] text-[#1e5631]'
                            : 'bg-blue-50 text-blue-700'
                        }`}>
                          {att}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#7a5c43] block">
                        🐎 {l.horseName} · {l.discipline} con {l.teacherName}
                      </span>
                      {part?.notes && (
                        <p className="text-[11px] text-[#54331c] italic bg-[#faf7f2] p-1.5 rounded-lg border border-[#ebdccb]">
                          Nota del profesor: "{part.notes}"
                        </p>
                      )}
                    </div>

                    <span className="text-[10px] text-[#1e5631] font-bold shrink-0">
                      1 sesión descontada
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      {/* Movement Ledger */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <h3 className="font-black text-base text-[#2c1a0e] flex items-center space-x-2">
            <Clock className="w-5 h-5 text-[#1e5631]" />
            <span>Movimientos de Cuenta & Consumo de Clases</span>
          </h3>
          <span className="text-xs text-[#7a5c43]">Transparencia contable</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#faf7f2] text-[#7a5c43] font-bold border-b border-[#e8ded3]">
              <tr>
                <th className="p-3">Fecha</th>
                <th className="p-3">Concepto</th>
                <th className="p-3 text-center">Tipo</th>
                <th className="p-3 text-center">Sesiones</th>
                <th className="p-3 text-right">Saldo Restante</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0e8dc]">
              {myMovements.map(m => (
                <tr key={m.id} className="hover:bg-[#fbf9f6] transition">
                  <td className="p-3 font-mono text-[#5a3e2b]">{m.date}</td>
                  <td className="p-3 text-[#2c1a0e] font-bold">{m.concept}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      m.type === 'PagoRecibido'
                        ? 'bg-[#e8f5e9] text-[#1e5631]'
                        : m.type === 'ConsumoSesion'
                        ? 'bg-[#ede5d8] text-[#54331c]'
                        : 'bg-purple-50 text-purple-800'
                    }`}>
                      {m.type}
                    </span>
                  </td>
                  <td className="p-3 text-center font-bold">
                    {m.sessionsChange !== 0 ? (
                      <span className={m.sessionsChange < 0 ? 'text-red-700' : 'text-[#1e5631]'}>
                        {m.sessionsChange > 0 ? `+${m.sessionsChange}` : m.sessionsChange}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="p-3 text-right font-black text-[#1e5631]">
                    {m.remainingSessionsAfter !== undefined ? `${m.remainingSessionsAfter} clases` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
