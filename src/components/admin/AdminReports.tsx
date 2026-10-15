import React, { useState, useMemo } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  BarChart3,
  Calendar,
  Filter,
  Download,
  Printer,
  DollarSign,
  TrendingUp,
  Activity,
  Users,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  ArrowRight
} from 'lucide-react';

export const AdminReports: React.FC = () => {
  const {
    invoices,
    accountMovements,
    sessionPackages,
    lessons,
    students,
    teachers,
    horses,
    clubSettings,
    formatMoney
  } = useEqueli();

  // Filters
  const [period, setPeriod] = useState<'month' | 'quarter' | 'year' | 'all'>('month');
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>('all');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [selectedHorseId, setSelectedHorseId] = useState<string>('all');

  // Filtered Lessons
  const filteredLessons = useMemo(() => {
    return lessons.filter(l => {
      if (selectedTeacherId !== 'all' && l.teacherId !== selectedTeacherId) return false;
      if (selectedDiscipline !== 'all' && l.discipline !== selectedDiscipline) return false;
      if (selectedHorseId !== 'all' && l.horseId !== selectedHorseId) return false;
      return true;
    });
  }, [lessons, selectedTeacherId, selectedDiscipline, selectedHorseId]);

  // Financial Metrics
  const filteredInvoices = useMemo(() => {
    return invoices;
  }, [invoices]);

  const totalInvoiced = filteredInvoices.reduce((sum, i) => sum + i.amount, 0);
  const totalCollected = filteredInvoices.filter(i => i.status === 'Pagado').reduce((sum, i) => sum + i.amount, 0);
  const totalPending = filteredInvoices.filter(i => i.status === 'Pendiente').reduce((sum, i) => sum + i.amount, 0);

  // Collections by Category
  const categoryBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    for (const inv of filteredInvoices) {
      const cat = inv.category || 'Varios';
      map.set(cat, (map.get(cat) || 0) + (inv.status === 'Pagado' ? inv.amount : 0));
    }
    return Array.from(map.entries()).map(([name, amount]) => ({ name, amount }));
  }, [filteredInvoices]);

  // Attendance breakdown
  const participants = filteredLessons.flatMap(l => l.participants || []);
  const attendedCount = participants.filter(p => p.attendance === 'Asistió').length;
  const noShowCount = participants.filter(p => p.attendance === 'AusenteInjustificado').length;
  const justifiedCount = participants.filter(p => p.attendance === 'AusenteJustificado').length;
  const pendingAttendanceCount = participants.filter(p => p.attendance === 'Pendiente').length;
  const totalEvaluated = attendedCount + noShowCount + justifiedCount;
  const effectiveRate = totalEvaluated > 0 ? Math.round((attendedCount / totalEvaluated) * 100) : 100;

  // Arenas Occupancy
  const arenaOccupancy = useMemo(() => {
    const map = new Map<string, number>();
    for (const l of filteredLessons) {
      const arena = l.arena || 'Pista Principal';
      map.set(arena, (map.get(arena) || 0) + 1);
    }
    return Array.from(map.entries()).map(([name, count]) => ({
      name,
      count,
      pct: filteredLessons.length > 0 ? Math.round((count / filteredLessons.length) * 100) : 0
    }));
  }, [filteredLessons]);

  // Horse workload breakdown
  const horseWorkload = useMemo(() => {
    return horses.map(h => {
      const horseLessons = filteredLessons.filter(l => l.horseId === h.id);
      const minutesWorked = horseLessons.reduce((sum, l) => sum + (l.durationMinutes || 45), 0);
      return {
        id: h.id,
        name: h.name,
        breed: h.breed,
        stall: h.stallNumber,
        ownerType: h.ownerType,
        lessonsCount: horseLessons.length,
        minutesWorked,
        farrierStatus: h.farrierStatus
      };
    }).sort((a, b) => b.minutesWorked - a.minutesWorked);
  }, [horses, filteredLessons]);

  // Teachers workload
  const teacherWorkload = useMemo(() => {
    return teachers.map(t => {
      const tLessons = filteredLessons.filter(l => l.teacherId === t.id);
      const attended = tLessons.flatMap(l => l.participants || []).filter(p => p.attendance === 'Asistió').length;
      return {
        id: t.id,
        name: t.name,
        specialty: t.specialty,
        lessonsCount: tLessons.length,
        studentsCount: t.totalStudentsActive || 0,
        attendedClasses: attended
      };
    });
  }, [teachers, filteredLessons]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3]">
              Informes Ejecutivos & Auditoría
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Consolidado para Dirección</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] mt-1 flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-[#1e5631]" />
            <span>Informes de Actividad, Finanzas y Manada</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-0.5">
            Analítica de ingresos recaudados, ocupación de pistas, control de bonos y carga de trabajo de los caballos.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-2xl bg-[#ede3d5] hover:bg-[#e0d2c1] text-[#2c1a0e] font-black text-xs transition shadow-xs flex items-center space-x-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#1e5631]" />
            <span>Imprimir / Exportar PDF</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-[#e8ded3] shadow-xs space-y-3">
        <div className="flex items-center space-x-2 text-xs font-black text-[#2c1a0e]">
          <Filter className="w-4 h-4 text-[#1e5631]" />
          <span>Filtros de Análisis</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="text-[11px] font-bold text-[#7a5c43] block mb-1">Periodo:</label>
            <select
              value={period}
              onChange={e => setPeriod(e.target.value as any)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-2.5 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            >
              <option value="month">Este Mes (Octubre 2026)</option>
              <option value="quarter">Último Trimestre</option>
              <option value="year">Año 2026</option>
              <option value="all">Todo el Historial</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-[#7a5c43] block mb-1">Profesor:</label>
            <select
              value={selectedTeacherId}
              onChange={e => setSelectedTeacherId(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-2.5 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            >
              <option value="all">Todos los Profesores</option>
              {teachers.map(t => (
                <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-[#7a5c43] block mb-1">Disciplina:</label>
            <select
              value={selectedDiscipline}
              onChange={e => setSelectedDiscipline(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-2.5 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            >
              <option value="all">Todas las Disciplinas</option>
              <option value="Salto">Salto de Obstáculos</option>
              <option value="Doma Clásica">Doma Clásica</option>
              <option value="Iniciación">Iniciación Infantil</option>
              <option value="Polo">Polo</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-[#7a5c43] block mb-1">Caballo:</label>
            <select
              value={selectedHorseId}
              onChange={e => setSelectedHorseId(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-2.5 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            >
              <option value="all">Todos los Caballos</option>
              {horses.map(h => (
                <option key={h.id} value={h.id}>{h.name} ({h.ownerType})</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-[#e8ded3] shadow-xs space-y-1">
          <span className="text-[10px] font-black uppercase text-[#7a5c43]">Total Recaudado</span>
          <div className="text-2xl font-black text-[#1e5631]">{formatMoney(totalCollected)}</div>
          <span className="text-[11px] text-[#7a5c43] block">Pagos conciliados</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#e8ded3] shadow-xs space-y-1">
          <span className="text-[10px] font-black uppercase text-red-700">Saldo Pendiente</span>
          <div className="text-2xl font-black text-red-700">{formatMoney(totalPending)}</div>
          <span className="text-[11px] text-[#7a5c43] block">Cuotas y bonos por cobrar</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#e8ded3] shadow-xs space-y-1">
          <span className="text-[10px] font-black uppercase text-[#7a5c43]">Clases Analizadas</span>
          <div className="text-2xl font-black text-[#2c1a0e]">{filteredLessons.length}</div>
          <span className="text-[11px] text-[#7a5c43] block">{participants.length} participaciones</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#e8ded3] shadow-xs space-y-1">
          <span className="text-[10px] font-black uppercase text-[#1e5631]">Tasa Asistencia</span>
          <div className="text-2xl font-black text-[#1e5631]">{effectiveRate}%</div>
          <span className="text-[11px] text-[#7a5c43] block">{attendedCount} asistieron</span>
        </div>
      </div>

      {/* Section 1: Financial & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Breakdown */}
        <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
            <h3 className="font-black text-base text-[#2c1a0e] flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-[#1e5631]" />
              <span>Ingresos Cobrados por Categoría</span>
            </h3>
            <span className="text-xs font-bold text-[#1e5631]">{formatMoney(totalCollected)}</span>
          </div>

          <div className="space-y-3">
            {categoryBreakdown.map((cat, idx) => {
              const pct = totalCollected > 0 ? Math.round((cat.amount / totalCollected) * 100) : 0;
              return (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#2c1a0e]">{cat.name}</span>
                    <span className="font-mono font-bold text-[#1e5631]">{formatMoney(cat.amount)} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-[#f2ece2] rounded-full h-2 overflow-hidden">
                    <div className="bg-[#1e5631] h-2 rounded-full" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Arenas Utilization */}
        <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
            <h3 className="font-black text-base text-[#2c1a0e] flex items-center space-x-2">
              <Layers className="w-4 h-4 text-[#1e5631]" />
              <span>Ocupación de Pistas de Entrenamiento</span>
            </h3>
            <span className="text-xs font-bold text-[#7a5c43]">{filteredLessons.length} turnos</span>
          </div>

          <div className="space-y-3">
            {arenaOccupancy.map((arena, idx) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#2c1a0e]">{arena.name}</span>
                  <span className="font-mono font-bold text-[#54331c]">{arena.count} clases ({arena.pct}%)</span>
                </div>
                <div className="w-full bg-[#ede5d8] rounded-full h-2 overflow-hidden">
                  <div className="bg-[#54331c] h-2 rounded-full" style={{ width: `${arena.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Section 2: Horse Workload Table */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <div>
            <h3 className="font-black text-base text-[#2c1a0e] flex items-center space-x-2">
              <Activity className="w-4 h-4 text-[#1e5631]" />
              <span>Utilización y Carga de Trabajo de los Caballos</span>
            </h3>
            <p className="text-xs text-[#7a5c43]">Control de minutos acumulados en pista y estado de herraje para prevenir sobreesfuerzos.</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-[#ede5d8] text-[#54331c] rounded-xl">
            {horses.length} caballos registrados
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#faf7f2] text-[#7a5c43] font-bold border-b border-[#e8ded3]">
              <tr>
                <th className="p-3 rounded-l-xl">Caballo</th>
                <th className="p-3">Régimen</th>
                <th className="p-3">Box</th>
                <th className="p-3 text-center">Clases en Periodo</th>
                <th className="p-3 text-center">Minutos en Pista</th>
                <th className="p-3 text-center rounded-r-xl">Estado Herraje</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0e8dc]">
              {horseWorkload.map(h => (
                <tr key={h.id} className="hover:bg-[#fbf9f6] transition">
                  <td className="p-3 font-black text-[#2c1a0e]">{h.name}</td>
                  <td className="p-3 text-[#5a3e2b]">{h.ownerType}</td>
                  <td className="p-3 font-mono text-[#7a5c43]">{h.stall}</td>
                  <td className="p-3 text-center font-bold">{h.lessonsCount}</td>
                  <td className="p-3 text-center">
                    <span className="font-mono font-bold text-[#1e5631]">{h.minutesWorked} min</span>
                  </td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      h.farrierStatus === 'Al día'
                        ? 'bg-[#e8f5e9] text-[#1e5631]'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {h.farrierStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3: Teacher Activity Table */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <div>
            <h3 className="font-black text-base text-[#2c1a0e] flex items-center space-x-2">
              <Users className="w-4 h-4 text-[#1e5631]" />
              <span>Rendimiento y Actividad de Profesores</span>
            </h3>
            <p className="text-xs text-[#7a5c43]">Total de clases impartidas y asistencias confirmadas por cada instructor.</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-[#ede5d8] text-[#54331c] rounded-xl">
            {teachers.length} profesores
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {teacherWorkload.map(t => (
            <div key={t.id} className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-2 text-xs">
              <strong className="text-sm font-black text-[#2c1a0e] block">{t.name}</strong>
              <span className="text-[11px] text-[#7a5c43] block">{t.specialty}</span>
              <div className="pt-2 border-t border-[#ebdccb] grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Clases asignadas:</span>
                  <span className="font-black text-sm text-[#54331c]">{t.lessonsCount}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Alumnos evaluados:</span>
                  <span className="font-black text-sm text-[#1e5631]">{t.attendedClasses}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
