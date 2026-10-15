import React, { useState, useMemo } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Lesson, AttendanceStatus } from '../../types/equeli';
import { RescheduleLessonModal } from './RescheduleLessonModal';
import { LessonAttendanceModal } from '../admin/LessonAttendanceModal';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  User,
  Users,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Plus,
  Filter,
  Check,
  History,
  ShieldCheck,
  Eye,
  List,
  Grid
} from 'lucide-react';

export const TeacherCalendar: React.FC = () => {
  const {
    activeTeacher,
    userRole,
    teachers,
    lessons,
    horses,
    students,
    getTeacherWorkingHours,
    getAvailableSlotsForDate
  } = useEqueli();

  // If admin views this, let them choose which teacher to view (default to activeTeacher or t-2)
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(activeTeacher?.id || (teachers[0]?.id || 't-2'));
  const currentTeacher = teachers.find(t => t.id === selectedTeacherId) || activeTeacher || teachers[0];

  // Working hours of current teacher
  const workingHours = getTeacherWorkingHours(currentTeacher?.id || 't-1');

  // Month navigation: using Year & Month (0-indexed: 9 = October)
  // Default to October 2026 (matching system date 2026-10-14)
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 9, 14));
  const [selectedDateStr, setSelectedDateStr] = useState<string>('2026-10-14');

  // View mode
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'individual' | 'group'>('all');

  // Modal states
  const [reschedulingLesson, setReschedulingLesson] = useState<Lesson | null>(null);
  const [attendanceLesson, setAttendanceLesson] = useState<Lesson | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 5000);
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Navigation handlers
  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    const today = new Date(2026, 9, 14);
    setCurrentDate(today);
    setSelectedDateStr('2026-10-14');
  };

  // Lessons for current teacher
  const teacherLessons = useMemo(() => {
    return lessons.filter(l => {
      const isTeacher = currentTeacher ? (l.teacherId === currentTeacher.id || l.teacherName === currentTeacher.name) : true;
      if (!isTeacher) return false;
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if (typeFilter === 'individual' && l.isGroup) return false;
      if (typeFilter === 'group' && !l.isGroup) return false;
      return true;
    });
  }, [lessons, currentTeacher, statusFilter, typeFilter]);

  // Map of date string -> lessons array
  const lessonsByDate = useMemo(() => {
    const map = new Map<string, Lesson[]>();
    for (const l of teacherLessons) {
      const list = map.get(l.date) || [];
      list.push(l);
      map.set(l.date, list);
    }
    return map;
  }, [teacherLessons]);

  // Lessons on selected date
  const selectedDayLessons = lessonsByDate.get(selectedDateStr) || [];

  // Available slots on selected date
  const selectedDaySlots = useMemo(() => {
    if (!selectedDateStr) return [];
    return getAvailableSlotsForDate({
      teacherId: currentTeacher.id,
      date: selectedDateStr,
      durationMinutes: workingHours.slotDurationMinutes || 45
    });
  }, [selectedDateStr, currentTeacher, workingHours, getAvailableSlotsForDate, lessons]);

  const freeSlotsCount = selectedDaySlots.filter(s => s.available).length;

  // Calendar Grid Builder for the month
  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const totalDays = lastDayOfMonth.getDate();

    // Monday-based week index (0=Monday, 6=Sunday)
    let startDayIndex = firstDayOfMonth.getDay() - 1;
    if (startDayIndex === -1) startDayIndex = 6;

    // Previous month filler days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    const days: { dateStr: string; dayNum: number; isCurrentMonth: boolean; isWeekend: boolean }[] = [];

    for (let i = startDayIndex - 1; i >= 0; i--) {
      const d = prevMonthLastDay - i;
      const prevM = month === 0 ? 12 : month;
      const prevY = month === 0 ? year - 1 : year;
      const dateStr = `${prevY}-${String(prevM).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({ dateStr, dayNum: d, isCurrentMonth: false, isWeekend: false });
    }

    // Current month days
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayOfWeek = new Date(year, month, d).getDay();
      const isWeekend = dayOfWeek === 0; // Sunday = 0
      days.push({ dateStr, dayNum: d, isCurrentMonth: true, isWeekend });
    }

    // Trailing days from next month
    const remaining = 42 - days.length; // 6 rows * 7
    for (let d = 1; d <= remaining; d++) {
      const nextM = month === 11 ? 1 : month + 2;
      const nextY = month === 11 ? year + 1 : year;
      const dateStr = `${nextY}-${String(nextM).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({ dateStr, dayNum: d, isCurrentMonth: false, isWeekend: false });
    }

    return days;
  }, [year, month]);

  // Selected date object & readable formatted string
  const selectedDateObj = useMemo(() => {
    const [y, m, d] = selectedDateStr.split('-').map(Number);
    return new Date(y, m - 1, d);
  }, [selectedDateStr]);

  const selectedDateFormatted = selectedDateObj.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const monthName = currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });

  // Status helper styles
  const getStatusBadge = (status: Lesson['status']) => {
    switch (status) {
      case 'Completada':
        return 'bg-[#e8f5e9] text-[#1e5631] border-[#c8e6c9]';
      case 'Programada':
        return 'bg-[#fdf0d5] text-[#8a5300] border-[#fae2b1]';
      case 'Reprogramada':
        return 'bg-[#ede7f6] text-[#5e35b1] border-[#d1c4e9]';
      case 'Cancelada':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-4 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#1e5631]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header and Controls */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c] border border-[#d8c7b3]">
              Gestión de Agenda
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Instructor: <strong>{currentTeacher.name}</strong></span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] mt-1 flex items-center space-x-2">
            <CalendarIcon className="w-6 h-6 text-[#1e5631]" />
            <span>Calendario Mensual & Reagendamiento</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-0.5">
            Organiza tus clases mensuales, visualiza huecos libres en pista y reagenda alumnos con validación de conflictos en tiempo real.
          </p>
        </div>

        {/* Admin teacher switcher if admin role */}
        {userRole === 'admin' && (
          <div className="flex items-center space-x-2 self-start md:self-auto text-xs bg-[#faf7f2] p-2 rounded-2xl border border-[#e8ded3]">
            <span className="font-bold text-[#7a5c43]">Ver profesor:</span>
            <select
              value={selectedTeacherId}
              onChange={e => setSelectedTeacherId(e.target.value)}
              className="bg-white border border-[#e8ded3] rounded-xl px-2.5 py-1 text-xs font-black text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            >
              {teachers.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Navigation Toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-[#e8ded3] shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Month Navigator */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-[#faf7f2] border border-[#e8ded3] rounded-2xl p-1">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-xl hover:bg-[#ede5d8] text-[#54331c] transition"
              title="Mes Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 py-1 font-black text-sm text-[#2c1a0e] capitalize">
              {monthName}
            </span>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-xl hover:bg-[#ede5d8] text-[#54331c] transition"
              title="Mes Siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleToday}
            className="px-3 py-2 rounded-xl bg-[#ede3d5] hover:bg-[#e0d2c1] text-[#54331c] font-black text-xs transition border border-[#d8c7b3]"
          >
            Hoy (14 Oct)
          </button>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-[#faf7f2] border border-[#e8ded3] rounded-2xl p-1">
          <button
            onClick={() => setViewMode('month')}
            className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center space-x-1.5 ${
              viewMode === 'month'
                ? 'bg-[#1e5631] text-white shadow-xs'
                : 'text-[#7a5c43] hover:text-[#2c1a0e]'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Mensual</span>
          </button>
          <button
            onClick={() => setViewMode('day')}
            className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center space-x-1.5 ${
              viewMode === 'day'
                ? 'bg-[#1e5631] text-white shadow-xs'
                : 'text-[#7a5c43] hover:text-[#2c1a0e]'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Detalle Diario</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-[#faf7f2] border border-[#e8ded3] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
          >
            <option value="all">Todos los estados</option>
            <option value="Programada">Programadas</option>
            <option value="Completada">Completadas</option>
            <option value="Reprogramada">Reprogramadas</option>
            <option value="Cancelada">Canceladas</option>
          </select>

          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value as any)}
            className="bg-[#faf7f2] border border-[#e8ded3] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
          >
            <option value="all">Todas las clases</option>
            <option value="individual">Individuales</option>
            <option value="group">Tandas grupales</option>
          </select>
        </div>

      </div>

      {/* Teacher Working Hours Badge */}
      <div className="bg-[#fcfaf7] border border-[#ebdccb] px-4 py-2.5 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs text-[#54331c]">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-[#1e5631]" />
          <span>
            <strong>Jornada laboral de {currentTeacher.name}:</strong> Lunes a Sábado, {workingHours.startHour} - {workingHours.endHour}
            {workingHours.breakStart && ` · Almuerzo/Receso: ${workingHours.breakStart} - ${workingHours.breakEnd}`}
          </span>
        </div>
        <span className="text-[11px] text-[#7a5c43]">
          {teacherLessons.length} clases agendadas en total este mes
        </span>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* CALENDAR MONTH GRID (Cols 7 or 8) */}
        {viewMode === 'month' && (
          <div className="lg:col-span-8 bg-white p-5 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
            
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-1 text-center font-black text-xs text-[#7a5c43] pb-2 border-b border-[#f0e8dc]">
              <span>Lun</span>
              <span>Mar</span>
              <span>Mié</span>
              <span>Jue</span>
              <span>Vie</span>
              <span>Sáb</span>
              <span className="text-red-700">Dom</span>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5">
              {calendarDays.map((day, idx) => {
                const dayLessons = lessonsByDate.get(day.dateStr) || [];
                const isSelected = selectedDateStr === day.dateStr;
                const isToday = day.dateStr === '2026-10-14';

                // Status counts for this day
                const completedCount = dayLessons.filter(l => l.status === 'Completada').length;
                const scheduledCount = dayLessons.filter(l => l.status === 'Programada').length;
                const rescheduledCount = dayLessons.filter(l => l.status === 'Reprogramada').length;
                const cancelledCount = dayLessons.filter(l => l.status === 'Cancelada').length;

                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedDateStr(day.dateStr)}
                    className={`min-h-[92px] sm:min-h-[110px] p-2 rounded-2xl border transition flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? 'border-[#1e5631] bg-[#f4f8f4] ring-2 ring-[#1e5631]/30 shadow-xs'
                        : isToday
                        ? 'border-[#54331c] bg-[#faf7f2]'
                        : !day.isCurrentMonth
                        ? 'border-transparent bg-gray-50/60 opacity-40'
                        : day.isWeekend
                        ? 'border-[#ede5d8] bg-[#fbf9f6]'
                        : 'border-[#ede5d8] bg-white hover:border-[#d8c7b3] hover:bg-[#faf7f2]'
                    }`}
                  >
                    {/* Day number & indicators */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-black inline-flex items-center justify-center rounded-lg ${
                          isToday
                            ? 'w-6 h-6 bg-[#1e5631] text-white shadow-xs'
                            : isSelected
                            ? 'w-6 h-6 bg-[#54331c] text-white'
                            : day.isWeekend
                            ? 'text-red-600'
                            : 'text-[#2c1a0e]'
                        }`}
                      >
                        {day.dayNum}
                      </span>

                      {/* Day status badges or count */}
                      {dayLessons.length > 0 && (
                        <div className="flex items-center space-x-1">
                          {completedCount > 0 && (
                            <span className="w-2 h-2 rounded-full bg-[#1e5631]" title={`${completedCount} completada(s)`} />
                          )}
                          {scheduledCount > 0 && (
                            <span className="w-2 h-2 rounded-full bg-amber-500" title={`${scheduledCount} programada(s)`} />
                          )}
                          {rescheduledCount > 0 && (
                            <span className="w-2 h-2 rounded-full bg-purple-500" title={`${rescheduledCount} reprogramada(s)`} />
                          )}
                          {cancelledCount > 0 && (
                            <span className="w-2 h-2 rounded-full bg-red-500" title={`${cancelledCount} cancelada(s)`} />
                          )}
                        </div>
                      )}
                    </div>

                    {/* Lesson chips on cell */}
                    <div className="space-y-1 my-1">
                      {dayLessons.slice(0, 2).map(l => (
                        <div
                          key={l.id}
                          className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold truncate border ${getStatusBadge(l.status)}`}
                          title={`${l.startTime} - ${l.studentName} (${l.discipline})`}
                        >
                          <span className="font-mono">{l.startTime}</span> · {l.studentName.split(' ')[0]}
                        </div>
                      ))}

                      {dayLessons.length > 2 && (
                        <span className="text-[9px] text-[#7a5c43] font-bold block text-center">
                          +{dayLessons.length - 2} más
                        </span>
                      )}

                      {dayLessons.length === 0 && day.isCurrentMonth && !day.isWeekend && (
                        <span className="text-[8px] text-[#8a6e57]/60 block italic text-center pt-2">
                          Libre
                        </span>
                      )}

                      {day.isWeekend && day.isCurrentMonth && (
                        <span className="text-[8px] text-red-400 block italic text-center pt-2">
                          Descanso
                        </span>
                      )}
                    </div>

                    {/* Bottom strip */}
                    <div className="text-[8px] text-[#8a6e57] flex justify-between items-center pt-0.5 border-t border-black/5">
                      <span>{dayLessons.length > 0 ? `${dayLessons.length} clase${dayLessons.length > 1 ? 's' : ''}` : ''}</span>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Calendar Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f0e8dc] text-[11px] text-[#7a5c43]">
              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1e5631]" />
                  <span>Completada</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span>Programada</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                  <span>Reprogramada</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span>Cancelada</span>
                </span>
              </div>
              <span className="italic">Haz clic en un día para ver detalle de clases y disponibilidad horaria.</span>
            </div>

          </div>
        )}

        {/* DAY DETAIL & AVAILABILITY PANEL (Cols 4 or 12 depending on view) */}
        <div className={`${viewMode === 'month' ? 'lg:col-span-4' : 'lg:col-span-12'} space-y-5`}>

          {/* Selected Date Card */}
          <div className="bg-white p-5 rounded-3xl border border-[#e8ded3] shadow-sm space-y-4">
            
            <div className="border-b border-[#f0e8dc] pb-3 flex items-start justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-[#8a6e57] tracking-wider block">
                  Fecha Seleccionada
                </span>
                <h3 className="text-base font-black text-[#2c1a0e] capitalize">
                  {selectedDateFormatted}
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-[#ede3d5] text-[#54331c] font-black">
                {selectedDayLessons.length} clase(s)
              </span>
            </div>

            {/* Scheduled Classes for this date */}
            <div className="space-y-3">
              <span className="text-xs font-black text-[#2c1a0e] flex items-center justify-between">
                <span>Sesiones en Agenda ({selectedDayLessons.length})</span>
                <span className="text-[10px] text-[#7a5c43] font-normal">Pasa lista o reagenda</span>
              </span>

              {selectedDayLessons.length === 0 ? (
                <div className="p-6 bg-[#faf7f2] rounded-2xl border border-[#e8ded3] text-center text-xs text-[#8a6e57] space-y-1">
                  <CalendarIcon className="w-6 h-6 mx-auto text-[#8a6e57]/40" />
                  <p className="font-bold text-[#2c1a0e]">Sin clases programadas este día</p>
                  <p className="text-[11px]">Hay disponibilidad para asignar nuevas sesiones o reagendar turnos.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {selectedDayLessons.map(lesson => {
                    const isCompleted = lesson.status === 'Completada';
                    const isCancelled = lesson.status === 'Cancelada';
                    const horse = horses.find(h => h.id === lesson.horseId);

                    return (
                      <div
                        key={lesson.id}
                        className={`bg-[#faf7f2] rounded-2xl border p-3.5 space-y-3 transition ${
                          isCompleted
                            ? 'border-[#c8e6c9] bg-[#e8f5e9]/20'
                            : isCancelled
                            ? 'border-red-200 bg-red-50/30 opacity-75'
                            : 'border-[#e8ded3] hover:border-[#54331c]/50'
                        }`}
                      >
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-black text-xs text-[#54331c] bg-white border border-[#d8c7b3] px-2 py-1 rounded-lg">
                              {lesson.startTime}
                            </span>
                            <div>
                              <strong className="text-xs font-black text-[#2c1a0e] block">
                                {lesson.studentName}
                              </strong>
                              <span className="text-[10px] text-[#7a5c43]">
                                {lesson.discipline} · {lesson.durationMinutes} min
                              </span>
                            </div>
                          </div>

                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadge(lesson.status)}`}>
                            {lesson.status}
                          </span>
                        </div>

                        {/* Details */}
                        <div className="bg-white p-2 rounded-xl border border-[#e8ded3] text-[11px] space-y-1 text-[#2c1a0e]">
                          <div className="flex items-center justify-between">
                            <span className="text-[#1e5631] font-bold">🐎 {lesson.horseName}</span>
                            <span className="text-[10px] text-[#7a5c43]">{lesson.studentLevel}</span>
                          </div>
                          <div className="text-[10px] text-[#7a5c43] flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-[#1e5631] shrink-0" />
                            <span className="truncate">{lesson.arena}</span>
                          </div>
                        </div>

                        {/* Reschedule History badge if present */}
                        {lesson.rescheduleHistory && lesson.rescheduleHistory.length > 0 && (
                          <div className="text-[10px] text-[#5e35b1] bg-[#ede7f6] p-1.5 rounded-lg border border-[#d1c4e9] flex items-center space-x-1">
                            <History className="w-3 h-3 shrink-0" />
                            <span className="truncate">
                              Reagendada ({lesson.rescheduleHistory[0].previousDate} {lesson.rescheduleHistory[0].previousStartTime})
                            </span>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center space-x-2 pt-1 border-t border-[#f0e8dc]">
                          {!isCancelled && (
                            <button
                              onClick={() => setReschedulingLesson(lesson)}
                              className="flex-1 py-1.5 px-2.5 rounded-xl bg-white hover:bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] font-black text-[11px] transition flex items-center justify-center space-x-1 shadow-2xs"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Reagendar</span>
                            </button>
                          )}

                          <button
                            onClick={() => setAttendanceLesson(lesson)}
                            className={`flex-1 py-1.5 px-2.5 rounded-xl font-black text-[11px] transition flex items-center justify-center space-x-1 ${
                              isCompleted
                                ? 'bg-[#ede3d5] text-[#54331c]'
                                : 'bg-[#1e5631] text-white hover:bg-[#164324]'
                            }`}
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{isCompleted ? 'Ver Lista' : 'Pasar Lista'}</span>
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Real-Time Availability Slots on this Date */}
            <div className="space-y-3 pt-3 border-t border-[#f0e8dc]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#2c1a0e] flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1e5631]" />
                  <span>Disponibilidad en Pista ({freeSlotsCount} huecos libres)</span>
                </span>
                <span className="text-[10px] text-[#7a5c43]">Slots de {workingHours.slotDurationMinutes}m</span>
              </div>

              {selectedDaySlots.length === 0 ? (
                <div className="p-3 bg-red-50 rounded-xl border border-red-200 text-xs text-red-700">
                  El instructor no tiene horario disponible para este día (domingo o día libre).
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-1.5 max-h-[220px] overflow-y-auto pr-1">
                  {selectedDaySlots.map((slot, sIdx) => (
                    <div
                      key={sIdx}
                      className={`p-2 rounded-xl text-[11px] border flex flex-col justify-between ${
                        slot.available
                          ? 'bg-[#f4f8f4] border-[#c8e6c9] text-[#1e5631]'
                          : 'bg-gray-50 border-gray-200 text-gray-400 opacity-75'
                      }`}
                    >
                      <div className="font-mono font-bold flex justify-between">
                        <span>{slot.startTime}</span>
                        <span className="text-[9px] opacity-75">{slot.endTime}</span>
                      </div>
                      <span className="text-[9px] mt-0.5 truncate font-medium">
                        {slot.available ? '✓ Disponible' : slot.reason?.split('(')[0] || 'Ocupado'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Quick tips card */}
          <div className="bg-[#fcfaf7] p-4 rounded-3xl border border-[#ebdccb] text-xs text-[#54331c] space-y-1.5">
            <span className="font-black text-xs flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1e5631]" />
              <span>Reglas de Reagendamiento</span>
            </span>
            <p className="text-[11px] text-[#7a5c43] leading-relaxed">
              Al reagendar, el sistema verifica que no se sobrecargue el caballo seleccionado y que el profesor no tenga otra clase simultánea. No se descuentan sesiones del bono del alumno.
            </p>
          </div>

        </div>

      </div>

      {/* Reschedule Modal */}
      <RescheduleLessonModal
        lesson={reschedulingLesson}
        isOpen={Boolean(reschedulingLesson)}
        onClose={() => setReschedulingLesson(null)}
        onSuccess={(msg) => showToast(msg)}
      />

      {/* Attendance Modal */}
      <LessonAttendanceModal
        lesson={attendanceLesson}
        isOpen={Boolean(attendanceLesson)}
        onClose={() => setAttendanceLesson(null)}
      />

    </div>
  );
};
