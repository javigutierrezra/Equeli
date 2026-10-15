import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import { SchoolLesson } from '../types/equestrian';
import {
  GraduationCap,
  Activity,
  Flame,
  AlertCircle,
  CheckCircle2,
  Clock,
  User,
  Plus,
  ShieldCheck,
  Calendar,
  Sparkles
} from 'lucide-react';

export const SchoolFatigueTracker: React.FC = () => {
  const {
    horses,
    lessons,
    bookSchoolLesson,
    setSelectedHorseId,
    setActiveTab
  } = useEquestrian();

  const [selectedHorseId, setSelectHorseId] = useState<string>('');
  const [studentName, setStudentName] = useState<string>('');
  const [studentLevel, setStudentLevel] = useState<SchoolLesson['studentLevel']>('Iniciación');
  const [instructorName, setInstructorName] = useState<string>('Prof. Santiago Méndez');
  const [discipline, setDiscipline] = useState<SchoolLesson['discipline']>('Equitación Básica');
  const [durationMinutes, setDurationMinutes] = useState<number>(45);
  const [estimatedJumps, setEstimatedJumps] = useState<number>(0);
  const [startTime, setStartTime] = useState<string>('18:00');
  
  const [bookingMessage, setBookingMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const schoolHorses = horses.filter(h => h.isSchoolHorse);

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHorseId || !studentName) return;

    const horse = schoolHorses.find(h => h.id === selectedHorseId);
    if (!horse) return;

    const today = new Date().toISOString().split('T')[0];

    const result = bookSchoolLesson({
      horseId: horse.id,
      horseName: horse.name,
      studentName,
      studentLevel,
      instructorName,
      date: today,
      startTime,
      durationMinutes: Number(durationMinutes),
      discipline,
      intensity: estimatedJumps > 15 ? 'Alta' : estimatedJumps > 0 ? 'Media' : 'Baja',
      estimatedJumps: Number(estimatedJumps),
      status: 'Programada'
    });

    if (result.success) {
      setBookingMessage({ type: 'success', text: result.message });
      setStudentName('');
      setEstimatedJumps(0);
    } else {
      setBookingMessage({ type: 'error', text: result.message });
    }

    setTimeout(() => setBookingMessage(null), 8000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Academia de Equitación & Control de Fatiga Equina</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Protocolo de Bienestar Animal: Control riguroso de minutos de pista y saltos acumulados al día para erradicar sobreesfuerzos, lesiones de tendones y fatiga muscular.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-purple-950/40 border border-purple-800/40 px-3 py-2 rounded-xl text-center">
            <span className="text-lg font-bold text-purple-300 block">{schoolHorses.length}</span>
            <span className="text-[10px] text-purple-400">Caballos Escuela</span>
          </div>
          <div className="bg-slate-800 border border-slate-700 px-3 py-2 rounded-xl text-center">
            <span className="text-lg font-bold text-white block">{lessons.length}</span>
            <span className="text-[10px] text-slate-400">Clases Hoy</span>
          </div>
        </div>
      </div>

      {/* Booking Alert Banner */}
      {bookingMessage && (
        <div className={`p-4 rounded-xl text-xs font-semibold flex items-center space-x-2 border shadow-lg ${
          bookingMessage.type === 'success'
            ? 'bg-emerald-950/60 border-emerald-600/60 text-emerald-300'
            : 'bg-red-950/60 border-red-600/60 text-red-300'
        }`}>
          {bookingMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400" />
          )}
          <span>{bookingMessage.text}</span>
        </div>
      )}

      {/* Grid: Horses Live Fatigue Gauges + Scheduler */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: School Horses Workload Cards */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Activity className="w-4 h-4 text-purple-400" />
            <span>Monitor de Carga Diaria de la Manada de Escuela</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {schoolHorses.map(horse => {
              const currentMins = horse.currentDailyMinutes || 0;
              const maxMins = horse.maxDailyMinutes || 120;
              const currentJumps = horse.currentDailyJumps || 0;
              const maxJumps = horse.maxDailyJumps || 30;
              
              const minutesPercent = Math.round((currentMins / maxMins) * 100);
              const jumpsPercent = Math.round((currentJumps / maxJumps) * 100);

              const isFatigued = minutesPercent >= 90;
              const isModerate = minutesPercent >= 60 && minutesPercent < 90;

              return (
                <div
                  key={horse.id}
                  className={`rounded-2xl border p-4 space-y-3 transition ${
                    isFatigued
                      ? 'bg-slate-900/90 border-red-700/60 shadow-red-950/20'
                      : isModerate
                      ? 'bg-slate-900/90 border-amber-700/50'
                      : 'bg-slate-900/90 border-slate-800'
                  }`}
                >
                  {/* Top Horse Info */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={horse.photoUrl}
                        alt={horse.name}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-700 flex-shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-white text-sm">{horse.name}</h4>
                        <span className="text-[11px] text-slate-400 block">{horse.breed}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-medium">
                          Nivel: {horse.riderSkillLevel}
                        </span>
                      </div>
                    </div>

                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isFatigued
                        ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                        : isModerate
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {isFatigued ? 'Descanso Requerido' : isModerate ? 'Carga Moderada' : 'Apto para Clases'}
                    </span>
                  </div>

                  {/* Progress: Minutes of Work */}
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Minutos en pista hoy:</span>
                      <span className={`font-bold ${isFatigued ? 'text-red-400' : 'text-slate-200'}`}>
                        {currentMins} / {maxMins} min ({minutesPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          isFatigued ? 'bg-red-500' : isModerate ? 'bg-amber-400' : 'bg-purple-500'
                        }`}
                        style={{ width: `${Math.min(minutesPercent, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Progress: Daily Jumps */}
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Saltos acumulados:</span>
                      <span className="font-semibold text-slate-300">
                        {currentJumps} / {maxJumps} saltos ({jumpsPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-indigo-500 h-1.5 rounded-full"
                        style={{ width: `${Math.min(jumpsPercent, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Quick Action */}
                  <div className="pt-1 flex justify-between items-center text-xs">
                    <button
                      onClick={() => {
                        setSelectedHorseId(horse.id);
                        setActiveTab('horses');
                      }}
                      className="text-purple-400 hover:text-purple-300 font-semibold"
                    >
                      Ficha Médica →
                    </button>
                    <button
                      disabled={isFatigued}
                      onClick={() => {
                        setSelectHorseId(horse.id);
                        setDiscipline(horse.riderSkillLevel === 'Avanzado' ? 'Salto' : 'Equitación Básica');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs font-medium transition"
                    >
                      {isFatigued ? 'No disponible' : 'Seleccionar p/ Clase'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Today's Lessons Schedule Table */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-3 mt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                <span>Horario de Clases de Hoy (13 Octubre)</span>
              </h3>
              <span className="text-xs text-slate-400">{lessons.length} turnos programados</span>
            </div>

            <div className="divide-y divide-slate-800">
              {lessons.map(les => (
                <div key={les.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono font-bold text-amber-400 bg-slate-800 px-2 py-1 rounded-md text-xs">
                      {les.startTime}
                    </span>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white">{les.studentName}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                          {les.studentLevel}
                        </span>
                      </div>
                      <span className="text-slate-400 text-[11px]">
                        Caballo: <strong className="text-purple-300">{les.horseName}</strong> · Disciplina: {les.discipline} ({les.durationMinutes} min)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-right">
                    <span className="text-slate-400 text-[11px]">{les.instructorName}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      les.status === 'Completada' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-300'
                    }`}>
                      {les.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Smart Class Scheduler */}
        <div className="space-y-4">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Plus className="w-4 h-4 text-purple-400" />
                <span>Agendar Nueva Clase</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                El sistema valida automáticamente que el caballo no exceda su cupo diario antes de confirmar.
              </p>
            </div>

            <form onSubmit={handleBookSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1 font-medium">Caballo de Escuela</label>
                <select
                  value={selectedHorseId}
                  onChange={(e) => setSelectHorseId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-purple-500"
                  required
                >
                  <option value="">Selecciona un caballo de escuela...</option>
                  {schoolHorses.map(h => {
                    const mins = h.currentDailyMinutes || 0;
                    const max = h.maxDailyMinutes || 120;
                    const isOver = mins >= max;
                    return (
                      <option key={h.id} value={h.id} disabled={isOver}>
                        {h.name} - {mins}/{max} min {isOver ? '(LLENO)' : ''} ({h.riderSkillLevel})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-medium">Nombre del Alumno / Jinete</label>
                <input
                  type="text"
                  placeholder="ej. Martina Soto (12 años)"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Nivel del Alumno</label>
                  <select
                    value={studentLevel}
                    onChange={(e) => setStudentLevel(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                  >
                    <option value="Iniciación">Iniciación</option>
                    <option value="Intermedio">Intermedio</option>
                    <option value="Avanzado">Avanzado</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Horario Inicio</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Disciplina</label>
                  <select
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                  >
                    <option value="Equitación Básica">Básica / Asiento</option>
                    <option value="Salto">Salto en Pista</option>
                    <option value="Adiestramiento">Adiestramiento</option>
                    <option value="Volteo">Volteo</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Duración (min)</label>
                  <select
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                  >
                    <option value={30}>30 minutos</option>
                    <option value={45}>45 minutos</option>
                    <option value={60}>60 minutos</option>
                  </select>
                </div>
              </div>

              {discipline === 'Salto' && (
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Saltos Estimados de la Clase</label>
                  <input
                    type="number"
                    value={estimatedJumps}
                    onChange={(e) => setEstimatedJumps(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                    placeholder="ej. 10 saltos"
                  />
                </div>
              )}

              <div>
                <label className="text-slate-300 block mb-1 font-medium">Instructor</label>
                <input
                  type="text"
                  value={instructorName}
                  onChange={(e) => setInstructorName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                />
              </div>

              <button
                type="submit"
                disabled={!selectedHorseId || !studentName}
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold transition shadow-lg shadow-purple-900/30"
              >
                Verificar Bienestar & Agendar
              </button>
            </form>
          </div>

          {/* Welfare Rule Explanation */}
          <div className="bg-slate-800/40 border border-slate-700/60 p-4 rounded-2xl text-xs space-y-2">
            <span className="font-bold text-purple-300 block flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>Regla de Oro de la Escuela:</span>
            </span>
            <p className="text-slate-400 leading-relaxed">
              El algoritmo de EquiPulse impide que los profesores sobrecarguen a los caballos favoritos de la escuela. 
              Al limitar a <strong>120 minutos diarios</strong> y balancear jinetes principiantes con avanzados, se reducen las bajas por cojera en un <strong>65% anual</strong>.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
