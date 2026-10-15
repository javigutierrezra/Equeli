import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Lesson } from '../../types/equeli';
import { LessonAttendanceModal } from '../admin/LessonAttendanceModal';
import { RescheduleLessonModal } from './RescheduleLessonModal';
import { CheckCircle2, ArrowRightLeft, Users, User, MapPin, RotateCcw, Calendar as CalendarIcon } from 'lucide-react';

export const TeacherLessons: React.FC = () => {
  const {
    activeTeacher,
    lessons,
    horses,
    switchLessonHorse,
    setActiveTeacherTab
  } = useEqueli();

  const [selectedLessonForAttendance, setSelectedLessonForAttendance] = useState<Lesson | null>(null);
  const [reschedulingLesson, setReschedulingLesson] = useState<Lesson | null>(null);
  const [switchingLessonId, setSwitchingLessonId] = useState<string | null>(null);
  const [targetHorseId, setTargetHorseId] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string>('');

  const teacherLessons = lessons.filter(l => l.teacherId === activeTeacher?.id || l.teacherName === activeTeacher?.name);
  const schoolHorses = horses.filter(h => h.ownerType === 'Propio Escuela');
  const currentSwitchingLesson = lessons.find(l => l.id === switchingLessonId);

  const handleSwitchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!switchingLessonId || !targetHorseId) return;

    const res = switchLessonHorse(switchingLessonId, targetHorseId);
    if (res.success) {
      setToastMsg(res.message);
      setSwitchingLessonId(null);
      setTargetHorseId('');
    } else {
      alert(res.message);
    }
    setTimeout(() => setToastMsg(''), 5000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] flex items-center space-x-2">
            <span>📅 Mis Clases & Asistencias en Pista</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-1">
            Profesor: <strong>{activeTeacher?.name || 'Profesor'}</strong> · Pasa lista individual por alumno, evalúa el progreso técnico y previene sobreesfuerzos de los caballos.
          </p>
        </div>

        <div className="flex items-center space-x-2.5 self-start md:self-auto">
          <button
            onClick={() => setActiveTeacherTab('calendar')}
            className="px-4 py-2 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs transition flex items-center space-x-1.5 shadow-xs"
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Ver Calendario Mensual</span>
          </button>
          <span className="text-xs px-3.5 py-2 rounded-xl bg-[#ede3d5] text-[#54331c] border border-[#d8c7b3] font-black">
            {teacherLessons.filter(l => l.status === 'Completada').length} de {teacherLessons.length} sesiones
          </span>
        </div>
      </div>

      {toastMsg && (
        <div className="p-4 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#1e5631]" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Lesson Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {teacherLessons.map(lesson => {
          const participants = lesson.participants && lesson.participants.length > 0
            ? lesson.participants
            : [
                {
                  studentId: lesson.studentId,
                  studentName: lesson.studentName,
                  studentLevel: lesson.studentLevel,
                  horseId: lesson.horseId,
                  horseName: lesson.horseName,
                  attendance: lesson.attendance === 'Asistió' ? 'Asistió' : lesson.attendance === 'Ausente' ? 'AusenteInjustificado' : 'Pendiente',
                  sessionDeducted: lesson.status === 'Completada',
                  notes: lesson.teacherNotes,
                  rating: lesson.rating
                }
              ];

          const isCompleted = lesson.status === 'Completada';

          return (
            <div
              key={lesson.id}
              className={`bg-white rounded-3xl border p-5 space-y-4 shadow-xs transition flex flex-col justify-between ${
                isCompleted ? 'border-[#e8ded3]' : 'border-[#54331c]/30 hover:border-[#54331c]'
              }`}
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono font-black text-[#54331c] bg-[#ede3d5] border border-[#d8c7b3] px-3 py-1.5 rounded-xl text-sm">
                      {lesson.startTime}
                    </span>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-black text-[#2c1a0e] text-base">
                          {lesson.isGroup ? 'Tanda Grupal' : lesson.studentName}
                        </h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c] font-bold flex items-center space-x-1">
                          {lesson.isGroup ? <Users className="w-3 h-3 inline mr-0.5" /> : <User className="w-3 h-3 inline mr-0.5" />}
                          <span>{lesson.isGroup ? `${participants.length} jinetes` : `Nivel ${lesson.studentLevel}`}</span>
                        </span>
                      </div>
                      <p className="text-xs text-[#7a5c43] mt-0.5 flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-[#1e5631]" />
                        <span>{lesson.arena} · {lesson.discipline} ({lesson.durationMinutes} min)</span>
                      </p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    isCompleted
                      ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                      : 'bg-[#fdf0d5] text-[#8a5300] border border-[#fae2b1]'
                  }`}>
                    {lesson.status}
                  </span>
                </div>

                {/* Participants & Horses List */}
                <div className="bg-[#faf7f2] p-3 rounded-2xl border border-[#e8ded3] space-y-2 text-xs">
                  <span className="text-[10px] font-bold text-[#8a6e57] uppercase block">
                    Alumnos y Caballos en Pista:
                  </span>
                  <div className="space-y-2">
                    {participants.map((p, idx) => {
                      const horse = horses.find(h => h.id === p.horseId);
                      const isTired = horse && horse.currentDailyMinutes >= horse.maxDailyMinutes * 0.9;

                      return (
                        <div key={idx} className="p-2.5 bg-white rounded-xl border border-[#e8ded3] flex items-center justify-between">
                          <div>
                            <div className="flex items-center space-x-2">
                              <strong className="text-xs font-black text-[#2c1a0e]">{p.studentName}</strong>
                              <span className="text-[10px] text-[#7a5c43]">({p.studentLevel})</span>
                            </div>
                            <span className="text-[11px] text-[#1e5631] font-bold">
                              🐎 {p.horseName} {horse ? `(${horse.currentDailyMinutes}/${horse.maxDailyMinutes}m)` : ''}
                            </span>
                          </div>

                          <div className="flex items-center space-x-2">
                            {isTired && (
                              <span className="text-[9px] font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded border border-red-200">
                                Fatiga
                              </span>
                            )}
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              p.attendance === 'Asistió'
                                ? 'bg-[#e8f5e9] text-[#1e5631]'
                                : p.attendance === 'AusenteJustificado'
                                ? 'bg-blue-50 text-blue-700'
                                : p.attendance === 'AusenteInjustificado'
                                ? 'bg-red-50 text-red-700'
                                : 'bg-[#fdf0d5] text-[#8a5300]'
                            }`}>
                              {p.attendance}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Administrative notes if completed */}
                {isCompleted && lesson.teacherNotes && (
                  <div className="bg-[#fcfaf7] p-3 rounded-2xl border border-[#ebdccb] text-xs space-y-1">
                    <span className="text-[10px] text-[#7a5c43] font-bold block">Observación Registrada:</span>
                    <p className="text-[#5a3e2b] italic">"{lesson.teacherNotes}"</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#f0e8dc] flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedLessonForAttendance(lesson)}
                  className={`flex-1 py-2.5 rounded-2xl font-black text-xs transition flex items-center justify-center space-x-1.5 ${
                    isCompleted
                      ? 'bg-[#ede3d5] hover:bg-[#e0d2c1] text-[#2c1a0e]'
                      : 'bg-[#1e5631] hover:bg-[#164324] text-white shadow-md shadow-[#1e5631]/20'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? 'Revisar Asistencias' : 'Pasar Lista'}</span>
                </button>

                {!isCompleted && (
                  <button
                    onClick={() => setReschedulingLesson(lesson)}
                    className="py-2.5 px-3 rounded-2xl bg-white hover:bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] font-bold text-xs transition flex items-center space-x-1"
                    title="Reagendar clase a otra fecha u horario"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reagendar</span>
                  </button>
                )}

                {!isCompleted && (
                  <button
                    onClick={() => setSwitchingLessonId(lesson.id)}
                    className="p-2.5 rounded-2xl bg-[#faf7f2] hover:bg-[#ede5d8] text-[#54331c] border border-[#e8ded3] transition"
                    title="Sustituir caballo si está fatigado"
                  >
                    <ArrowRightLeft className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Reschedule Modal */}
      <RescheduleLessonModal
        lesson={reschedulingLesson}
        isOpen={Boolean(reschedulingLesson)}
        onClose={() => setReschedulingLesson(null)}
        onSuccess={(msg) => setToastMsg(msg)}
      />

      {/* Attendance Modal */}
      <LessonAttendanceModal
        lesson={selectedLessonForAttendance}
        isOpen={Boolean(selectedLessonForAttendance)}
        onClose={() => setSelectedLessonForAttendance(null)}
      />

      {/* Switch Horse Modal */}
      {switchingLessonId && currentSwitchingLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm">
          <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-base font-black text-[#2c1a0e]">Sustituir Caballo de la Clase</h3>
            <p className="text-xs text-[#5a3e2b]">
              Caballo actual: <strong className="text-[#7a481f]">{currentSwitchingLesson.horseName}</strong>. Selecciona un caballo de escuela apto:
            </p>

            <form onSubmit={handleSwitchSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[#2c1a0e] block mb-1 font-bold">Nuevo Caballo Asignado</label>
                <select
                  value={targetHorseId}
                  onChange={(e) => setTargetHorseId(e.target.value)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-2.5 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                  required
                >
                  <option value="">Selecciona un caballo...</option>
                  {schoolHorses.filter(h => h.id !== currentSwitchingLesson.horseId).map(h => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.currentDailyMinutes}/{h.maxDailyMinutes} min hoy)
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-[#f0e8dc]">
                <button
                  type="button"
                  onClick={() => setSwitchingLessonId(null)}
                  className="px-4 py-2 text-[#7a5c43] hover:text-[#2c1a0e]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!targetHorseId}
                  className="px-5 py-2.5 bg-[#54331c] hover:bg-[#422613] text-white font-black rounded-xl transition shadow-xs"
                >
                  Confirmar Cambio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
