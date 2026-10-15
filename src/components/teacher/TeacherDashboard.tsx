import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Clock, ArrowRight, Calendar as CalendarIcon, RotateCcw } from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const {
    activeTeacher,
    lessons,
    students,
    horses,
    setActiveTeacherTab
  } = useEqueli();

  // Filter lessons for this teacher
  const teacherLessons = lessons.filter(l => l.teacherId === activeTeacher?.id || l.teacherName === activeTeacher?.name);
  const myStudents = students.filter(s => s.assignedTeacherId === activeTeacher?.id);
  const completedLessons = teacherLessons.filter(l => l.status === 'Completada').length;
  const pendingLessons = teacherLessons.filter(l => l.status !== 'Completada');
  const rescheduledLessons = teacherLessons.filter(l => l.status === 'Reprogramada').length;

  const schoolHorses = horses.filter(h => h.ownerType === 'Propio Escuela');
  const overworkedHorses = schoolHorses.filter(h => (h.currentDailyMinutes || 0) >= (h.maxDailyMinutes || 120) * 0.9);

  return (
    <div className="space-y-6">
      
      {/* Teacher Cockpit Hero */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center space-x-4">
          <img
            src={activeTeacher?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
            alt={activeTeacher?.name || 'Profesor'}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#e8ded3] shadow-xs flex-shrink-0"
          />
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#ede3d5] text-[#54331c] border border-[#d8c7b3] text-[10px] font-black uppercase mb-1.5">
              <span>🎓 Instructor Oficial</span>
              <span>·</span>
              <span>{activeTeacher?.specialty || 'Instructor Ecuestre'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#2c1a0e]">
              ¡Hola, {activeTeacher?.name || 'Profesor'}!
            </h2>
            <p className="text-xs text-[#5a3e2b] mt-1 max-w-xl">
              Tienes <strong>{teacherLessons.length} clases programadas</strong> este mes. Gestiona tu calendario, huecos disponibles y reagenda alumnos con total seguridad.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 self-start md:self-auto">
          <button
            onClick={() => setActiveTeacherTab('calendar')}
            className="px-5 py-3 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs sm:text-sm shadow-sm transition flex items-center justify-center space-x-2"
          >
            <CalendarIcon className="w-4 h-4" />
            <span>Calendario & Reagendar</span>
          </button>
          <button
            onClick={() => setActiveTeacherTab('lessons')}
            className="px-4 py-3 rounded-2xl bg-[#faf7f2] hover:bg-[#ede5d8] text-[#54331c] border border-[#e8ded3] font-black text-xs sm:text-sm shadow-xs transition flex items-center justify-center space-x-2"
          >
            <span>Clases de Hoy</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Cards for Teacher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div
          onClick={() => setActiveTeacherTab('calendar')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#1e5631]/60 cursor-pointer transition shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Calendario Mensual</span>
            <span className="text-2xl group-hover:scale-110 transition">📅</span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-[#1e5631]">{teacherLessons.length}</span>
            <span className="text-xs text-[#7a5c43]">sesiones mes</span>
          </div>
          <div className="mt-3 flex justify-between text-[11px] font-semibold">
            <span className="text-[#5e35b1]">{rescheduledLessons} reagendadas</span>
            <span className="text-[#1e5631] font-bold">Ver agenda →</span>
          </div>
        </div>

        <div
          onClick={() => setActiveTeacherTab('lessons')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#54331c]/40 cursor-pointer transition shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Sesiones de Hoy</span>
            <span className="text-2xl">⏰</span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-[#2c1a0e]">{teacherLessons.filter(l => l.date === '2026-10-14').length}</span>
            <span className="text-xs text-[#7a5c43]">en pista hoy</span>
          </div>
          <div className="mt-3 flex justify-between text-[11px] font-semibold">
            <span className="text-[#1e5631] font-bold">{completedLessons} completadas</span>
            <span className="text-[#8a5300] font-bold">{pendingLessons.length} pendientes</span>
          </div>
        </div>

        <div
          onClick={() => setActiveTeacherTab('students')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#54331c]/40 cursor-pointer transition shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Mis Alumnos</span>
            <span className="text-2xl">👨‍🎓</span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-[#54331c]">{myStudents.length}</span>
            <span className="text-xs text-[#7a5c43]">jinetes</span>
          </div>
          <div className="mt-3 text-[11px] text-[#7a5c43]">
            Seguimiento y control de bonos
          </div>
        </div>

        <div
          onClick={() => setActiveTeacherTab('horses')}
          className="bg-white p-5 rounded-3xl border border-[#e8ded3] hover:border-[#54331c]/40 cursor-pointer transition shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8a6e57] uppercase tracking-wider">Caballos Escuela</span>
            <span className="text-2xl">🐎</span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-[#2c1a0e]">{schoolHorses.length}</span>
            <span className="text-xs text-[#7a5c43]">disponibles</span>
          </div>
          <div className="mt-3 text-[11px]">
            {overworkedHorses.length > 0 ? (
              <span className="text-red-600 font-bold">{overworkedHorses.length} cerca del límite</span>
            ) : (
              <span className="text-[#1e5631] font-bold">Carga óptima</span>
            )}
          </div>
        </div>

      </div>

      {/* Today's Agenda View */}
      <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-[#2c1a0e] flex items-center space-x-2">
            <Clock className="w-4 h-4 text-[#54331c]" />
            <span>Mis Sesiones Programadas para Hoy</span>
          </h3>
          <span className="text-xs text-[#7a5c43]">{teacherLessons.length} asignadas</span>
        </div>

        <div className="divide-y divide-[#f0e8dc]">
          {teacherLessons.map(lesson => (
            <div key={lesson.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center space-x-3.5">
                <span className="font-mono font-black text-[#54331c] bg-[#ede3d5] px-3 py-1.5 rounded-xl text-sm border border-[#d8c7b3]">
                  {lesson.startTime}
                </span>
                <div>
                  <div className="flex items-center space-x-2">
                    <strong className="text-[#2c1a0e] text-sm">{lesson.studentName}</strong>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c] font-bold">
                      {lesson.studentLevel}
                    </span>
                  </div>
                  <span className="text-[#7a5c43] text-xs">
                    Monta: <strong className="text-[#1e5631]">{lesson.horseName}</strong> · {lesson.arena} ({lesson.discipline})
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  lesson.status === 'Completada' ? 'bg-[#e8f5e9] text-[#1e5631]' : 'bg-[#fdf0d5] text-[#8a5300]'
                }`}>
                  {lesson.status}
                </span>

                <button
                  onClick={() => setActiveTeacherTab('lessons')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs transition"
                >
                  Gestionar →
                </button>
              </div>
            </div>
          ))}

          {teacherLessons.length === 0 && (
            <div className="py-8 text-center text-[#8a6e57] text-xs">
              No tienes sesiones asignadas para el día de hoy.
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
