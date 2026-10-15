import React, { useState, useEffect } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Lesson, Horse } from '../../types/equeli';
import {
  Calendar,
  Clock,
  User,
  AlertTriangle,
  CheckCircle2,
  X,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  History,
  RotateCcw
} from 'lucide-react';

interface RescheduleLessonModalProps {
  lesson: Lesson | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (msg: string) => void;
}

export const RescheduleLessonModal: React.FC<RescheduleLessonModalProps> = ({
  lesson,
  isOpen,
  onClose,
  onSuccess
}) => {
  const {
    activeTeacher,
    userRole,
    horses,
    students,
    rescheduleLesson,
    getTeacherWorkingHours,
    getAvailableSlotsForDate
  } = useEqueli();

  // Modal form states
  const [targetDate, setTargetDate] = useState<string>('');
  const [selectedStartTime, setSelectedStartTime] = useState<string>('');
  const [selectedHorseId, setSelectedHorseId] = useState<string>('');
  const [reason, setReason] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successData, setSuccessData] = useState<{
    message: string;
    whatsappUrl?: string;
    studentPhone?: string;
  } | null>(null);

  // Initialize defaults when modal opens with a lesson
  useEffect(() => {
    if (lesson && isOpen) {
      // Default to next day or same date
      const currentDateObj = new Date();
      const currentYear = currentDateObj.getFullYear();
      const currentMonth = String(currentDateObj.getMonth() + 1).padStart(2, '0');
      const currentDay = String(currentDateObj.getDate()).padStart(2, '0');
      const todayStr = `${currentYear}-${currentMonth}-${currentDay}`;

      // If lesson date is in future, default to lesson date, else today
      setTargetDate(lesson.date >= todayStr ? lesson.date : todayStr);
      setSelectedStartTime('');
      setSelectedHorseId(lesson.horseId);
      setReason('');
      setErrorMessage('');
      setSuccessData(null);
    }
  }, [lesson, isOpen]);

  if (!isOpen || !lesson) return null;

  const schoolHorses = horses.filter(h => h.ownerType === 'Propio Escuela' && h.status === 'Apto');
  const currentHorse = horses.find(h => h.id === selectedHorseId) || horses.find(h => h.id === lesson.horseId);
  const student = students.find(s => s.id === lesson.studentId);
  const workingHours = getTeacherWorkingHours(lesson.teacherId);

  // Quick reasons
  const quickReasons = [
    'Lluvia / Pista exterior anegada',
    'Aviso previo del alumno (>24h)',
    'Ajuste por examen escolar',
    'Descanso / Cuidado del caballo',
    'Reorganización de tanda en pista'
  ];

  // Helper for quick date chips
  const setQuickDate = (daysAhead: number) => {
    const base = new Date();
    base.setDate(base.getDate() + daysAhead);
    const y = base.getFullYear();
    const m = String(base.getMonth() + 1).padStart(2, '0');
    const d = String(base.getDate()).padStart(2, '0');
    setTargetDate(`${y}-${m}-${d}`);
    setSelectedStartTime('');
    setErrorMessage('');
  };

  // Compute available slots dynamically for the target date
  const slots = targetDate
    ? getAvailableSlotsForDate({
        teacherId: lesson.teacherId,
        date: targetDate,
        durationMinutes: lesson.durationMinutes,
        horseId: selectedHorseId || lesson.horseId,
        studentId: lesson.studentId,
        arena: lesson.arena,
        excludeLessonId: lesson.id
      })
    : [];

  const availableSlots = slots.filter(s => s.available);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetDate || !selectedStartTime) {
      setErrorMessage('Por favor selecciona una fecha y un horario disponible.');
      return;
    }
    if (!reason.trim()) {
      setErrorMessage('Por favor especifica el motivo del reagendamiento para mantener la trazabilidad.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const performer = userRole === 'admin' ? 'Administración' : (activeTeacher?.name || 'Profesor');

    const result = rescheduleLesson({
      lessonId: lesson.id,
      newDate: targetDate,
      newStartTime: selectedStartTime,
      reason: reason.trim(),
      newHorseId: selectedHorseId !== lesson.horseId ? selectedHorseId : undefined,
      rescheduledBy: performer
    });

    setIsSubmitting(false);

    if (result.success) {
      setSuccessData({
        message: result.message,
        whatsappUrl: result.whatsappUrl,
        studentPhone: result.studentPhone
      });
      if (onSuccess) onSuccess(result.message);
    } else {
      setErrorMessage(result.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#2c1a0e]/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#faf7f2] border border-[#e8ded3] rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-6">

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#e8ded3] pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#ede3d5] text-[#54331c] border border-[#d8c7b3] flex items-center justify-center">
              <RotateCcw className="w-5 h-5 text-[#54331c]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#2c1a0e] flex items-center space-x-2">
                <span>Reagendar Clase en Pista</span>
              </h3>
              <p className="text-xs text-[#7a5c43]">
                Cambio seguro de fecha y hora · Validación de conflictos y trazabilidad
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] hover:bg-[#ede5d8] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SUCCESS SCREEN */}
        {successData ? (
          <div className="bg-white p-6 rounded-3xl border border-[#c8e6c9] space-y-5 text-center shadow-sm">
            <div className="w-16 h-16 rounded-3xl bg-[#e8f5e9] text-[#1e5631] mx-auto flex items-center justify-center border-2 border-[#c8e6c9]">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <h4 className="text-lg font-black text-[#1e5631]">¡Clase Reagendada Exitosamente!</h4>
              <p className="text-xs text-[#5a3e2b] mt-1 max-w-md mx-auto">
                {successData.message}
              </p>
              <div className="inline-flex items-center space-x-2 mt-2 px-3 py-1 bg-[#f7f4ee] rounded-full border border-[#e8ded3] text-[11px] text-[#7a5c43]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1e5631]" />
                <span>No se descontaron sesiones adicionales · Historial registrado</span>
              </div>
            </div>

            {/* WhatsApp notification action */}
            {successData.whatsappUrl && (
              <div className="bg-[#e8f5e9]/50 border border-[#c8e6c9] p-4 rounded-2xl space-y-2 text-left">
                <div className="flex items-center space-x-2 text-xs font-black text-[#1e5631]">
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>Notificar al Alumno / Tutor por WhatsApp</span>
                </div>
                <p className="text-[11px] text-[#5a3e2b]">
                  Se preparó el mensaje formal con la nueva fecha, hora y motivo para <strong>{student?.guardianName || lesson.studentName}</strong> ({successData.studentPhone}).
                </p>
                <a
                  href={successData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs transition shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Abrir WhatsApp con Mensaje Listo</span>
                </a>
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs transition"
              >
                Cerrar y Volver al Calendario
              </button>
            </div>
          </div>
        ) : (
          /* FORM BODY */
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Current Lesson Snapshot */}
            <div className="bg-white p-4 rounded-2xl border border-[#e8ded3] space-y-2.5 text-xs">
              <span className="text-[10px] font-black text-[#8a6e57] uppercase tracking-wider block">
                Detalle Actual de la Sesión
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[#2c1a0e]">
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Alumno:</span>
                  <strong className="font-black text-sm">{lesson.studentName}</strong>
                  <span className="text-[10px] text-[#7a5c43] block">({lesson.studentLevel})</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Horario Original:</span>
                  <span className="font-mono font-bold text-[#54331c]">{lesson.date}</span>
                  <span className="font-mono font-black block">{lesson.startTime} ({lesson.durationMinutes} min)</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Caballo Asignado:</span>
                  <strong className="text-[#1e5631]">🐎 {lesson.horseName}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-[#7a5c43] block">Profesor & Pista:</span>
                  <span className="font-semibold block">{lesson.teacherName}</span>
                  <span className="text-[10px] text-[#7a5c43] block truncate">{lesson.arena}</span>
                </div>
              </div>
            </div>

            {/* Error Message if any */}
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* 1. Pick New Date */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-[#2c1a0e]">
                1. Selecciona la Nueva Fecha para la Clase *
              </label>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <input
                  type="date"
                  required
                  value={targetDate}
                  onChange={e => {
                    setTargetDate(e.target.value);
                    setSelectedStartTime('');
                    setErrorMessage('');
                  }}
                  className="bg-white border border-[#e6ddd2] rounded-xl px-3.5 py-2 text-xs font-bold text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                />
                {/* Quick Date Chips */}
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setQuickDate(0)}
                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#e8ded3] text-[#54331c] hover:bg-[#ede5d8] font-bold"
                  >
                    Hoy
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickDate(1)}
                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#e8ded3] text-[#54331c] hover:bg-[#ede5d8] font-bold"
                  >
                    Mañana
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickDate(2)}
                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#e8ded3] text-[#54331c] hover:bg-[#ede5d8] font-bold"
                  >
                    En 2 días
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickDate(7)}
                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#e8ded3] text-[#54331c] hover:bg-[#ede5d8] font-bold"
                  >
                    Próx. Semana (+7d)
                  </button>
                </div>
              </div>
            </div>

            {/* 2. Real-Time Slot Engine */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-black text-[#2c1a0e]">
                  2. Horarios Realmente Disponibles para el {targetDate || '...'} ({lesson.durationMinutes} min) *
                </label>
                <span className="text-[10px] text-[#7a5c43]">
                  Jornada del profesor: {workingHours.startHour} - {workingHours.endHour}
                </span>
              </div>

              {slots.length === 0 ? (
                <div className="p-4 bg-white rounded-2xl border border-[#e8ded3] text-center text-xs text-[#8a6e57]">
                  Ingresa una fecha para consultar la disponibilidad en pista del instructor.
                </div>
              ) : availableSlots.length === 0 ? (
                <div className="p-4 bg-[#fff3e0] rounded-2xl border border-[#ffe0b2] text-xs text-[#b78103] space-y-1">
                  <strong>⚠️ No hay horarios disponibles para el {targetDate}.</strong>
                  <p className="text-[11px] text-[#8a6e57]">
                    El profesor no atiende este día o su agenda y recesos están completos. Por favor selecciona otra fecha cercana (ej. mañana o pasado).
                  </p>
                </div>
              ) : (
                <div className="bg-white p-3.5 rounded-2xl border border-[#e8ded3] space-y-2">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {slots.map((slot, idx) => {
                      const isSelected = selectedStartTime === slot.startTime;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => {
                            setSelectedStartTime(slot.startTime);
                            setErrorMessage('');
                          }}
                          title={slot.reason || 'Horario libre y compatible'}
                          className={`p-2 rounded-xl text-left border transition text-xs flex flex-col justify-between ${
                            isSelected
                              ? 'bg-[#1e5631] text-white border-[#1e5631] shadow-xs'
                              : slot.available
                              ? 'bg-[#faf7f2] hover:bg-[#ede5d8] border-[#e8ded3] text-[#2c1a0e]'
                              : 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed opacity-60'
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono font-bold">
                            <span>{slot.startTime}</span>
                            <span className="text-[9px] opacity-75">{slot.endTime}</span>
                          </div>
                          <span className="text-[9px] mt-1 truncate">
                            {slot.available ? '✓ Libre' : slot.reason?.split('(')[0] || 'Ocupado'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {selectedStartTime && (
                    <div className="text-[11px] text-[#1e5631] font-bold flex items-center space-x-1.5 pt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Horario seleccionado: {selectedStartTime} a {slots.find(s => s.startTime === selectedStartTime)?.endTime}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 3. Horse Verification & Switch Option */}
            <div className="bg-white p-4 rounded-2xl border border-[#e8ded3] space-y-2 text-xs">
              <label className="block text-xs font-black text-[#2c1a0e]">
                3. Verificación del Caballo Asignado
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-[#7a5c43] block">
                    Caballo actual: <strong className="text-[#1e5631]">{currentHorse?.name}</strong>
                  </span>
                  <span className="text-[10px] text-[#8a6e57]">
                    Si el caballo asignado tiene descanso o fatiga en esa fecha, puedes sustituirlo por otro de escuela.
                  </span>
                </div>
                <select
                  value={selectedHorseId}
                  onChange={e => setSelectedHorseId(e.target.value)}
                  className="bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-1.5 text-xs font-bold text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                >
                  <option value={lesson.horseId}>{lesson.horseName} (Actual)</option>
                  {schoolHorses.filter(h => h.id !== lesson.horseId).map(h => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.discipline})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. Reason for Rescheduling */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-[#2c1a0e]">
                4. Motivo del Reagendamiento (Trazabilidad Obligatoria) *
              </label>
              <div className="flex flex-wrap gap-1.5 mb-1.5">
                {quickReasons.map((qr, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setReason(qr)}
                    className={`text-[10px] px-2.5 py-1 rounded-lg border transition ${
                      reason === qr
                        ? 'bg-[#54331c] text-white border-[#54331c]'
                        : 'bg-white border-[#e8ded3] text-[#7a5c43] hover:bg-[#ede5d8]'
                    }`}
                  >
                    {qr}
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                placeholder="Ej. Tormenta eléctrica en pista exterior, reprogramado a pedido del tutor..."
                value={reason}
                onChange={e => setReason(e.target.value)}
                className="w-full bg-white border border-[#e6ddd2] rounded-xl px-3.5 py-2.5 text-xs text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>

            {/* Previous History if lesson was rescheduled before */}
            {lesson.rescheduleHistory && lesson.rescheduleHistory.length > 0 && (
              <div className="bg-[#ede3d5]/40 border border-[#d8c7b3] p-3.5 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center space-x-1.5 text-[11px] font-black text-[#54331c]">
                  <History className="w-3.5 h-3.5" />
                  <span>Historial de Reagendamientos Previos ({lesson.rescheduleHistory.length}):</span>
                </div>
                <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                  {lesson.rescheduleHistory.map(entry => (
                    <div key={entry.id} className="p-2 bg-white rounded-xl border border-[#e8ded3] text-[10px] space-y-0.5">
                      <div className="flex justify-between font-bold text-[#2c1a0e]">
                        <span>{entry.previousDate} {entry.previousStartTime} → {entry.newDate} {entry.newStartTime}</span>
                        <span className="text-[#8a6e57]">{entry.rescheduledBy}</span>
                      </div>
                      <p className="text-[#7a5c43] italic">"{entry.reason}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Business rules reassurance banner */}
            <div className="bg-[#f2eee7] p-3 rounded-2xl border border-[#ded5c7] flex items-center space-x-2.5 text-[11px] text-[#54331c]">
              <ShieldCheck className="w-4 h-4 text-[#1e5631] shrink-0" />
              <span>
                <strong>Regla de negocio garantizada:</strong> Al reagendar, la clase se traslada en la agenda. No se descuentan sesiones de bono ni se generan cobros duplicados.
              </span>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#e8ded3]">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-bold text-[#7a5c43] hover:text-[#2c1a0e] transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !targetDate || !selectedStartTime || !reason.trim()}
                className="px-5 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isSubmitting ? 'Validando...' : 'Confirmar Reagendamiento'}</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
