import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { RiderLevel } from '../../types/equeli';
import {
  X,
  UserPlus,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  UserX,
  ArrowRight
} from 'lucide-react';

interface NewStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewStudentModal: React.FC<NewStudentModalProps> = ({ isOpen, onClose }) => {
  const {
    addStudent,
    teachers,
    activeStudentsCount,
    activeStudentsLimit,
    isAtCapacity,
    currentPlanInfo,
    switchSubscriptionPlan,
    clubSettings
  } = useEqueli();

  const [name, setName] = useState('');
  const [age, setAge] = useState(14);
  const [level, setLevel] = useState<RiderLevel>('Iniciación');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [email, setEmail] = useState('');
  const [activePlan, setActivePlan] = useState<'Plan Semanal (4 clases)' | 'Plan Intensivo (8 clases)' | 'Plan Competición (12 clases)'>('Plan Semanal (4 clases)');
  const [monthlyFee, setMonthlyFee] = useState(180);
  const [administrativeNotes, setAdministrativeNotes] = useState('');
  const [assignedTeacherId, setAssignedTeacherId] = useState(teachers[0]?.id || 'teach-1');
  const [status, setStatus] = useState<'Activo' | 'Inactivo'>(isAtCapacity ? 'Inactivo' : 'Activo');
  const [explanationMode, setExplanationMode] = useState<boolean>(false);

  if (!isOpen) return null;

  const handlePlanChange = (plan: 'Plan Semanal (4 clases)' | 'Plan Intensivo (8 clases)' | 'Plan Competición (12 clases)') => {
    setActivePlan(plan);
    if (plan === 'Plan Semanal (4 clases)') setMonthlyFee(180);
    else if (plan === 'Plan Intensivo (8 clases)') setMonthlyFee(320);
    else setMonthlyFee(450);
  };

