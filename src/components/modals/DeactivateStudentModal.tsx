import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Student } from '../../types/equeli';
import {
  AlertTriangle,
  X,
  Calendar,
  Layers,
  CreditCard,
  ShieldCheck,
  UserX,
  CheckCircle2
} from 'lucide-react';

interface DeactivateStudentModalProps {
  isOpen: boolean;
  student: Student | null;
  onClose: () => void;
  onSuccess?: (msg: string) => void;
}

export const DeactivateStudentModal: React.FC<DeactivateStudentModalProps> = ({
  isOpen,
  student,
  onClose,
  onSuccess
}) => {
  const {
    getStudentCommitments,
    deactivateStudentWithAudit,
    userRole,
    activeTeacher,
    clubSettings
  } = useEqueli();

  const [reason, setReason] = useState('Receso temporal / Fin de temporada');

  if (!isOpen || !student) return null;

  const symbol = clubSettings.rules?.currencySymbol || '$';
  const commitments = getStudentCommitments(student.id);
  const operatorName = userRole === 'admin' ? 'Administrador' : (activeTeacher?.name || 'Profesor');

  const handleConfirm = () => {
    const res = deactivateStudentWithAudit(student.id, operatorName, reason);
    if (res.success && onSuccess) {
      onSuccess(res.message);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <UserX className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#2c1a0e]">
                Desactivar Alumno ({student.name})
              </h3>
              <span className="text-[11px] text-[#7a5c43]">
                Operación registrada por: <strong>{operatorName}</strong>
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Commitment Warnings */}
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#e8ded3] text-xs text-[#54331c] space-y-1">
            <span className="font-black text-[#2c1a0e] flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-[#164228]" />
              <span>Garantía de Integridad de Datos Equeli:</span>
            </span>
            <p className="text-[11px] text-[#7a5c43] leading-relaxed">
              Al desactivar a <strong>{student.name}</strong>, el alumno dejará de ocupar un cupo en tu plan comercial, pero <strong>ninguna clase, pago, abono ni asistencia pasada será eliminada</strong>. Todo su historial quedará archivado y disponible para cuando reanude sus clases.
            </p>
          </div>

          {commitments.hasPendingCommitments ? (
            <div className="space-y-2.5 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <strong className="text-amber-900 font-black">
                  Compromisos pendientes que requieren atención:
                </strong>
              </div>

              {commitments.futureLessons.length > 0 && (
                <div className="pl-6 space-y-1 text-amber-900">
                  <div className="flex items-center space-x-1 font-bold">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>{commitments.futureLessons.length} clase(s) futura(s) programada(s):</span>
                  </div>
                  <ul className="text-[11px] space-y-0.5 text-amber-800 list-disc list-inside">
                    {commitments.futureLessons.map(l => (
                      <li key={l.id}>
                        {l.date} a las {l.startTime} hrs · Pista: {l.arena} ({l.horseName})
                      </li>
                    ))}
                  </ul>
                  <span className="text-[10px] text-amber-700 italic block mt-0.5">
                    *Las clases programadas no se cancelan automáticamente al desactivar.
                  </span>
                </div>
              )}

              {commitments.remainingSessions > 0 && (
                <div className="pl-6 space-y-0.5 text-amber-900 pt-1 border-t border-amber-200">
                  <div className="flex items-center space-x-1 font-bold">
                    <Layers className="w-3.5 h-3.5 text-amber-700" />
                    <span>{commitments.remainingSessions} sesión(es) disponible(s) en sus bonos:</span>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    Se mantendrán guardadas en su saldo para cuando sea reactivado.
                  </p>
                </div>
              )}

              {commitments.debt > 0 && (
                <div className="pl-6 space-y-0.5 text-amber-900 pt-1 border-t border-amber-200">
                  <div className="flex items-center space-x-1 font-bold">
                    <CreditCard className="w-3.5 h-3.5 text-red-700" />
                    <span>Saldo pendiente de pago: {symbol}{commitments.debt.toLocaleString('es-CL')}</span>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    La deuda continuará registrada en el balance y disponible para cobro.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-xs text-[#1e5631] flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#1e5631]" />
              <span>El alumno no tiene clases futuras agendadas ni saldos pendientes de pago.</span>
            </div>
          )}

          {/* Reason Input */}
          <div className="space-y-1 pt-1">
            <label className="block text-xs font-bold text-[#2c1a0e]">
              Motivo del Receso o Desactivación (Registro de Auditoría):
            </label>
            <input
              type="text"
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Ej. Viaje escolar, temporada de invierno finalizada, receso médico..."
              className="w-full bg-[#faf8f5] border border-[#e6ddd2] rounded-xl px-3.5 py-2 text-xs text-[#2c1a0e] focus:outline-none focus:border-[#164228]"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end space-x-2.5 pt-3 border-t border-[#f0e8dc]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] text-xs font-bold transition"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className="px-5 py-2.5 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs transition shadow-md flex items-center space-x-1.5"
          >
            <UserX className="w-4 h-4" />
            <span>Confirmar y Desactivar Alumno</span>
          </button>
        </div>

      </div>
    </div>
  );
};
