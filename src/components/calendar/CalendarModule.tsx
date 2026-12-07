import React, { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { useLessons, useStudents, useHorses, useMakeupRequests } from '../../hooks/useEqueliData';
import { AttendanceStatus, LessonRecord } from '../../types/v2';
import { formatDateCL, formatTimeCL } from '../../lib/format';
import { Plus, CheckCircle2, XCircle, RefreshCw, Clock, MapPin, User, X } from 'lucide-react';

export const CalendarModule: React.FC = () => {
  const { activeClub, isStaff, user } = useAuth();
  const qc = useQueryClient();

  const { data: lessons = [], isLoading } = useLessons();
  const { data: students = [] } = useStudents();
  const { data: horses = [] } = useHorses();
  const { data: makeups = [] } = useMakeupRequests();

  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [showNewModal, setShowNewModal] = useState(false);
  const [showMakeupModal, setShowMakeupModal] = useState(false);

  // Form nueva clase
  const [lessonDate, setLessonDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [lessonTime, setLessonTime] = useState('10:00');
  const [durationMin, setDurationMin] = useState(45);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedHorseId, setSelectedHorseId] = useState('');
  const [discipline, setDiscipline] = useState('Salto');
  const [arena, setArena] = useState(activeClub?.arenas?.[0] || 'Pista Principal');
  const [recurrenceWeeks, setRecurrenceWeeks] = useState(1);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Solicitud de recuperación alumno
  const [makeupReason, setMakeupReason] = useState('');
  const [makeupDates, setMakeupDates] = useState('');

  const filteredLessons = useMemo(() => {
    const base = new Date(`${selectedDate}T00:00:00`);
    return lessons.filter((l) => {
      if (!isStaff) {
        const myStudentIds = students.map((s) => s.id);
        const isMine = l.participants?.some((p) => myStudentIds.includes(p.student_id));
        if (!isMine) return false;
      }
      const d = new Date(l.start_at);
      if (viewMode === 'day') {
        return d.toISOString().slice(0, 10) === selectedDate;
      }
      if (viewMode === 'week') {
        const diff = (d.getTime() - base.getTime()) / (1000 * 60 * 60 * 24);
        return diff >= -1 && diff <= 7;
      }
      return d.getMonth() === base.getMonth() && d.getFullYear() === base.getFullYear();
    });
  }, [lessons, selectedDate, viewMode, isStaff, students]);

  const handleCreateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClub || !user || !selectedStudentId) return;
    setFormError(null);
    setSaving(true);

    try {
      const recurrenceGroupId = recurrenceWeeks > 1 ? crypto.randomUUID() : null;

      for (let w = 0; w < recurrenceWeeks; w++) {
        const start = new Date(`${lessonDate}T${lessonTime}:00`);
        start.setDate(start.getDate() + w * 7);
        const end = new Date(start.getTime() + durationMin * 60 * 1000);

        // Validar conflicto de horario profesor o caballo en la misma ventana
        const overlap = lessons.find((l) => {
          if (l.status === 'cancelled') return false;
          const ls = new Date(l.start_at).getTime();
          const le = new Date(l.end_at).getTime();
          const overlaps = start.getTime() < le && end.getTime() > ls;
          if (!overlaps) return false;
          if (l.teacher_id === user.id) return true;
          if (selectedHorseId && l.participants?.some((p) => p.horse_id === selectedHorseId)) return true;
          return false;
        });

        if (overlap) {
          throw new Error(`Conflicto de horario o caballo el ${formatDateCL(start.toISOString())}`);
        }

        const { data: created, error: insErr } = await supabase
          .from('lessons')
          .insert({
            club_id: activeClub.id,
            teacher_id: user.id,
            arena,
            discipline,
            start_at: start.toISOString(),
            end_at: end.toISOString(),
            recurrence_group_id: recurrenceGroupId,
            status: 'scheduled',
            created_by: user.id,
          })
          .select('id')
          .single();

        if (insErr) throw insErr;

        await supabase.from('lesson_participants').insert({
          club_id: activeClub.id,
          lesson_id: created.id,
          student_id: selectedStudentId,
          horse_id: selectedHorseId || null,
        });
      }

      qc.invalidateQueries({ queryKey: ['lessons', activeClub.id] });
      setShowNewModal(false);
    } catch (err: any) {
      setFormError(err.message || 'No se pudo agendar la clase');
    } finally {
      setSaving(false);
    }
  };

  const handleAttendance = async (lessonId: string, studentId: string, status: AttendanceStatus) => {
    await supabase.rpc('record_lesson_attendance', {
      p_lesson_id: lessonId,
      p_student_id: studentId,
      p_attendance: status,
    });
    qc.invalidateQueries({ queryKey: ['lessons', activeClub?.id] });
    qc.invalidateQueries({ queryKey: ['student_subscriptions'] });
  };

  const handleRequestMakeup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClub || !user || !students[0]) return;
    await supabase.from('makeup_requests').insert({
      club_id: activeClub.id,
      student_id: students[0].id,
      requested_by: user.id,
      preferred_dates: makeupDates,
      reason: makeupReason,
    });
    qc.invalidateQueries({ queryKey: ['makeup_requests', activeClub.id] });
    setMakeupReason('');
    setMakeupDates('');
    setShowMakeupModal(false);
  };

  const handleCancelLesson = async (lesson: LessonRecord) => {
    await supabase
      .from('lessons')
      .update({ status: 'cancelled', cancellation_reason: 'Cancelada desde agenda' })
      .eq('id', lesson.id);
    qc.invalidateQueries({ queryKey: ['lessons', activeClub?.id] });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-extrabold text-[#252020]">
          {isStaff ? 'Agenda' : 'Calendario'}
        </h2>
        {isStaff ? (
          <button
            type="button"
            onClick={() => {
              if (!selectedStudentId && students[0]) setSelectedStudentId(students[0].id);
              setShowNewModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#650D1B] text-white text-xs font-bold"
          >
            <Plus className="w-4 h-4" />
            Nueva Clase
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowMakeupModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#650D1B] text-white text-xs font-bold"
          >
            <RefreshCw className="w-4 h-4" />
            Pedir Recuperación
          </button>
        )}
      </div>

      {/* Controles de vista y fecha */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-[#E9E0D5] rounded-2xl p-2.5">
        <div className="flex gap-1">
          {(['day', 'week', 'month'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setViewMode(m)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                viewMode === m ? 'bg-[#650D1B] text-white' : 'text-[#7a5c43]'
              }`}
            >
              {m === 'day' ? 'Día' : m === 'week' ? 'Semana' : 'Mes'}
            </button>
          ))}
        </div>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-3 py-1.5 rounded-xl border border-[#E9E0D5] bg-[#FAF8F4] text-xs font-semibold"
        />
      </div>

      {/* Solicitudes de recuperación pendientes (staff) */}
      {isStaff && makeups.filter((m) => m.status === 'pending').length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-2">
          <div className="text-xs font-bold text-amber-900">
            Solicitudes de recuperación pendientes ({makeups.filter((m) => m.status === 'pending').length})
          </div>
          {makeups
            .filter((m) => m.status === 'pending')
            .map((m) => (
              <div key={m.id} className="bg-white rounded-xl p-2.5 flex items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-[#252020]">{m.student?.full_name}</span>
                  <span className="text-[#7a5c43] block">
                    {m.preferred_dates || 'Horario flexible'} · {m.reason}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await supabase.from('makeup_requests').update({ status: 'scheduled' }).eq('id', m.id);
                    qc.invalidateQueries({ queryKey: ['makeup_requests', activeClub?.id] });
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-[#650D1B] text-white font-bold"
                >
                  Gestionada
                </button>
              </div>
            ))}
        </div>
      )}

      {/* Lista de clases */}
      {isLoading ? (
        <div className="p-8 text-center text-sm text-[#7a5c43]">Cargando clases...</div>
      ) : filteredLessons.length === 0 ? (
        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-8 text-center text-sm text-[#7a5c43]">
          No hay clases programadas para este período.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-3 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#650D1B] uppercase">
                    {formatDateCL(lesson.start_at)}
                  </div>
                  <div className="text-base font-extrabold text-[#252020] flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-4 h-4 text-[#7a5c43]" />
                    {formatTimeCL(lesson.start_at)} – {formatTimeCL(lesson.end_at)}
                  </div>
                  <div className="text-xs text-[#7a5c43] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {lesson.discipline} · {lesson.arena}
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    lesson.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : lesson.status === 'cancelled'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-[#FAF8F4] text-[#252020] border border-[#E9E0D5]'
                  }`}
                >
                  {lesson.status === 'completed'
                    ? 'Completada'
                    : lesson.status === 'cancelled'
                    ? 'Cancelada'
                    : 'Programada'}
                </span>
              </div>

              {/* Participantes y asistencia */}
              <div className="space-y-2 pt-2 border-t border-[#E9E0D5]">
                {lesson.participants?.map((part) => (
                  <div key={part.id} className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#8a6e57]" />
                      <div>
                        <span className="font-bold text-[#252020]">{part.student?.full_name}</span>
                        {part.horse?.name && (
                          <span className="text-[#7a5c43]"> · Caballo: {part.horse.name}</span>
                        )}
                      </div>
                    </div>

                    {isStaff && lesson.status === 'scheduled' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleAttendance(lesson.id, part.student_id, 'present')}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl font-bold ${
                            part.attendance === 'present'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Asistió
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAttendance(lesson.id, part.student_id, 'excused')}
                          className="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 font-bold"
                        >
                          Justif.
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAttendance(lesson.id, part.student_id, 'absent')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 font-bold"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Faltó
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {isStaff && lesson.status === 'scheduled' && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleCancelLesson(lesson)}
                    className="text-[11px] font-bold text-rose-700 hover:underline"
                  >
                    Cancelar clase
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal Nueva Clase */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleCreateLesson}
            className="bg-white rounded-3xl p-5 w-full max-w-md space-y-3.5 border border-[#E9E0D5] max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#252020]">Agendar Clase</h3>
              <button type="button" onClick={() => setShowNewModal(false)}>
                <X className="w-5 h-5 text-[#7a5c43]" />
              </button>
            </div>

            {formError && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                {formError}
              </div>
            )}

            <label className="block space-y-1">
              <span className="text-xs font-bold">Alumno</span>
              <select
                required
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E9E0D5] text-sm"
              >
                <option value="">Selecciona un alumno</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.full_name} ({s.level})
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold">Fecha</span>
                <input
                  type="date"
                  required
                  value={lessonDate}
                  onChange={(e) => setLessonDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold">Hora inicio</span>
                <input
                  type="time"
                  required
                  value={lessonTime}
                  onChange={(e) => setLessonTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold">Duración (min)</span>
                <input
                  type="number"
                  min={15}
                  step={15}
                  value={durationMin}
                  onChange={(e) => setDurationMin(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold">Recurrencia (semanas)</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={recurrenceWeeks}
                  onChange={(e) => setRecurrenceWeeks(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-bold">Caballo</span>
              <select
                value={selectedHorseId}
                onChange={(e) => setSelectedHorseId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E9E0D5] text-sm"
              >
                <option value="">Sin caballo asignado</option>
                {horses
                  .filter((h) => h.status === 'fit')
                  .map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.recommended_level})
                    </option>
                  ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold">Disciplina</span>
                <input
                  type="text"
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold">Pista</span>
                <input
                  type="text"
                  value={arena}
                  onChange={(e) => setArena(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 rounded-2xl bg-[#650D1B] text-white font-bold text-sm disabled:opacity-60"
            >
              {saving ? 'Agendando...' : 'Confirmar Clase'}
            </button>
          </form>
        </div>
      )}

      {/* Modal Solicitar Recuperación (Alumno) */}
      {showMakeupModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleRequestMakeup}
            className="bg-white rounded-3xl p-5 w-full max-w-md space-y-4 border border-[#E9E0D5]"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#252020]">Solicitar Recuperación</h3>
              <button type="button" onClick={() => setShowMakeupModal(false)}>
                <X className="w-5 h-5 text-[#7a5c43]" />
              </button>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-bold">Horarios o días que te acomodan</span>
              <input
                type="text"
                required
                value={makeupDates}
                onChange={(e) => setMakeupDates(e.target.value)}
                placeholder="Ej: Jueves tarde o Sábado AM"
                className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-bold">Motivo</span>
              <textarea
                rows={3}
                value={makeupReason}
                onChange={(e) => setMakeupReason(e.target.value)}
                placeholder="Opcional"
                className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
            </label>
            <button type="submit" className="w-full py-3 rounded-2xl bg-[#650D1B] text-white font-bold text-sm">
              Enviar solicitud al profesor
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