  const handleConsultWhatsApp = () => {
    const text = encodeURIComponent(
      `Hola, me comunico desde la plataforma Equeli (${clubSettings.clubName}). Deseamos ampliar la capacidad de alumnos de nuestro centro ecuestre ya que alcanzamos el límite del plan actual (${activeStudentsCount}/${activeStudentsLimit} activos).`
    );
    window.open(`https://wa.me/56968449779?text=${text}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Check if adding as active while at capacity
    if (status === 'Activo' && isAtCapacity) {
      setExplanationMode(true);
      return;
    }

    const totalClasses = activePlan.includes('4') ? 4 : activePlan.includes('8') ? 8 : 12;

    addStudent({
      name,
      age: Number(age),
      level,
      guardianName: guardianName || name,
      guardianPhone: guardianPhone || '+56 9 6000 0000',
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@email.com`,
      enrollmentDate: new Date().toISOString().split('T')[0],
      activePlan,
      monthlyFee: Number(monthlyFee),
      paymentStatus: 'Al día',
      classesCompletedThisMonth: 0,
      totalClassesEnrolled: totalClasses,
      status,
      administrativeNotes: administrativeNotes || undefined,
      sessionBalance: status === 'Activo' ? totalClasses : 0,
      financialBalanceDue: 0,
      assignedTeacherId,
      photoUrl: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&w=300&q=80`
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-5 shadow-2xl my-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <div>
            <h3 className="text-lg font-black text-[#2c1a0e] flex items-center space-x-2">
              <UserPlus className="w-5 h-5 text-[#1e5631]" />
              <span>Matricular Alumno en la Escuela</span>
            </h3>
            <span className="text-[11px] text-[#7a5c43]">
              Plan {currentPlanInfo.name} · {activeStudentsCount} de {activeStudentsLimit} alumnos activos
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Capacity status note */}
        {isAtCapacity && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-2">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-black">
                  Has completado la capacidad de {activeStudentsLimit} alumnos activos
                </strong>
                <p className="text-[11px] text-amber-800 mt-0.5 leading-relaxed">
                  Puedes registrar a este alumno como <strong>Inactivo / Lista de Espera</strong> para no perder sus datos (no consume cupo), o ampliar tu plan a <strong>Equeli Plus</strong> (100 alumnos).
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Explanation screen if admin tried to force an active student beyond limit */}
        {explanationMode ? (
          <div className="space-y-4 py-2">
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-950 text-xs space-y-2">
              <strong className="text-sm font-black text-red-900 block">
                No es posible matricularlo como "Activo" sin cupos disponibles
              </strong>
              <p className="text-[11px] text-red-800 leading-relaxed">
                Tu plan actual (<strong>{currentPlanInfo.name}</strong>) tiene ocupados todos sus <strong>{activeStudentsLimit} cupos de alumnos activos</strong>. En Equeli nunca bloqueamos tus datos ni eliminamos registros. Dispones de las siguientes opciones:
              </p>
            </div>

            <div className="space-y-3">
              {/* Alternative 1: Save as inactive */}
              <div className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] flex items-start justify-between gap-3 text-xs">
                <div>
                  <strong className="text-[#2c1a0e] block font-bold">Opción A: Guardar como Inactivo / Lista de Espera</strong>
                  <p className="text-[11px] text-[#7a5c43] mt-0.5">
                    Guarda la ficha completa de {name || 'este alumno'} sin ocupar cupo activo. Podrás activarlo en cualquier momento.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('Inactivo');
                    setExplanationMode(false);
                    // trigger submit as inactive
                    const totalClasses = activePlan.includes('4') ? 4 : activePlan.includes('8') ? 8 : 12;
                    addStudent({
                      name,
                      age: Number(age),
                      level,
                      guardianName: guardianName || name,
                      guardianPhone: guardianPhone || '+56 9 6000 0000',
                      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@email.com`,
                      enrollmentDate: new Date().toISOString().split('T')[0],
                      activePlan,
                      monthlyFee: Number(monthlyFee),
                      paymentStatus: 'Al día',
                      classesCompletedThisMonth: 0,
                      totalClassesEnrolled: 0,
                      status: 'Inactivo',
                      administrativeNotes: `[Lista de espera / Inscripción inicial sin cupo] ${administrativeNotes || ''}`,
                      sessionBalance: 0,
                      financialBalanceDue: 0,
                      assignedTeacherId,
                      photoUrl: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&w=300&q=80`
                    });
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#54331c] hover:bg-[#422613] text-white font-black text-xs shrink-0"
                >
                  Guardar Inactivo
                </button>
              </div>

              {/* Alternative 2: Upgrade to Equeli Plus in Demo */}
              <div className="p-4 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] flex items-start justify-between gap-3 text-xs">
                <div>
                  <strong className="text-[#1e5631] block font-bold">Opción B: Ampliar a Equeli Plus (100 alumnos)</strong>
                  <p className="text-[11px] text-[#5a3e2b] mt-0.5">
                    Aumenta tu capacidad a 100 alumnos activos por $30.000 CLP/mes conservando el 100% de tus herramientas.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    switchSubscriptionPlan('plus');
                    setExplanationMode(false);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs shrink-0 shadow-xs"
                >
                  Activar Plus (Demo)
                </button>
              </div>

              {/* Alternative 3: WhatsApp Support */}
              <div className="p-4 rounded-2xl bg-white border border-[#d8c7b3] flex items-start justify-between gap-3 text-xs">
                <div>
                  <strong className="text-[#2c1a0e] block font-bold">Opción C: Coordinar ampliación por WhatsApp</strong>
                  <p className="text-[11px] text-[#7a5c43] mt-0.5">
                    Habla directamente con nuestro equipo (+56 9 6844 9779) para ajustar tu capacidad comercial.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleConsultWhatsApp}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#1e5631] text-[#1e5631] hover:bg-[#e8f5e9] font-black text-xs shrink-0 flex items-center space-x-1"
                >
                  <MessageSquare className="w-3 h-3" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-[#f0e8dc] flex justify-end">
              <button
                type="button"
                onClick={() => setExplanationMode(false)}
                className="px-4 py-2 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] text-xs font-bold"
              >
                Volver al formulario
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Nombre Completo del Alumno *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Martina Silva"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Edad</label>
                <input
                  type="number"
                  min={4}
                  max={85}
                  value={age}
                  onChange={e => setAge(Number(e.target.value))}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Nivel Hípico</label>
                <select
                  value={level}
                  onChange={e => setLevel(e.target.value as RiderLevel)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                >
                  <option value="Iniciación">Iniciación (Paso / Trote)</option>
                  <option value="Intermedio">Intermedio (Galope / Vallas bajas)</option>
                  <option value="Avanzado">Avanzado (Recorridos 1.00m)</option>
                  <option value="Competición">Competición Federada</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Profesor Responsable</label>
                <select
                  value={assignedTeacherId}
                  onChange={e => setAssignedTeacherId(e.target.value)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                >
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Tutor / Contacto de Emergencia</label>
                <input
                  type="text"
                  placeholder="Nombre del padre/madre o propio"
                  value={guardianName}
                  onChange={e => setGuardianName(e.target.value)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Teléfono Móvil</label>
                <input
                  type="text"
                  placeholder="+56 9 1234 5678"
                  value={guardianPhone}
                  onChange={e => setGuardianPhone(e.target.value)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Plan de Cuota</label>
                <select
                  value={activePlan}
                  onChange={e => handlePlanChange(e.target.value as any)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                >
                  <option value="Plan Semanal (4 clases)">Plan Semanal (4 clases/mes)</option>
                  <option value="Plan Intensivo (8 clases)">Plan Intensivo (8 clases/mes)</option>
                  <option value="Plan Competición (12 clases)">Plan Competición (12 clases/mes)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Estado de Matrícula</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as 'Activo' | 'Inactivo')}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                >
                  <option value="Activo">Activo (computa para límite del plan)</option>
                  <option value="Inactivo">Inactivo / Lista de espera (no computa)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Observaciones Administrativas (Opcional)</label>
              <input
                type="text"
                placeholder="Ej. Alergias, autorizaciones especiales, preferencia de facturación..."
                value={administrativeNotes}
                onChange={e => setAdministrativeNotes(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#f0e8dc]">
              <div className="text-[11px] text-[#7a5c43]">
                {status === 'Inactivo' ? (
                  <span className="text-[#54331c]">Alumnos inactivos conservan historial sin consumir cupos.</span>
                ) : (
                  <span>Ocupará 1 de los {Math.max(0, activeStudentsLimit - activeStudentsCount)} cupos disponibles.</span>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] text-xs font-bold transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Guardar Matrícula</span>
                </button>
              </div>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
