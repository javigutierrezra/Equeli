import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Discipline, LessonParticipant, RiderLevel, AttendanceStatus } from '../../types/equeli';
import { X, Calendar, AlertTriangle, CheckCircle2, Users, User, Plus, Trash2 } from 'lucide-react';

interface NewLessonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewLessonModal: React.FC<NewLessonModalProps> = ({ isOpen, onClose }) => {
  const { students, teachers, horses, clubSettings, bookLesson } = useEqueli();

  const [isGroup, setIsGroup] = useState<boolean>(false);
  const [maxCapacity, setMaxCapacity] = useState<number>(3);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('11:00');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [teacherId, setTeacherId] = useState(teachers[0]?.id || '');
  const [arena, setArena] = useState<any>((clubSettings.arenasAvailable && clubSettings.arenasAvailable[0]) || 'Pista de Salto Principal');
  const [discipline, setDiscipline] = useState<Discipline>('Salto');
  const [estimatedJumps, setEstimatedJumps] = useState(10);
  const [errorMessage, setErrorMessage] = useState('');

  // Single lesson state
  const [singleStudentId, setSingleStudentId] = useState(students[0]?.id || '');
  const [singleHorseId, setSingleHorseId] = useState(horses.filter(h => h.ownerType === 'Propio Escuela')[0]?.id || horses[0]?.id || '');

  // Group participants list: [{ studentId, horseId }]
  const [groupParticipants, setGroupParticipants] = useState<Array<{ studentId: string; horseId: string }>>([
    {
      studentId: students[0]?.id || '',
      horseId: horses.filter(h => h.ownerType === 'Propio Escuela')[0]?.id || horses[0]?.id || ''
    },
    {
      studentId: students[1]?.id || '',
      horseId: horses.filter(h => h.ownerType === 'Propio Escuela')[1]?.id || horses[1]?.id || ''
    }
  ]);

  if (!isOpen) return null;

  const selectedTeacher = teachers.find(t => t.id === teacherId);

  const handleAddParticipant = () => {
    if (groupParticipants.length >= maxCapacity) return;
    const unusedStudent = students.find(s => !groupParticipants.some(p => p.studentId === s.id)) || students[0];
    const unusedHorse = horses.find(h => !groupParticipants.some(p => p.horseId === h.id)) || horses[0];
    setGroupParticipants(prev => [...prev, { studentId: unusedStudent.id, horseId: unusedHorse.id }]);
  };

