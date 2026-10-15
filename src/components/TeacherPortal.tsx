import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import { SchoolLesson, Student } from '../types/equestrian';
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  Clock,
  User,
  Star,
  Activity,
  ArrowRightLeft,
  MessageSquare,
  Sparkles,
  Phone,
  AlertCircle,
  Plus,
  X,
  Target
} from 'lucide-react';

export const TeacherPortal: React.FC = () => {
  const {
    lessons,
    students,
    horses,
    completeLesson,
    switchLessonHorse,
    activeTeacherName,
    setActiveTeacherName,
    setActiveTab,
    setSelectedHorseId
  } = useEquestrian();

  const [activeTabSub, setActiveTabSub] = useState<'schedule' | 'students' | 'horses'>('schedule');
  
  // Feedback / Completion Modal
  const [evaluatingLessonId, setEvaluatingLessonId] = useState<string | null>(null);
  const [attendance, setAttendance] = useState<'Asistió' | 'Ausente'>('Asistió');
  const [teacherNotes, setTeacherNotes] = useState<string>('');
  const [rating, setRating] = useState<number>(5);
  const [toastMsg, setToastMsg] = useState<string>('');

  // Switch Horse Modal
  const [switchingLessonId, setSwitchingLessonId] = useState<string | null>(null);
  const [targetHorseId, setTargetHorseId] = useState<string>('');

  // Filter lessons for the active instructor or all
  const teacherLessons = lessons.filter(l => 
    activeTeacherName === 'all' ? true : l.instructorName === activeTeacherName
  );

  const schoolHorses = horses.filter(h => h.isSchoolHorse);

  const handleCompleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evaluatingLessonId) return;

    completeLesson(evaluatingLessonId, attendance, teacherNotes, rating);
    setToastMsg('¡Clase completada y evaluada con éxito! Progreso guardado en la ficha del alumno.');
    setEvaluatingLessonId(null);
    setTeacherNotes('');
    setTimeout(() => setToastMsg(''), 5000);
  };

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

  const currentEvaluatingLesson = lessons.find(l => l.id === evaluatingLessonId);
  const currentSwitchingLesson = lessons.find(l => l.id === switchingLessonId);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Friendly Teacher Header */}
      <div className="bg-gradient-to-r from-purple-950/60 via-slate-900 to-amber-950/40 p-6 rounded-3xl border border-purple-500/30 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold mb-2">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              <span>Portal Exclusivo del Profesor / Instructor</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Bienvenido, {activeTeacherName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Gestiona tus clases de hoy, pasa lista, califica la evolución de tus alumnos y vigila el bienestar y fatiga de cada caballo en pista.
            </p>
          </div>

          {/* Instructor selector */}
          <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-700/80 text-xs flex items-center space-x-3">
            <span className="text-slate-400 font-medium">Instructor activo:</span>
            <select
              value={activeTeacherName}
              onChange={(e) => setActiveTeacherName(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white font-bold rounded-xl px-3 py-1.5 focus:outline-none focus:border-purple-500"
            >
              <option value="Prof. Santiago Méndez">Prof. Santiago Méndez (Salto)</option>
              <option value="Profa. Lucía Morales">Profa. Lucía Morales (Iniciación & Pony)</option>
              <option value="all">Ver Todas las Clases de la Escuela</option>
            </select>
          </div>
        </div>

        {/* Quick Tabs */}
        <div className="flex space-x-2 mt-6 pt-4 border-t border-slate-800/80 text-xs font-semibold">
          <button
            onClick={() => setActiveTabSub('schedule')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 ${
              activeTabSub === 'schedule'
                ? 'bg-purple-600 text-white font-bold shadow-lg shadow-purple-900/40'
                : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Mi Agenda de Clases ({teacherLessons.length})</span>
          </button>
          <button
            onClick={() => setActiveTabSub('students')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 ${
              activeTabSub === 'students'
                ? 'bg-purple-600 text-white font-bold shadow-lg shadow-purple-900/40'
                : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Mis Alumnos & Objetivos ({students.length})</span>
          </button>
          <button
            onClick={() => setActiveTabSub('horses')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 ${
              activeTabSub === 'horses'
                ? 'bg-purple-600 text-white font-bold shadow-lg shadow-purple-900/40'
                : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Disponibilidad de Caballos ({schoolHorses.length})</span>
          </button>
        </div>
      </div>

      {/* Toast alert */}
      {toastMsg && (
        <div className="p-4 rounded-2xl bg-emerald-950/70 border border-emerald-500/60 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-fade-in shadow-xl">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* TAB 1: TEACHER SCHEDULE */}
      {activeTabSub === 'schedule' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Clock className="w-4 h-4 text-purple-400" />
              <span>Clases Programadas para Hoy</span>
            </h3>
            <span className="text-xs text-slate-400">
              {teacherLessons.filter(l => l.status === 'Completada').length} de {teacherLessons.length} completadas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teacherLessons.map(lesson => {
              const horse = horses.find(h => h.id === lesson.horseId);
              const student = students.find(s => s.name.toLowerCase().includes(lesson.studentName.split(' ')[0].toLowerCase()));
              const isOverworked = horse && (horse.currentDailyMinutes || 0) >= (horse.maxDailyMinutes || 120) * 0.9;

              return (
                <div
                  key={lesson.id}
                  className={`bg-slate-900/90 rounded-3xl border p-5 space-y-4 transition shadow-lg ${
                    lesson.status === 'Completada'
                      ? 'border-slate-800 opacity-90'
                      : 'border-purple-500/40 hover:border-purple-400'
                  }`}
                >
                  {/* Card Top */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="font-mono font-extrabold text-amber-400 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-xl text-sm">
                        {lesson.startTime}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-white text-base">{lesson.studentName}</h4>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold">
                            {lesson.studentLevel}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {lesson.discipline} · {lesson.durationMinutes} minutos · {lesson.instructorName}
                        </p>
                      </div>
                    </div>

                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      lesson.status === 'Completada'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {lesson.status}
                    </span>
                  </div>

                  {/* Horse Welfare in this lesson */}
                  {horse && (
                    <div className="bg-slate-800/60 rounded-2xl p-3 border border-slate-700/60 flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-3">
                        <img
                          src={horse.photoUrl}
                          alt={horse.name}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-600"
                        />
                        <div>
                          <span className="text-slate-400 text-[11px] block">Caballo Asignado:</span>
                          <strong className="text-white text-sm">{horse.name}</strong>
                          <span className="text-[10px] text-slate-400 ml-1.5">
                            ({horse.currentDailyMinutes}/{horse.maxDailyMinutes} min hoy)
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {isOverworked && (
                          <span className="text-[10px] font-bold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-800/40">
                            Carga Alta
                          </span>
                        )}
                        <button
                          onClick={() => setSwitchingLessonId(lesson.id)}
                          className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold transition flex items-center space-x-1"
                          title="Cambiar a otro caballo si este está cansado"
                        >
                          <ArrowRightLeft className="w-3 h-3 text-amber-400" />
                          <span>Cambiar</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Teacher Feedback / Notes if completed */}
                  {lesson.status === 'Completada' && lesson.teacherNotes && (
                    <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/40 text-xs space-y-1">
                      <div className="flex justify-between items-center text-slate-400 text-[11px]">
                        <span>Notas del Profesor:</span>
                        <div className="flex text-amber-400">
                          {Array.from({ length: lesson.studentRating || 5 }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-200 italic">"{lesson.teacherNotes}"</p>
                    </div>
                  )}

                  {/* Action Button for Teacher */}
                  {lesson.status === 'Programada' && (
                    <div className="pt-1">
                      <button
                        onClick={() => {
                          setEvaluatingLessonId(lesson.id);
                          setAttendance('Asistió');
                          setRating(5);
                          setTeacherNotes('');
                        }}
                        className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition flex items-center justify-center space-x-2 shadow-lg shadow-purple-900/30"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Pasar Asistencia & Evaluar Alumno</span>
                      </button>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: STUDENTS DIRECTORY */}
      {activeTabSub === 'students' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <User className="w-4 h-4 text-purple-400" />
                <span>Expediente de Alumnos & Objetivos de Equitación</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Seguimiento de habilidades: Asiento, impulsión, salto y horas contratadas al mes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {students.map(student => {
              const progressPct = Math.round((student.completedClasses / student.enrolledClassesMonth) * 100);

              return (
                <div key={student.id} className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-lg flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-3.5">
                      <img
                        src={student.photoUrl}
                        alt={student.name}
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-700"
                      />
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h4 className="font-bold text-white text-base">{student.name}</h4>
                          <span className="text-[10px] text-slate-400">({student.age} años)</span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold mt-1 inline-block">
                          Nivel: {student.level}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar of Monthly Plan */}
                    <div className="mt-4 space-y-1.5 text-xs bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Clases del Mes:</span>
                        <span className="font-bold text-purple-300">{student.completedClasses} de {student.enrolledClassesMonth} tomadas ({progressPct}%)</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(progressPct, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Goal / Objective */}
                    <div className="mt-3 text-xs space-y-1">
                      <span className="font-semibold text-amber-400 flex items-center space-x-1 text-[11px]">
                        <Target className="w-3.5 h-3.5" />
                        <span>Objetivo Pedagógico Actual:</span>
                      </span>
                      <p className="text-slate-300 bg-slate-800/30 p-2.5 rounded-xl border border-slate-700/40 leading-relaxed text-xs">
                        {student.currentObjective}
                      </p>
                    </div>

                    {student.preferredHorseName && (
                      <div className="mt-2 text-[11px] text-slate-400">
                        Caballo preferido: <strong className="text-white">{student.preferredHorseName}</strong>
                      </div>
                    )}
                  </div>

                  {/* Guardian contact */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Tutor: {student.guardianName}</span>
                    <a
                      href={`tel:${student.guardianPhone}`}
                      className="text-amber-400 hover:text-amber-300 font-semibold flex items-center space-x-1"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{student.guardianPhone}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: SCHOOL HORSES WELFARE */}
      {activeTabSub === 'horses' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Activity className="w-4 h-4 text-purple-400" />
              <span>Semáforo de Esfuerzo de la Manada de Escuela</span>
            </h3>
            <span className="text-xs text-slate-400">Máximo recomendado: 120 minutos/día</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {schoolHorses.map(horse => {
              const mins = horse.currentDailyMinutes || 0;
              const maxMins = horse.maxDailyMinutes || 120;
              const pct = Math.round((mins / maxMins) * 100);
              const isOver = pct >= 90;
              const isMid = pct >= 60 && pct < 90;

              return (
                <div key={horse.id} className="bg-slate-900/90 rounded-3xl border border-slate-800 p-4 space-y-3 shadow-lg">
                  <div className="relative h-32 rounded-2xl overflow-hidden">
                    <img src={horse.photoUrl} alt={horse.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isOver
                          ? 'bg-red-500 text-white'
                          : isMid
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-emerald-500 text-white'
                      }`}>
                        {isOver ? 'Descanso Requerido' : isMid ? '1 Clase Máx' : 'Fresco'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-white text-sm">{horse.name}</h4>
                    <p className="text-[11px] text-slate-400">Nivel jinete: {horse.riderSkillLevel}</p>

                    <div className="mt-2 space-y-1 text-xs">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Carga hoy:</span>
                        <strong className="text-white">{mins}/{maxMins} min ({pct}%)</strong>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full ${
                            isOver ? 'bg-red-500' : isMid ? 'bg-amber-400' : 'bg-emerald-400'
                          }`}
                          style={{ width: `${Math.min(pct, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL: COMPLETE AND EVALUATE LESSON */}
      {evaluatingLessonId && currentEvaluatingLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <GraduationCap className="w-5 h-5 text-purple-400" />
                  <span>Evaluar Clase de {currentEvaluatingLesson.studentName}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Caballo: {currentEvaluatingLesson.horseName} · {currentEvaluatingLesson.discipline}
                </p>
              </div>
              <button onClick={() => setEvaluatingLessonId(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCompleteSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 block mb-1.5 font-medium">Asistencia del Alumno</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAttendance('Asistió')}
                    className={`py-2 rounded-xl font-bold transition text-xs ${
                      attendance === 'Asistió'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    ✓ Alumno Asistió
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance('Ausente')}
                    className={`py-2 rounded-xl font-bold transition text-xs ${
                      attendance === 'Ausente'
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    ✗ Ausente (No asistió)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-medium">Observaciones Administrativas</label>
                <textarea
                  rows={3}
                  placeholder="ej. Llegada puntual, reporte sobre el caballo, o aviso a la administración..."
                  value={teacherNotes}
                  onChange={(e) => setTeacherNotes(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-purple-500"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEvaluatingLessonId(null)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition shadow-lg shadow-purple-900/30"
                >
                  Guardar y Cerrar Clase
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: SWITCH HORSE */}
      {switchingLessonId && currentSwitchingLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <ArrowRightLeft className="w-5 h-5 text-amber-400" />
                  <span>Cambiar Caballo de la Clase</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Alumno: {currentSwitchingLesson.studentName} ({currentSwitchingLesson.studentLevel})
                </p>
              </div>
              <button onClick={() => setSwitchingLessonId(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSwitchSubmit} className="space-y-4 text-xs">
              <p className="text-slate-300">
                Caballo actual: <strong className="text-amber-400">{currentSwitchingLesson.horseName}</strong>. 
                Selecciona un caballo sustituto descansado:
              </p>

              <div>
                <label className="text-slate-300 block mb-1 font-medium">Nuevo Caballo Sustituto</label>
                <select
                  value={targetHorseId}
                  onChange={(e) => setTargetHorseId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                  required
                >
                  <option value="">Selecciona un caballo...</option>
                  {schoolHorses.filter(h => h.id !== currentSwitchingLesson.horseId).map(h => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.currentDailyMinutes || 0}/{h.maxDailyMinutes} min) - Nivel {h.riderSkillLevel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setSwitchingLessonId(null)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!targetHorseId}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition"
                >
                  Confirmar Sustitución
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
