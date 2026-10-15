import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Student, Lesson } from '../../types/equeli';
import { DeactivateStudentModal } from '../modals/DeactivateStudentModal';
import {
  Phone,
  Layers,
  Calendar,
  UserCheck,
  UserX,
  FileText,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  MapPin,
  X,
  ShieldCheck,
  Info
} from 'lucide-react';

export const TeacherStudents: React.FC = () => {
  const {
    activeTeacher,
    students,
    lessons,
    sessionPackages,
    reactivateStudentWithAudit,
    isAtCapacity,
    activeStudentsLimit,
    currentPlanInfo
  } = useEqueli();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Activo' | 'Inactivo'>('all');
  const [selectedStudentForDeactivate, setSelectedStudentForDeactivate] = useState<Student | null>(null);
  const [selectedStudentForDetail, setSelectedStudentForDetail] = useState<Student | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Students assigned to this teacher
  const myStudents = students.filter(s => s.assignedTeacherId === activeTeacher?.id);

  const filteredStudents = myStudents.filter(s => {
    const matchesSearch =
      (s.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (s.guardianName || '').toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;
    if (statusFilter !== 'all' && (s.status || 'Activo') !== statusFilter) return false;
    return true;
  });

  const activeCount = myStudents.filter(s => (s.status || 'Activo') === 'Activo').length;
  const inactiveCount = myStudents.filter(s => (s.status || 'Activo') === 'Inactivo').length;

  const handleReactivate = (student: Student) => {
    const res = reactivateStudentWithAudit(student.id, activeTeacher?.name || 'Profesor');
    setFeedbackMsg(res.message);
    setTimeout(() => setFeedbackMsg(''), 6000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3]">
              Portal del Profesor
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Gestión de Alumnos Asignados</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] mt-1 flex items-center space-x-2">
            <span>👨‍🎓 Alumnos a Cargo ({activeTeacher?.name || 'Profesor'})</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-0.5">
            Consulta el saldo de clases de tus jinetes, asistencias registradas, estado de matrícula y datos de contacto de tutores.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs px-3.5 py-2 rounded-xl bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9] font-black">
            {activeCount} activos
          </span>
          {inactiveCount > 0 && (
            <span className="text-xs px-3.5 py-2 rounded-xl bg-amber-50 text-[#54331c] border border-[#ebdccb] font-bold">
              {inactiveCount} inactivos archivados
            </span>
          )}
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-4 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
          <Info className="w-4 h-4 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              statusFilter === 'all'
                ? 'bg-[#54331c] text-white shadow-xs'
                : 'bg-white text-[#5a3e2b] border border-[#e8ded3] hover:bg-[#ede5d8]'
            }`}
          >
            Todos ({myStudents.length})
          </button>

          <button
            onClick={() => setStatusFilter('Activo')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              statusFilter === 'Activo'
                ? 'bg-[#1e5631] text-white shadow-xs'
                : 'bg-white text-[#1e5631] border border-[#c8e6c9] hover:bg-[#e8f5e9]'
            }`}
          >
            Activos ({activeCount})
          </button>

          <button
            onClick={() => setStatusFilter('Inactivo')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              statusFilter === 'Inactivo'
                ? 'bg-[#7a5c43] text-white shadow-xs'
                : 'bg-white text-[#7a5c43] border border-[#d8c7b3] hover:bg-[#ede5d8]'
            }`}
          >
            Inactivos ({inactiveCount})
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#8a6e57] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar jinete o tutor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 bg-white border border-[#e8ded3] rounded-2xl pl-9 pr-4 py-2 text-xs text-[#2c1a0e] placeholder-[#a8907d] focus:outline-none focus:border-[#164228]"
          />
        </div>
      </div>

      {/* Student Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map(student => {
          const isActive = (student.status || 'Activo') === 'Activo';
          const studentLessons = lessons.filter(l =>
            l.studentId === student.id || (l.participants && l.participants.some(p => p.studentId === student.id))
          );
          const completedLessons = studentLessons.filter(l => l.status === 'Completada');
          const lastLesson = completedLessons[0];
          const hasDebt = (student.financialBalanceDue || 0) > 0;

          return (
            <div
              key={student.id}
              className={`bg-white rounded-3xl border p-5 space-y-4 shadow-xs transition flex flex-col justify-between ${
                isActive
                  ? 'border-[#e8ded3] hover:border-[#54331c]/40'
                  : 'border-[#ebdccb] bg-[#fcfaf7] opacity-90'
              }`}
            >
              <div className="space-y-4">
                {/* Header: Photo, Name, Level and Status */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={student.photoUrl}
                      alt={student.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-[#e8ded3] shrink-0"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h3 className="font-black text-[#2c1a0e] text-base">{student.name}</h3>
                        <span className="text-[10px] text-[#7a5c43] font-bold">({student.age} años)</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede3d5] text-[#54331c] font-bold inline-block">
                          {student.level}
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center space-x-1 ${
                          isActive
                            ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                            : 'bg-amber-100/70 text-[#54331c] border border-amber-200'
                        }`}>
                          {isActive ? <UserCheck className="w-3 h-3 inline" /> : <UserX className="w-3 h-3 inline" />}
                          <span>{isActive ? 'Activo' : 'Inactivo (archivado)'}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Payment status: relevant for classes without showing full club accounting */}
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                    hasDebt
                      ? 'bg-amber-100 text-amber-900 border border-amber-200'
                      : 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                  }`}>
                    {hasDebt ? 'Cuota Pendiente' : 'Cuota al día'}
                  </span>
                </div>

                {/* Practical Administrative Metrics */}
                <div className="bg-[#faf7f2] p-3 rounded-2xl border border-[#e8ded3] space-y-2 text-xs">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#7a5c43] flex items-center space-x-1">
                      <Layers className="w-3.5 h-3.5 text-[#1e5631]" />
                      <span>Clases que le quedan:</span>
                    </span>
                    <strong className={`font-black ${
                      (student.sessionBalance || 0) > 0 ? 'text-[#1e5631]' : 'text-red-700'
                    }`}>
                      {student.sessionBalance || 0} disponibles
                    </strong>
                  </div>

                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#7a5c43] flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#54331c]" />
                      <span>Plan contratado:</span>
                    </span>
                    <strong className="text-[#2c1a0e] truncate">{student.activePlan}</strong>
                  </div>

                  <div className="flex justify-between items-center text-[11px] pt-1 border-t border-[#ebdccb]">
                    <span className="text-[#7a5c43]">Clases completadas:</span>
                    <strong className="text-[#54331c]">{completedLessons.length} sesiones</strong>
                  </div>
                </div>

                {/* Last Class Information */}
                {lastLesson && (
                  <div className="p-2.5 rounded-xl bg-[#fcfaf7] border border-[#ebdccb] text-xs space-y-1">
                    <div className="flex justify-between items-center text-[10px] text-[#7a5c43]">
                      <span>Última clase registrada:</span>
                      <span className="font-mono">{lastLesson.date}</span>
                    </div>
                    <div className="text-[11px] text-[#2c1a0e]">
                      <strong>{lastLesson.discipline}</strong> · Caballo: {lastLesson.horseName}
                    </div>
                    {lastLesson.teacherNotes && (
                      <p className="text-[10px] text-[#7a5c43] italic mt-0.5">"{lastLesson.teacherNotes}"</p>
                    )}
                  </div>
                )}

                {/* Audit trail if available */}
                {student.statusChangedAt && (
                  <div className="text-[10px] text-[#8a6e57] italic px-1">
                    Estado actualizado por {student.statusChangedBy} el {student.statusChangedAt.split('T')[0]}
                    {student.statusChangeReason && ` (${student.statusChangeReason})`}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#f0e8dc] space-y-2">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedStudentForDetail(student)}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-bold text-xs transition flex items-center justify-center space-x-1.5 shadow-2xs"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Ficha de Clases</span>
                  </button>

                  {isActive ? (
                    <button
                      onClick={() => setSelectedStudentForDeactivate(student)}
                      className="py-2 px-3 rounded-xl bg-white border border-[#d8c7b3] hover:bg-amber-50 text-[#7a5c43] font-bold text-xs transition flex items-center space-x-1 shrink-0"
                      title="Desactivar alumno con advertencia de compromisos"
                    >
                      <UserX className="w-3.5 h-3.5 text-amber-700" />
                      <span>Desactivar</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleReactivate(student)}
                      className="py-2 px-3 rounded-xl bg-[#e8f5e9] border border-[#c8e6c9] hover:bg-[#c8e6c9] text-[#1e5631] font-bold text-xs transition flex items-center space-x-1 shrink-0"
                      title="Reactivar como alumno activo comprobando límite de plan"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Reactivar</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#7a5c43] px-1 pt-1">
                  <span className="truncate">Tutor: {student.guardianName}</span>
                  <a
                    href={`tel:${student.guardianPhone}`}
                    className="text-[#1e5631] hover:underline font-bold flex items-center space-x-1 shrink-0"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{student.guardianPhone}</span>
                  </a>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Deactivate Student Warning & Audit Modal */}
      <DeactivateStudentModal
        isOpen={Boolean(selectedStudentForDeactivate)}
        student={selectedStudentForDeactivate}
        onClose={() => setSelectedStudentForDeactivate(null)}
        onSuccess={(msg) => {
          setFeedbackMsg(msg);
          setTimeout(() => setFeedbackMsg(''), 6000);
        }}
      />

      {/* Student Operational Record Modal for Teacher */}
      {selectedStudentForDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-5 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
              <div className="flex items-center space-x-3">
                <img
                  src={selectedStudentForDetail.photoUrl}
                  alt={selectedStudentForDetail.name}
                  className="w-12 h-12 rounded-2xl object-cover border border-[#e8ded3]"
                />
                <div>
                  <h3 className="text-lg font-black text-[#2c1a0e]">
                    {selectedStudentForDetail.name}
                  </h3>
                  <span className="text-xs text-[#7a5c43]">
                    Nivel: {selectedStudentForDetail.level} · {selectedStudentForDetail.activePlan}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedStudentForDetail(null)}
                className="p-1 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Operational Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#faf8f5] border border-[#e8ded3]">
                <span className="text-[10px] uppercase font-bold text-[#7a5c43] block">Sesiones Disponibles</span>
                <strong className="text-xl font-black text-[#1e5631]">
                  {selectedStudentForDetail.sessionBalance || 0} clases
                </strong>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#faf8f5] border border-[#e8ded3]">
                <span className="text-[10px] uppercase font-bold text-[#7a5c43] block">Estado de Cuota</span>
                <strong className={`text-base font-black ${
                  (selectedStudentForDetail.financialBalanceDue || 0) > 0 ? 'text-amber-800' : 'text-[#1e5631]'
                }`}>
                  {(selectedStudentForDetail.financialBalanceDue || 0) > 0 ? 'Pendiente' : 'Al día'}
                </strong>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#faf8f5] border border-[#e8ded3]">
                <span className="text-[10px] uppercase font-bold text-[#7a5c43] block">Estado en Sistema</span>
                <strong className="text-base font-black text-[#2c1a0e]">
                  {selectedStudentForDetail.status || 'Activo'}
                </strong>
              </div>
            </div>

            {/* Lessons History & Upcoming */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase text-[#2c1a0e] tracking-wider">
                Próximas Clases & Clases Realizadas
              </h4>
              <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                {lessons
                  .filter(l => l.studentId === selectedStudentForDetail.id || l.participants?.some(p => p.studentId === selectedStudentForDetail.id))
                  .map(l => (
                    <div
                      key={l.id}
                      className="p-3 rounded-xl bg-[#fcfaf7] border border-[#ebdccb] flex items-center justify-between text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center space-x-2">
                          <strong className="text-[#2c1a0e]">{l.date} ({l.startTime} hrs)</strong>
                          <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${
                            l.status === 'Completada'
                              ? 'bg-[#e8f5e9] text-[#1e5631]'
                              : l.status === 'Programada'
                              ? 'bg-blue-50 text-blue-800'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {l.status}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#7a5c43]">
                          {l.discipline} · Caballo: <strong>{l.horseName}</strong> · Pista: {l.arena}
                        </span>
                      </div>

                      {l.teacherNotes && (
                        <span className="text-[11px] text-[#54331c] italic max-w-xs truncate hidden sm:inline">
                          "{l.teacherNotes}"
                        </span>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {/* Contact details */}
            <div className="p-3.5 rounded-2xl bg-[#faf8f5] border border-[#e8ded3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#7a5c43] block">Contacto del Tutor</span>
                <strong className="text-[#2c1a0e]">{selectedStudentForDetail.guardianName}</strong>
                <span className="text-[#7a5c43] ml-2">({selectedStudentForDetail.email})</span>
              </div>
              <a
                href={`tel:${selectedStudentForDetail.guardianPhone}`}
                className="px-4 py-2 rounded-xl bg-[#1e5631] text-white font-bold text-xs flex items-center space-x-1.5 self-start sm:self-auto"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{selectedStudentForDetail.guardianPhone}</span>
              </a>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedStudentForDetail(null)}
                className="px-4 py-2 rounded-xl bg-[#ede5d8] hover:bg-[#dfd4c3] text-[#4a2e19] font-black text-xs transition"
              >
                Cerrar Ficha
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
