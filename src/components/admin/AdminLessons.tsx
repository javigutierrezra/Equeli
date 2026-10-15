import React, { useState, useMemo } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Lesson } from '../../types/equeli';
import { LessonAttendanceModal } from './LessonAttendanceModal';
import { RescheduleLessonModal } from '../teacher/RescheduleLessonModal';
import {
  Plus,
  MapPin,
  CheckCircle2,
  Calendar as CalendarIcon,
  Users,
  User,
  AlertTriangle,
  RotateCcw,
  Ban,
  ChevronLeft,
  ChevronRight,
  Filter,
  List,
  Grid,
  Clock,
  Sparkles
} from 'lucide-react';

interface AdminLessonsProps {
  onOpenNewLesson: () => void;
}

type ViewMode = 'list' | 'month' | 'week' | 'day';

export const AdminLessons: React.FC<AdminLessonsProps> = ({ onOpenNewLesson }) => {
  const { lessons, teachers, horses, clubSettings, reprogramOrCancelLesson } = useEqueli();

  // Navigation & View Mode
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 9, 14)); // October 14, 2026
  const [selectedDateStr, setSelectedDateStr] = useState<string>('2026-10-14');

  // Filters
  const [arenaFilter, setArenaFilter] = useState<string>('all');
  const [teacherFilter, setTeacherFilter] = useState<string>('all');
  const [horseFilter, setHorseFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'individual' | 'group'>('all');

  // Modals & feedback
  const [selectedLessonForAttendance, setSelectedLessonForAttendance] = useState<Lesson | null>(null);
  const [reschedulingLesson, setReschedulingLesson] = useState<Lesson | null>(null);
  const [actionLesson, setActionLesson] = useState<Lesson | null>(null);
  const [actionType, setActionType] = useState<'reprogramar' | 'cancelar'>('cancelar');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [actionReason, setActionReason] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Date helpers
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrev = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(year, month - 1, 1));
    } else if (viewMode === 'week') {
      const d = new Date(currentDate);
      d.setDate(d.getDate() - 7);
      setCurrentDate(d);
    } else {
      const d = new Date(currentDate);
      d.setDate(d.getDate() - 1);
      setCurrentDate(d);
      setSelectedDateStr(d.toISOString().split('T')[0]);
    }
  };

  const handleNext = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(year, month + 1, 1));
    } else if (viewMode === 'week') {
      const d = new Date(currentDate);
      d.setDate(d.getDate() + 7);
      setCurrentDate(d);
    } else {
      const d = new Date(currentDate);
      d.setDate(d.getDate() + 1);
      setCurrentDate(d);
      setSelectedDateStr(d.toISOString().split('T')[0]);
    }
  };

  const handleToday = () => {
    const today = new Date(2026, 9, 14);
    setCurrentDate(today);
    setSelectedDateStr('2026-10-14');
  };

  // Filtered lessons
  const filteredLessons = useMemo(() => {
    return lessons.filter(l => {
      if (arenaFilter !== 'all' && l.arena !== arenaFilter) return false;
      if (teacherFilter !== 'all' && l.teacherId !== teacherFilter && l.teacherName !== teacherFilter) return false;
      if (horseFilter !== 'all' && l.horseId !== horseFilter && (!l.participants || !l.participants.some(p => p.horseId === horseFilter))) return false;
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if (typeFilter === 'individual' && l.isGroup) return false;
      if (typeFilter === 'group' && !l.isGroup) return false;
      return true;
    });
  }, [lessons, arenaFilter, teacherFilter, horseFilter, statusFilter, typeFilter]);

  // Map of date string -> lessons
  const lessonsByDate = useMemo(() => {
    const map = new Map<string, Lesson[]>();
    filteredLessons.forEach(l => {
      const list = map.get(l.date) || [];
      list.push(l);
      map.set(l.date, list);
    });
    return map;
  }, [filteredLessons]);

  // Calendar month days calculation (Monday as 1st day)
  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    let startDayOfWeek = firstDayOfMonth.getDay() - 1;
    if (startDayOfWeek === -1) startDayOfWeek = 6;

    const days: { dateStr: string; dayNum: number; isCurrentMonth: boolean }[] = [];

    // Prev month padding
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const d = prevMonthLastDay - i;
      const prevDate = new Date(year, month - 1, d);
      const iso = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({ dateStr: iso, dayNum: d, isCurrentMonth: false });
    }

    // Current month days
    for (let d = 1; d <= lastDayOfMonth.getDate(); d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({ dateStr: iso, dayNum: d, isCurrentMonth: true });
    }

    // Next month padding to fill complete weeks
    const remaining = 7 - (days.length % 7);
    if (remaining < 7) {
      for (let d = 1; d <= remaining; d++) {
        const nextDate = new Date(year, month + 1, d);
        const iso = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        days.push({ dateStr: iso, dayNum: d, isCurrentMonth: false });
      }
    }

    return days;
  }, [year, month]);

  // Week days calculation
  const weekDays = useMemo(() => {
    const d = new Date(currentDate);
    let day = d.getDay() - 1;
    if (day === -1) day = 6;
    d.setDate(d.getDate() - day);

    const result = [];
    for (let i = 0; i < 7; i++) {
      const wDate = new Date(d);
      wDate.setDate(d.getDate() + i);
      const iso = `${wDate.getFullYear()}-${String(wDate.getMonth() + 1).padStart(2, '0')}-${String(wDate.getDate()).padStart(2, '0')}`;
      result.push({
        date: wDate,
        dateStr: iso,
        dayName: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'][i],
        dayNum: wDate.getDate()
      });
    }
    return result;
  }, [currentDate]);

  // Reprogram / Cancel handler
  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionLesson) return;

    const res = reprogramOrCancelLesson(
      actionLesson.id,
      actionType,
      newDate,
      newTime,
      actionReason
    );

    setFeedbackMsg(res.message);
    setActionLesson(null);
    setActionReason('');
    setTimeout(() => setFeedbackMsg(''), 6000);
  };

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]">
              Equeli SaaS · Calendario Global
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Control Central de Turnos & Pistas</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] mt-1 flex items-center space-x-2">
            <span>📅 Agenda Global & Calendario Central</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-0.5">
            Supervisa las clases de todos los profesores, pistas y caballos con vistas mensual, semanal y diaria.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* View switcher */}
          <div className="flex items-center p-1 bg-[#faf7f2] rounded-2xl border border-[#e8ded3]">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-xl font-black text-xs transition flex items-center space-x-1.5 ${
                viewMode === 'list'
                  ? 'bg-[#1e5631] text-white shadow-xs'
                  : 'text-[#7a5c43] hover:text-[#2c1a0e]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Lista</span>
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1.5 rounded-xl font-black text-xs transition flex items-center space-x-1.5 ${
                viewMode === 'month'
                  ? 'bg-[#1e5631] text-white shadow-xs'
                  : 'text-[#7a5c43] hover:text-[#2c1a0e]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Mes</span>
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1.5 rounded-xl font-black text-xs transition flex items-center space-x-1.5 ${
                viewMode === 'week'
                  ? 'bg-[#1e5631] text-white shadow-xs'
                  : 'text-[#7a5c43] hover:text-[#2c1a0e]'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Semana</span>
            </button>
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1.5 rounded-xl font-black text-xs transition flex items-center space-x-1.5 ${
                viewMode === 'day'
                  ? 'bg-[#1e5631] text-white shadow-xs'
                  : 'text-[#7a5c43] hover:text-[#2c1a0e]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Día</span>
            </button>
          </div>

          <button
            onClick={onOpenNewLesson}
            className="px-5 py-2.5 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Programar Turno</span>
          </button>
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-4 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Global Filter Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#e8ded3] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-[#2c1a0e] flex items-center space-x-1.5">
            <Filter className="w-3.5 h-3.5 text-[#54331c]" />
            <span>Filtros Globales de Agenda:</span>
          </span>
          <span className="text-[11px] text-[#7a5c43]">
            Mostrando <strong>{filteredLessons.length}</strong> de {lessons.length} turnos registrados
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
          {/* Arena Filter */}
          <div>
            <label className="block text-[10px] font-bold text-[#7a5c43] uppercase mb-1">Pista</label>
            <select
              value={arenaFilter}
              onChange={e => setArenaFilter(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e8ded3] rounded-xl px-2.5 py-1.5 text-[#2c1a0e] font-medium"
            >
              <option value="all">Todas las Pistas</option>
              {(clubSettings.arenasAvailable || []).map(a => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          {/* Teacher Filter */}
          <div>
            <label className="block text-[10px] font-bold text-[#7a5c43] uppercase mb-1">Profesor</label>
            <select
              value={teacherFilter}
              onChange={e => setTeacherFilter(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e8ded3] rounded-xl px-2.5 py-1.5 text-[#2c1a0e] font-medium"
            >
              <option value="all">Todos los Profesores</option>
              {teachers.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          {/* Horse Filter */}
          <div>
            <label className="block text-[10px] font-bold text-[#7a5c43] uppercase mb-1">Caballo</label>
            <select
              value={horseFilter}
              onChange={e => setHorseFilter(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e8ded3] rounded-xl px-2.5 py-1.5 text-[#2c1a0e] font-medium"
            >
              <option value="all">Todos los Caballos</option>
              {horses.map(h => (
                <option key={h.id} value={h.id}>{h.name}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[10px] font-bold text-[#7a5c43] uppercase mb-1">Estado</label>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e8ded3] rounded-xl px-2.5 py-1.5 text-[#2c1a0e] font-medium"
            >
              <option value="all">Todos los Estados</option>
              <option value="Programada">Programadas</option>
              <option value="En curso">En curso</option>
              <option value="Completada">Completadas</option>
              <option value="Reprogramada">Reprogramadas</option>
              <option value="Cancelada">Canceladas</option>
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <label className="block text-[10px] font-bold text-[#7a5c43] uppercase mb-1">Modalidad</label>
            <select
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value as any)}
              className="w-full bg-[#faf7f2] border border-[#e8ded3] rounded-xl px-2.5 py-1.5 text-[#2c1a0e] font-medium"
            >
              <option value="all">Todas las Modalidades</option>
              <option value="individual">Individuales</option>
              <option value="group">Tandas Grupales</option>
            </select>
          </div>
        </div>
      </div>

      {/* Date Navigation Bar (for month, week, day views) */}
      {viewMode !== 'list' && (
        <div className="bg-white p-4 rounded-3xl border border-[#e8ded3] shadow-xs flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] hover:bg-[#faf7f2] border border-[#e8ded3] transition"
              title="Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] hover:bg-[#faf7f2] border border-[#e8ded3] transition"
              title="Siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleToday}
              className="px-3 py-1.5 rounded-xl bg-[#faf7f2] hover:bg-[#ede5d8] text-[#54331c] font-black text-xs border border-[#e8ded3] transition"
            >
              Hoy (14 Oct 2026)
            </button>
          </div>

          <div className="text-center">
            <h3 className="text-base sm:text-lg font-black text-[#2c1a0e]">
              {viewMode === 'month' && `${monthNames[month]} ${year}`}
              {viewMode === 'week' && `Semana del ${weekDays[0].dayNum} al ${weekDays[6].dayNum} de ${monthNames[weekDays[0].date.getMonth()]}`}
              {viewMode === 'day' && `${currentDate.getDate()} de ${monthNames[month]} de ${year}`}
            </h3>
          </div>

          <div className="text-xs text-[#7a5c43] font-bold">
            {lessonsByDate.get(selectedDateStr)?.length || 0} turnos en día seleccionado
          </div>
        </div>
      )}

      {/* VIEW 1: MONTH CALENDAR */}
      {viewMode === 'month' && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-[#e8ded3] p-4 sm:p-6 shadow-xs overflow-hidden">
            {/* Days header */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-[#7a5c43] pb-3 border-b border-[#f0e8dc]">
              <span>Lun</span>
              <span>Mar</span>
              <span>Mié</span>
              <span>Jue</span>
              <span>Vie</span>
              <span className="text-[#1e5631]">Sáb</span>
              <span className="text-[#1e5631]">Dom</span>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2 pt-2">
              {calendarDays.map((d, index) => {
                const dayLessons = lessonsByDate.get(d.dateStr) || [];
                const isSelected = d.dateStr === selectedDateStr;
                const isToday = d.dateStr === '2026-10-14';

                return (
                  <div
                    key={index}
                    onClick={() => setSelectedDateStr(d.dateStr)}
                    className={`min-h-[75px] sm:min-h-[95px] p-2 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#1e5631] bg-[#e8f5e9]/30 ring-2 ring-[#1e5631]/20'
                        : isToday
                        ? 'border-[#fae2b1] bg-[#fffbf0]'
                        : d.isCurrentMonth
                        ? 'border-[#e8ded3] bg-white hover:border-[#1e5631]/40'
                        : 'border-transparent bg-gray-50/50 text-gray-400 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-black ${
                        isToday
                          ? 'w-6 h-6 rounded-full bg-[#1e5631] text-white flex items-center justify-center text-[11px]'
                          : d.isCurrentMonth ? 'text-[#2c1a0e]' : 'text-gray-400'
                      }`}>
                        {d.dayNum}
                      </span>
                      {dayLessons.length > 0 && (
                        <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-[#1e5631] text-white">
                          {dayLessons.length}
                        </span>
                      )}
                    </div>

                    {/* Quick dots/tags */}
                    <div className="space-y-1 mt-1">
                      {dayLessons.slice(0, 2).map(l => (
                        <div
                          key={l.id}
                          className="text-[9px] sm:text-[10px] font-semibold truncate px-1.5 py-0.5 rounded-lg bg-[#faf7f2] border border-[#e8ded3] text-[#54331c]"
                          title={`${l.startTime} - ${l.studentName || 'Grupal'} (${l.teacherName})`}
                        >
                          <span className="font-bold">{l.startTime}</span> {l.isGroup ? 'Grupal' : l.studentName.split(' ')[0]}
                        </div>
                      ))}
                      {dayLessons.length > 2 && (
                        <span className="text-[9px] text-[#7a5c43] font-bold block text-center">
                          +{dayLessons.length - 2} más
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected day detail tray */}
          <div className="bg-[#faf7f2] p-5 rounded-3xl border border-[#ebdccb] space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-[#2c1a0e] flex items-center space-x-2">
                <CalendarIcon className="w-4 h-4 text-[#1e5631]" />
                <span>Clases del día: {selectedDateStr}</span>
              </h4>
              <span className="text-xs text-[#7a5c43] font-medium">
                {(lessonsByDate.get(selectedDateStr) || []).length} clases en este día
              </span>
            </div>

            {(lessonsByDate.get(selectedDateStr) || []).length === 0 ? (
              <div className="bg-white p-6 rounded-2xl border border-[#e8ded3] text-center text-xs text-[#7a5c43]">
                No hay turnos programados para esta fecha con los filtros aplicados.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(lessonsByDate.get(selectedDateStr) || []).map(lesson => (
                  <div key={lesson.id} className="bg-white p-4 rounded-2xl border border-[#e8ded3] space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-[#54331c] bg-[#ede3d5] px-2 py-0.5 rounded-lg">
                        {lesson.startTime} ({lesson.durationMinutes} min)
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        lesson.status === 'Completada'
                          ? 'bg-[#e8f5e9] text-[#1e5631]'
                          : lesson.status === 'Cancelada'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-[#fdf0d5] text-[#8a5300]'
                      }`}>
                        {lesson.status}
                      </span>
                    </div>

                    <div className="font-black text-sm text-[#2c1a0e]">
                      {lesson.isGroup ? 'Tanda Grupal' : lesson.studentName}
                    </div>

                    <div className="text-[11px] text-[#7a5c43] flex items-center justify-between pt-1 border-t border-[#f0e8dc]">
                      <span>Prof: <strong>{lesson.teacherName}</strong></span>
                      <span>Pista: <strong>{lesson.arena}</strong></span>
                      <span>🐎 <strong>{lesson.horseName}</strong></span>
                    </div>

                    <div className="flex items-center justify-end space-x-1 pt-2">
                      <button
                        onClick={() => setSelectedLessonForAttendance(lesson)}
                        className="px-3 py-1 rounded-lg bg-[#1e5631] text-white text-[11px] font-bold"
                      >
                        Pase de Lista
                      </button>
                      {lesson.status === 'Programada' && (
                        <button
                          onClick={() => setReschedulingLesson(lesson)}
                          className="px-2.5 py-1 rounded-lg bg-[#faf7f2] hover:bg-[#ede5d8] text-[#54331c] text-[11px] font-bold border border-[#e8ded3]"
                        >
                          Reagendar
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: WEEK VIEW */}
      {viewMode === 'week' && (
        <div className="bg-white rounded-3xl border border-[#e8ded3] p-4 sm:p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-7 gap-3">
            {weekDays.map(w => {
              const dayLessons = lessonsByDate.get(w.dateStr) || [];
              const isToday = w.dateStr === '2026-10-14';

              return (
                <div
                  key={w.dateStr}
                  className={`p-3 rounded-2xl border flex flex-col space-y-2 min-h-[220px] ${
                    isToday ? 'bg-[#fffbf0] border-[#fae2b1]' : 'bg-[#faf7f2] border-[#e8ded3]'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#e8ded3] pb-2">
                    <span className="text-xs font-bold text-[#7a5c43]">{w.dayName}</span>
                    <span className={`text-xs font-black ${isToday ? 'text-[#1e5631]' : 'text-[#2c1a0e]'}`}>
                      {w.dayNum}
                    </span>
                  </div>

                  <div className="space-y-2 flex-1">
                    {dayLessons.length === 0 ? (
                      <span className="text-[10px] text-gray-400 block text-center pt-6 italic">Sin clases</span>
                    ) : (
                      dayLessons.map(l => (
                        <div
                          key={l.id}
                          onClick={() => setSelectedLessonForAttendance(l)}
                          className="p-2 rounded-xl bg-white border border-[#e8ded3] shadow-2xs hover:border-[#1e5631] transition cursor-pointer text-[10px] space-y-1"
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span className="text-[#54331c] font-mono">{l.startTime}</span>
                            <span className={`px-1 py-0.2 rounded text-[9px] ${
                              l.status === 'Completada' ? 'bg-[#e8f5e9] text-[#1e5631]' : 'bg-[#fdf0d5] text-[#8a5300]'
                            }`}>
                              {l.status}
                            </span>
                          </div>
                          <div className="font-black text-[#2c1a0e] truncate">
                            {l.isGroup ? 'Grupal' : l.studentName}
                          </div>
                          <div className="text-gray-500 truncate">
                            🐎 {l.horseName} · {l.arena.split(' ')[0]}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: DAY VIEW */}
      {viewMode === 'day' && (
        <div className="bg-white rounded-3xl border border-[#e8ded3] p-5 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
            <h4 className="text-base font-black text-[#2c1a0e]">
              Horario Detallado del Día: {currentDate.getDate()} de {monthNames[month]}
            </h4>
            <span className="text-xs text-[#1e5631] font-bold">
              {(lessonsByDate.get(selectedDateStr) || []).length} clases programadas
            </span>
          </div>

          <div className="space-y-3">
            {(lessonsByDate.get(selectedDateStr) || []).length === 0 ? (
              <div className="p-8 text-center text-xs text-[#7a5c43] bg-[#faf7f2] rounded-2xl border border-[#e8ded3]">
                No hay turnos registrados en este día para los filtros aplicados.
              </div>
            ) : (
              (lessonsByDate.get(selectedDateStr) || [])
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map(lesson => (
                  <div
                    key={lesson.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] gap-3 text-xs"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="font-mono font-black text-sm text-[#54331c] bg-[#ede3d5] px-3 py-1.5 rounded-xl border border-[#d8c7b3]">
                        {lesson.startTime} ({lesson.durationMinutes} min)
                      </div>
                      <div>
                        <div className="font-black text-sm text-[#2c1a0e] flex items-center space-x-2">
                          <span>{lesson.isGroup ? 'Tanda Grupal' : lesson.studentName}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c]">
                            {lesson.discipline}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#7a5c43] mt-0.5 space-x-2">
                          <span>Profesor: <strong>{lesson.teacherName}</strong></span>
                          <span>· Pista: <strong>{lesson.arena}</strong></span>
                          <span>· Caballo: <strong>{lesson.horseName}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 self-end sm:self-auto">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        lesson.status === 'Completada'
                          ? 'bg-[#e8f5e9] text-[#1e5631]'
                          : lesson.status === 'Cancelada'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-[#fdf0d5] text-[#8a5300]'
                      }`}>
                        {lesson.status}
                      </span>
                      <button
                        onClick={() => setSelectedLessonForAttendance(lesson)}
                        className="px-3 py-1.5 rounded-xl bg-[#1e5631] text-white font-bold text-xs"
                      >
                        Pase de Lista
                      </button>
                      {lesson.status === 'Programada' && (
                        <button
                          onClick={() => setReschedulingLesson(lesson)}
                          className="p-1.5 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] bg-white border border-[#e8ded3]"
                          title="Reagendar turno"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* VIEW 4: LIST VIEW (ORIGINAL FULL CARDS) */}
      {viewMode === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLessons.map(lesson => {
            const participants = lesson.participants && lesson.participants.length > 0
              ? lesson.participants
              : [
                  {
                    studentId: lesson.studentId,
                    studentName: lesson.studentName,
                    studentLevel: lesson.studentLevel,
                    horseId: lesson.horseId,
                    horseName: lesson.horseName,
                    attendance: (lesson.attendance === 'Asistió' ? 'Asistió' : lesson.attendance === 'Ausente' ? 'AusenteInjustificado' : 'Pendiente'),
                    sessionDeducted: lesson.status === 'Completada',
                    notes: lesson.teacherNotes || '',
                    rating: lesson.rating || 5
                  }
                ];

            const isCompleted = lesson.status === 'Completada';
            const isCancelled = lesson.status === 'Cancelada';

            return (
              <div
                key={lesson.id}
                className={`bg-white rounded-3xl border p-5 space-y-4 shadow-xs transition flex flex-col justify-between ${
                  isCompleted
                    ? 'border-[#e8ded3]'
                    : isCancelled
                    ? 'border-red-200 bg-red-50/20 opacity-70'
                    : 'border-[#1e5631]/40 hover:border-[#1e5631]'
                }`}
              >
                <div className="space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="font-mono font-black text-[#54331c] bg-[#ede3d5] border border-[#d8c7b3] px-3 py-1.5 rounded-xl text-sm">
                        {lesson.startTime}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-black text-[#2c1a0e] text-base">
                            {lesson.isGroup ? 'Tanda Grupal' : lesson.studentName}
                          </h3>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center space-x-1 ${
                            lesson.isGroup
                              ? 'bg-purple-100 text-purple-900 border border-purple-200'
                              : 'bg-[#ede3d5] text-[#54331c]'
                          }`}>
                            {lesson.isGroup ? <Users className="w-3 h-3 inline mr-0.5" /> : <User className="w-3 h-3 inline mr-0.5" />}
                            <span>{lesson.isGroup ? `${participants.length} jinetes` : `Nivel ${lesson.studentLevel}`}</span>
                          </span>
                        </div>
                        <p className="text-xs text-[#7a5c43] mt-0.5">
                          {lesson.date} · {lesson.discipline} ({lesson.durationMinutes} min)
                        </p>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      isCompleted
                        ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                        : isCancelled
                        ? 'bg-red-100 text-red-800 border border-red-200'
                        : 'bg-[#fdf0d5] text-[#8a5300] border border-[#fae2b1]'
                    }`}>
                      {lesson.status}
                    </span>
                  </div>

                  {/* Arena & Teacher */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-[#faf7f2] p-2.5 rounded-2xl border border-[#e8ded3] space-y-0.5">
                      <span className="text-[10px] text-[#7a5c43] block font-medium">Profesor a Cargo:</span>
                      <strong className="text-[#2c1a0e] block truncate">{lesson.teacherName}</strong>
                    </div>

                    <div className="bg-[#faf7f2] p-2.5 rounded-2xl border border-[#e8ded3] space-y-0.5">
                      <span className="text-[10px] text-[#7a5c43] block font-medium">Pista:</span>
                      <strong className="text-[#1e5631] block truncate flex items-center space-x-1">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>{lesson.arena}</span>
                      </strong>
                    </div>
                  </div>

                  {/* Participants Chips */}
                  <div className="bg-[#fcfaf7] p-3 rounded-2xl border border-[#ebdccb] space-y-2 text-xs">
                    <span className="text-[10px] font-bold text-[#8a6e57] uppercase block">
                      Jinetes & Caballos en Pista:
                    </span>
                    <div className="space-y-1.5">
                      {participants.map((p, i) => (
                        <div key={i} className="flex items-center justify-between text-xs bg-white p-2 rounded-xl border border-[#e8ded3]">
                          <div className="min-w-0 pr-2">
                            <strong className="text-[#2c1a0e] block truncate">{p.studentName}</strong>
                            <span className="text-[11px] text-[#7a5c43]">🐎 {p.horseName}</span>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                              p.attendance === 'Asistió'
                                ? 'bg-[#e8f5e9] text-[#1e5631]'
                                : p.attendance === 'AusenteJustificado'
                                ? 'bg-blue-50 text-blue-700'
                                : p.attendance === 'AusenteInjustificado'
                                ? 'bg-red-50 text-red-700'
                                : 'bg-amber-50 text-amber-800'
                            }`}>
                              {p.attendance}
                            </span>
                            {p.sessionDeducted && (
                              <span className="text-[10px] text-[#1e5631] font-bold" title="Sesión descontada del bono">
                                ✓ Descontada
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Cancellation audit info if cancelled */}
                  {isCancelled && lesson.cancellationReason && (
                    <div className="p-3 bg-red-50 rounded-xl border border-red-200 text-xs text-red-800 space-y-0.5">
                      <span className="font-bold block">Motivo de Cancelación:</span>
                      <p className="italic">{lesson.cancellationReason}</p>
                    </div>
                  )}
                </div>

                {/* Actions Footer */}
                <div className="pt-3 border-t border-[#f0e8dc] flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedLessonForAttendance(lesson)}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs transition flex items-center justify-center space-x-1.5 ${
                      isCompleted
                        ? 'bg-[#faf7f2] hover:bg-[#ede5d8] text-[#5a3e2b] border border-[#e8ded3]'
                        : 'bg-[#1e5631] hover:bg-[#164324] text-white shadow-xs'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isCompleted ? 'Ver Pase de Lista' : 'Pasar Lista'}</span>
                  </button>

                  {!isCompleted && !isCancelled && (
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => setReschedulingLesson(lesson)}
                        className="p-2 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] hover:bg-[#faf7f2] border border-[#e8ded3] transition"
                        title="Reagendar clase con validación de conflictos"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setActionLesson(lesson);
                          setActionType('cancelar');
                        }}
                        className="p-2 rounded-xl text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-200 transition"
                        title="Cancelar clase con motivo"
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Attendance Modal */}
      <LessonAttendanceModal
        lesson={selectedLessonForAttendance}
        isOpen={Boolean(selectedLessonForAttendance)}
        onClose={() => setSelectedLessonForAttendance(null)}
      />

      {/* Reprogram / Cancel Action Modal */}
      {actionLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm">
          <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl text-xs">
            <h3 className="text-base font-black text-[#2c1a0e] flex items-center space-x-2">
              {actionType === 'reprogramar' ? <RotateCcw className="w-5 h-5 text-[#1e5631]" /> : <Ban className="w-5 h-5 text-red-600" />}
              <span>{actionType === 'reprogramar' ? 'Reprogramar Turno en Pista' : 'Cancelar Clase & Liberar Horario'}</span>
            </h3>

            <form onSubmit={handleActionSubmit} className="space-y-3">
              {actionType === 'reprogramar' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#2c1a0e] font-bold mb-1">Nueva Fecha</label>
                    <input
                      type="date"
                      value={newDate}
                      onChange={e => setNewDate(e.target.value)}
                      className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[#2c1a0e] font-bold mb-1">Nueva Hora</label>
                    <input
                      type="time"
                      value={newTime}
                      onChange={e => setNewTime(e.target.value)}
                      className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-red-50 rounded-xl border border-red-200 text-red-800">
                  <AlertTriangle className="w-4 h-4 inline mr-1" />
                  Al cancelar, se liberará el horario de la pista y el caballo asignado.
                </div>
              )}

              <div>
                <label className="block text-[#2c1a0e] font-bold mb-1">Motivo / Justificación (Auditoría)</label>
                <textarea
                  rows={2}
                  value={actionReason}
                  onChange={e => setActionReason(e.target.value)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-2.5 text-[#2c1a0e]"
                  placeholder="ej: Aviso con anticipación por inclemencias climáticas..."
                  required
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-[#f0e8dc]">
                <button
                  type="button"
                  onClick={() => setActionLesson(null)}
                  className="px-4 py-2 text-[#7a5c43] hover:text-[#2c1a0e] font-bold"
                >
                  Volver
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-white font-black transition ${
                    actionType === 'reprogramar' ? 'bg-[#1e5631] hover:bg-[#164324]' : 'bg-red-700 hover:bg-red-800'
                  }`}
                >
                  {actionType === 'reprogramar' ? 'Confirmar Reprogramación' : 'Confirmar Cancelación'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      <RescheduleLessonModal
        lesson={reschedulingLesson}
        isOpen={Boolean(reschedulingLesson)}
        onClose={() => setReschedulingLesson(null)}
        onSuccess={(msg) => {
          setFeedbackMsg(msg);
          setTimeout(() => setFeedbackMsg(''), 6000);
        }}
      />

    </div>
  );
};