  const handleRemoveParticipant = (index: number) => {
    if (groupParticipants.length <= 1) return;
    setGroupParticipants(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdateGroupParticipant = (index: number, field: 'studentId' | 'horseId', val: string) => {
    setGroupParticipants(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: val };
      return copy;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeacher) {
      setErrorMessage('Seleccione un profesor válido.');
      return;
    }

    if (!isGroup) {
      const s = students.find(st => st.id === singleStudentId);
      const h = horses.find(hr => hr.id === singleHorseId);
      if (!s || !h) {
        setErrorMessage('Seleccione alumno y caballo válidos.');
        return;
      }

      const res = bookLesson({
        date,
        startTime,
        durationMinutes: Number(durationMinutes),
        teacherId,
        teacherName: selectedTeacher.name,
        studentId: s.id,
        studentName: s.name,
        studentLevel: s.level,
        horseId: h.id,
        horseName: h.name,
        arena,
        discipline,
        status: 'Programada',
        attendance: 'Pendiente',
        estimatedJumps: discipline === 'Salto' ? Number(estimatedJumps) : 0,
        isGroup: false,
        participants: [
          {
            studentId: s.id,
            studentName: s.name,
            studentLevel: s.level,
            horseId: h.id,
            horseName: h.name,
            attendance: 'Pendiente' as AttendanceStatus,
            sessionDeducted: false,
            notes: '',
            rating: 5,
            jumpsCount: discipline === 'Salto' ? Number(estimatedJumps) : 0
          }
        ]
      });

      if (res.success) {
        setErrorMessage('');
        onClose();
      } else {
        setErrorMessage(res.message);
      }
    } else {
      // Group lesson
      if (groupParticipants.length === 0) {
        setErrorMessage('Debe incluir al menos un jinete en la tanda grupal.');
        return;
      }

      const participantsList: LessonParticipant[] = [];
      for (const p of groupParticipants) {
        const s = students.find(st => st.id === p.studentId);
        const h = horses.find(hr => hr.id === p.horseId);
        if (!s || !h) {
          setErrorMessage('Verifique que todos los participantes tengan alumno y caballo asignado.');
          return;
        }
        participantsList.push({
          studentId: s.id,
          studentName: s.name,
          studentLevel: s.level,
          horseId: h.id,
          horseName: h.name,
          attendance: 'Pendiente' as AttendanceStatus,
          sessionDeducted: false,
          notes: '',
          rating: 5,
          jumpsCount: discipline === 'Salto' ? Number(estimatedJumps) : 0
        });
      }

      const res = bookLesson({
        date,
        startTime,
        durationMinutes: Number(durationMinutes),
        teacherId,
        teacherName: selectedTeacher.name,
        studentId: participantsList[0]?.studentId || '',
        studentName: `Tanda Grupal (${participantsList.length} jinetes)`,
        studentLevel: participantsList[0]?.studentLevel || 'Intermedio',
        horseId: participantsList[0]?.horseId || '',
        horseName: 'Varios caballos',
        arena,
        discipline,
        status: 'Programada',
        attendance: 'Pendiente',
        estimatedJumps: discipline === 'Salto' ? Number(estimatedJumps) : 0,
        isGroup: true,
        maxCapacity: Number(maxCapacity),
        participants: participantsList
      });

      if (res.success) {
        setErrorMessage('');
        onClose();
      } else {
        setErrorMessage(res.message);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-5 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <div>
            <h3 className="text-lg font-black text-[#2c1a0e] flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-[#1e5631]" />
              <span>Programar Turno en Pista</span>
            </h3>
            <p className="text-xs text-[#7a5c43] mt-0.5">
              Control de compatibilidad horaria, choque de pistas y límite de fatiga de caballos.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modalidad Selector */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <button
            type="button"
            onClick={() => setIsGroup(false)}
            className={`py-3 px-4 rounded-2xl border font-bold transition flex items-center justify-center space-x-2 ${
              !isGroup
                ? 'bg-[#1e5631] text-white border-[#1e5631] shadow-xs'
                : 'bg-[#faf7f2] border-[#e8ded3] text-[#5a3e2b] hover:bg-[#ede5d8]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Clase Individual (1 Alumno)</span>
          </button>

          <button
            type="button"
            onClick={() => setIsGroup(true)}
            className={`py-3 px-4 rounded-2xl border font-bold transition flex items-center justify-center space-x-2 ${
              isGroup
                ? 'bg-purple-800 text-white border-purple-800 shadow-xs'
                : 'bg-[#faf7f2] border-[#e8ded3] text-[#5a3e2b] hover:bg-[#ede5d8]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Tanda Grupal (Múltiples Alumnos)</span>
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Date, Time, Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[#2c1a0e] font-bold mb-1">Fecha</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                required
              />
            </div>

            <div>
              <label className="block text-[#2c1a0e] font-bold mb-1">Hora Inicio</label>
              <input
                type="time"
                value={startTime}
                onChange={e => setStartTime(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                required
              />
            </div>

            <div>
              <label className="block text-[#2c1a0e] font-bold mb-1">Duración (min)</label>
              <select
                value={durationMinutes}
                onChange={e => setDurationMinutes(Number(e.target.value))}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                <option value={30}>30 minutos</option>
                <option value={45}>45 minutos (Estándar)</option>
                <option value={60}>60 minutos</option>
              </select>
            </div>
          </div>

          {/* Teacher, Arena, Discipline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[#2c1a0e] font-bold mb-1">Profesor / Instructor</label>
              <select
                value={teacherId}
                onChange={e => setTeacherId(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                {teachers.map(t => (
                  <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[#2c1a0e] font-bold mb-1">Pista Asignada</label>
              <select
                value={arena}
                onChange={e => setArena(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                {(clubSettings.arenasAvailable || []).map(a => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[#2c1a0e] font-bold mb-1">Disciplina</label>
              <select
                value={discipline}
                onChange={e => setDiscipline(e.target.value as Discipline)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                <option value="Salto">Salto de Obstáculos</option>
                <option value="Doma Clásica">Doma Clásica</option>
                <option value="Iniciación">Iniciación Ecuestre</option>
                <option value="Polo">Práctica de Polo</option>
                <option value="Volteo">Volteo</option>
                <option value="Paseo">Paseo de Campo</option>
              </select>
            </div>
          </div>

          {/* Single Student Selection */}
          {!isGroup ? (
            <div className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-3">
              <span className="font-black text-[#2c1a0e] block uppercase text-[10px]">Asignación de Jinete y Caballo:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#2c1a0e] font-bold mb-1">Alumno</label>
                  <select
                    value={singleStudentId}
                    onChange={e => setSingleStudentId(e.target.value)}
                    className="w-full bg-white border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
                  >
                    {students.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.level} · {s.sessionBalance || 0} sesiones disp.)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#2c1a0e] font-bold mb-1">Caballo</label>
                  <select
                    value={singleHorseId}
                    onChange={e => setSingleHorseId(e.target.value)}
                    className="w-full bg-white border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
                  >
                    {horses.map(h => (
                      <option key={h.id} value={h.id}>
                        {h.name} ({h.currentDailyMinutes}/{h.maxDailyMinutes} min hoy)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ) : (
            /* Group Participants Table */
            <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-black text-purple-950 block uppercase text-[10px]">
                    Jinetes en la Tanda Grupal (Cupo máx: {maxCapacity})
                  </span>
                  <span className="text-[11px] text-[#7a5c43]">
                    Cada jinete cuenta con su propio caballo asignado y pase de lista individual.
                  </span>
                </div>

                {groupParticipants.length < maxCapacity && (
                  <button
                    type="button"
                    onClick={handleAddParticipant}
                    className="px-3 py-1.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-black text-xs flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Añadir Jinete</span>
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {groupParticipants.map((p, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded-lg self-start sm:self-auto">
                      #{idx + 1}
                    </span>

                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <select
                        value={p.studentId}
                        onChange={e => handleUpdateGroupParticipant(idx, 'studentId', e.target.value)}
                        className="bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-2.5 py-1.5 text-xs text-[#2c1a0e]"
                      >
                        {students.map(s => (
                          <option key={s.id} value={s.id}>{s.name} ({s.level})</option>
                        ))}
                      </select>

                      <select
                        value={p.horseId}
                        onChange={e => handleUpdateGroupParticipant(idx, 'horseId', e.target.value)}
                        className="bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-2.5 py-1.5 text-xs text-[#2c1a0e]"
                      >
                        {horses.map(h => (
                          <option key={h.id} value={h.id}>
                            {h.name} ({h.currentDailyMinutes}/{h.maxDailyMinutes}m)
                          </option>
                        ))}
                      </select>
                    </div>

                    {groupParticipants.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveParticipant(idx)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg self-end sm:self-auto"
                        title="Eliminar de la tanda"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Estimated jumps for jumping */}
          {discipline === 'Salto' && (
            <div className="w-48">
              <label className="block text-[#2c1a0e] font-bold mb-1">Saltos Estimados por Caballo</label>
              <input
                type="number"
                min={0}
                max={30}
                value={estimatedJumps}
                onChange={e => setEstimatedJumps(Number(e.target.value))}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-[#2c1a0e]"
              />
            </div>
          )}

          {/* Action Footer */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#f0e8dc]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] font-bold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirmar & Agendar Turno</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
