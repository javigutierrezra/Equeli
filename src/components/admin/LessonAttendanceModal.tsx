import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Lesson, AttendanceStatus } from '../../types/equeli';
import { X, CheckCircle2, AlertTriangle, ShieldCheck, UserCheck, Clock } from 'lucide-react';

interface LessonAttendanceModalProps {
  lesson: Lesson | null;
  isOpen: boolean;
  onClose: () => void;
}

export const LessonAttendanceModal: React.FC<LessonAttendanceModalProps> = ({
  lesson,
  isOpen,
  onClose
}) => {
  const { recordParticipantAttendance, clubSettings, students, sessionPackages } = useEqueli();

  // Local state for participant being recorded
  const [activeStudentId, setActiveStudentId] = useState<string>('');
  const [attendance, setAttendance] = useState<AttendanceStatus>('Asistió');
  const [notes, setNotes] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');

  if (!isOpen || !lesson) return null;

  const participants = lesson.participants && lesson.participants.length > 0
    ? lesson.participants
    : [
        {
          studentId: lesson.studentId,
          studentName: lesson.studentName,
          studentLevel: lesson.studentLevel,
          horseId: lesson.horseId,
          horseName: lesson.horseName,
          attendance: (lesson.attendance === 'Asistió' ? 'Asistió' : lesson.attendance === 'Ausente' ? 'AusenteInjustificado' : 'Pendiente') as AttendanceStatus,
          sessionDeducted: lesson.status === 'Completada',
          notes: lesson.teacherNotes || ''
        }
      ];

  const currentParticipant = participants.find(p => p.studentId === (activeStudentId || participants[0]?.studentId)) || participants[0];

  const handleSelectParticipant = (p: typeof participants[0]) => {
    setActiveStudentId(p.studentId);
    setAttendance(p.attendance === 'Pendiente' ? 'Asistió' : p.attendance);
    setNotes(p.notes || '');
    setStatusMessage('');
  };

  const handleSaveAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentParticipant) return;

    const res = recordParticipantAttendance(
      lesson.id,
      currentParticipant.studentId,
      attendance,
      notes
    );

    setStatusMessage(res.message);
  };

  const rules = clubSettings.rules;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#f0e8dc] pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
                lesson.isGroup
                  ? 'bg-purple-50 text-purple-800 border-purple-200'
                  : 'bg-[#e8f5e9] text-[#1e5631] border-[#c8e6c9]'
              }`}>
                {lesson.isGroup ? 'Tanda Grupal' : 'Clase Individual'}
              </span>
              <span className="text-xs text-[#7a5c43] font-medium">
                {lesson.date} · {lesson.startTime} ({lesson.durationMinutes} min)
              </span>
            </div>
            <h3 className="text-xl font-black text-[#2c1a0e] mt-1">
              Registro Administrativo de Asistencia
            </h3>
            <p className="text-xs text-[#7a5c43]">
              Pista: <strong>{lesson.arena}</strong> · Instructor: <strong>{lesson.teacherName}</strong>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] hover:bg-[#ede5d8] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Business Rule Banner */}
        <div className="p-3 rounded-2xl bg-[#fbf9f4] border border-[#ebdccb] text-xs flex items-start space-x-2 text-[#5a3e2b]">
          <ShieldCheck className="w-4 h-4 text-[#1e5631] shrink-0 mt-0.5" />
          <div className="text-[11px] leading-relaxed">
            <strong>Reglas del Centro Activas:</strong> El registro descuenta la sesión del bono una sola vez (idempotencia estricta). {rules?.chargeNoShow ? 'Inasistencias injustificadas descuentan la sesión.' : 'Inasistencias no descuentan sesión.'} Las ausencias justificadas preservan el saldo del alumno sin alterar el inventario de clases.
          </div>
        </div>

        {statusMessage && (
          <div className="p-3.5 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Participants Selector (for group or single) */}
        <div>
          <label className="block text-xs font-bold text-[#2c1a0e] mb-2">
            Jinetes en esta sesión ({participants.length}):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {participants.map(p => {
              const isSelected = p.studentId === currentParticipant?.studentId;
              const activePkg = sessionPackages.find(pkg => pkg.studentId === p.studentId && pkg.remainingSessions > 0);

              return (
                <button
                  key={p.studentId}
                  type="button"
                  onClick={() => handleSelectParticipant(p)}
                  className={`p-3 rounded-2xl border text-left transition flex items-center justify-between ${
                    isSelected
                      ? 'border-[#1e5631] bg-[#e8f5e9]/60 shadow-xs'
                      : 'border-[#e8ded3] bg-[#faf7f2] hover:border-[#1e5631]/40'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center space-x-1.5">
                      <strong className="text-xs font-black text-[#2c1a0e] truncate block">
                        {p.studentName}
                      </strong>
                    </div>
                    <span className="text-[10px] text-[#7a5c43] block truncate">
                      🐎 {p.horseName} · Nivel {p.studentLevel}
                    </span>
                    <span className="text-[10px] text-[#1e5631] font-bold block mt-0.5">
                      {p.sessionDeducted
                        ? '✓ Sesión ya descontada'
                        : activePkg
                        ? `Bono: ${activePkg.remainingSessions} sesiones disp.`
                        : 'Sin bono activo'}
                    </span>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    p.attendance === 'Asistió'
                      ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                      : p.attendance === 'AusenteJustificado'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : p.attendance === 'AusenteInjustificado'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-[#fdf0d5] text-[#8a5300] border border-[#fae2b1]'
                  }`}>
                    {p.attendance}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Attendance Form for Selected Participant */}
        {currentParticipant && (
          <form onSubmit={handleSaveAttendance} className="p-4 sm:p-5 rounded-2xl bg-[#fcfaf7] border border-[#ebdccb] space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-2">
              <span className="font-black text-[#2c1a0e] text-sm">
                Registrando asistencia de: <span className="text-[#1e5631]">{currentParticipant.studentName}</span>
              </span>
              <span className="text-[11px] text-[#7a5c43]">
                Caballo: <strong>{currentParticipant.horseName}</strong>
              </span>
            </div>

            {/* Attendance Buttons */}
            <div>
              <label className="block text-[#2c1a0e] font-bold mb-1.5">
                Estado de Presencia en Pista:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setAttendance('Asistió')}
                  className={`py-2 px-3 rounded-xl font-bold transition text-xs flex items-center justify-center space-x-1.5 ${
                    attendance === 'Asistió'
                      ? 'bg-[#1e5631] text-white shadow-xs'
                      : 'bg-white border border-[#e8ded3] text-[#5a3e2b] hover:bg-[#ede5d8]'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Asistió a Clase</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAttendance('AusenteJustificado')}
                  className={`py-2 px-3 rounded-xl font-bold transition text-xs flex items-center justify-center space-x-1.5 ${
                    attendance === 'AusenteJustificado'
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'bg-white border border-[#e8ded3] text-[#5a3e2b] hover:bg-[#ede5d8]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Ausente Justificado</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAttendance('AusenteInjustificado')}
                  className={`py-2 px-3 rounded-xl font-bold transition text-xs flex items-center justify-center space-x-1.5 ${
                    attendance === 'AusenteInjustificado'
                      ? 'bg-red-700 text-white shadow-xs'
                      : 'bg-white border border-[#e8ded3] text-[#5a3e2b] hover:bg-[#ede5d8]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Inasistencia Injustificada</span>
                </button>
              </div>

              <p className="text-[10px] text-[#7a5c43] mt-1.5">
                {attendance === 'Asistió' && '→ Descontará 1 sesión del paquete del alumno (si aún no se ha descontado).'}
                {attendance === 'AusenteJustificado' && '→ NO descontará sesión (mantiene el saldo de clases intacto).'}
                {attendance === 'AusenteInjustificado' && (rules?.chargeNoShow ? '→ Descontará 1 sesión según la política de penalización por aviso tardío.' : '→ NO descontará sesión.')}
              </p>
            </div>

            {/* Administrative Notes (Optional) */}
            <div>
              <label className="block text-[#2c1a0e] font-bold mb-1">
                Observación Administrativa (Opcional):
              </label>
              <textarea
                rows={2}
                placeholder="ej: Aviso previo por viaje familiar / Reemplazo de turno acordado..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-white border border-[#e6ddd2] rounded-xl p-2.5 text-[#2c1a0e] text-xs focus:outline-none focus:border-[#1e5631]"
              />
            </div>

            {/* Save Button */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-[#7a5c43]">
                {currentParticipant.sessionDeducted && (
                  <span className="text-[#1e5631] font-bold">🔒 Idempotencia activa: Sesión ya descontada.</span>
                )}
              </span>

              <button
                type="submit"
                className="px-5 py-2.5 bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs rounded-xl transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Guardar Asistencia de {currentParticipant.studentName.split(' ')[0]}</span>
              </button>
            </div>
          </form>
        )}

        <div className="flex justify-end pt-2 border-t border-[#f0e8dc]">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs transition"
          >
            Finalizar & Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
