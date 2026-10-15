import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import { Discipline, Horse } from '../types/equestrian';
import { X, Plus, Home } from 'lucide-react';

interface NewHorseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewHorseModal: React.FC<NewHorseModalProps> = ({ isOpen, onClose }) => {
  const { addHorse, stalls } = useEquestrian();

  const [name, setName] = useState('');
  const [breed, setBreed] = useState('Silla Argentino');
  const [birthYear, setBirthYear] = useState(2018);
  const [gender, setGender] = useState<Horse['gender']>('Castrado');
  const [color, setColor] = useState('Zaino');
  const [discipline, setDiscipline] = useState<Discipline>('Salto');
  const [stallId, setStallId] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [isSchoolHorse, setIsSchoolHorse] = useState(false);
  const [riderSkillLevel, setRiderSkillLevel] = useState<Horse['riderSkillLevel']>('Intermedio');
  const [monthlyBoardingFee, setMonthlyBoardingFee] = useState(550);
  const [morningDiet, setMorningDiet] = useState('3 kg Avena + 1 fardo Alfalfa');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=600&q=80');

  if (!isOpen) return null;

  const availableStalls = stalls.filter(s => s.status === 'Disponible');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || (!ownerName && !isSchoolHorse)) return;

    const today = new Date().toISOString().split('T')[0];

    addHorse({
      name,
      breed,
      birthYear: Number(birthYear),
      gender,
      color,
      discipline,
      stallId: stallId || undefined,
      ownerName: isSchoolHorse ? 'Club Ecuestre (Propio)' : ownerName,
      ownerPhone: isSchoolHorse ? '+54 9 11 5000 1122' : ownerPhone,
      ownerEmail: isSchoolHorse ? 'admin@laherradura.com' : ownerEmail,
      isSchoolHorse,
      maxDailyMinutes: isSchoolHorse ? 120 : undefined,
      currentDailyMinutes: isSchoolHorse ? 0 : undefined,
      maxDailyJumps: isSchoolHorse ? 30 : undefined,
      currentDailyJumps: isSchoolHorse ? 0 : undefined,
      riderSkillLevel: isSchoolHorse ? riderSkillLevel : undefined,
      monthlyBoardingFee: isSchoolHorse ? 0 : Number(monthlyBoardingFee),
      photoUrl,
      status: 'Activo',
      farrier: {
        id: `f-${Date.now()}`,
        lastShoeingDate: today,
        cycleWeeks: 5,
        shoeingType: 'Herradura 4 patas',
        farrierName: 'Carlos M. Herrador',
        cost: 95,
        daysRemaining: 35,
        status: 'Al día',
        notes: 'Herrado inicial de ingreso'
      },
      diet: {
        morning: morningDiet,
        afternoon: '2 kg Balanceado',
        night: '1 fardo Heno Festuca',
        specialNotes: 'Recién ingresado a la cuadra'
      },
      healthRecords: []
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 my-8">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <span>🐎 Registrar Nuevo Caballo en el Centro</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Crea la ficha médica, asigna box y configura el ciclo de herraje preventivo.
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4 text-xs">
          
          {/* Row 1: Name, Breed, Discipline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-slate-300 block mb-1 font-medium">Nombre del Caballo</label>
              <input
                type="text"
                placeholder="ej. Tornado de Oro"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                required
              />
            </div>
            <div>
              <label className="text-slate-300 block mb-1 font-medium">Raza</label>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
              />
            </div>
            <div>
              <label className="text-slate-300 block mb-1 font-medium">Disciplina</label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value as any)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
              >
                <option value="Salto">Salto</option>
                <option value="Adiestramiento">Adiestramiento</option>
                <option value="Polo">Polo</option>
                <option value="Escuela">Escuela</option>
                <option value="Paseo">Paseo</option>
              </select>
            </div>
          </div>

          {/* Row 2: Year, Gender, Color */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-slate-300 block mb-1 font-medium">Año de Nacimiento</label>
              <input
                type="number"
                value={birthYear}
                onChange={(e) => setBirthYear(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
              />
            </div>
            <div>
              <label className="text-slate-300 block mb-1 font-medium">Sexo</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
              >
                <option value="Castrado">Castrado</option>
                <option value="Yegua">Yegua</option>
                <option value="Padrillo">Padrillo</option>
              </select>
            </div>
            <div>
              <label className="text-slate-300 block mb-1 font-medium">Pelaje / Capa</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
              />
            </div>
          </div>

          {/* Row 3: Stall assignment & Is School */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 block mb-1 font-medium">Asignar Box Inmediato</label>
              <select
                value={stallId}
                onChange={(e) => setStallId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
              >
                <option value="">Sin box por ahora (Paddock libre)</option>
                {availableStalls.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.code} - {s.wing} (${s.monthlyRate}/mes)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-3 pt-6">
              <label className="flex items-center space-x-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={isSchoolHorse}
                  onChange={(e) => setIsSchoolHorse(e.target.checked)}
                  className="rounded w-4 h-4 bg-slate-800 border-slate-700 text-amber-500 focus:ring-amber-500"
                />
                <span className="font-semibold text-white">¿Es Caballo de la Escuela? (Activa control de fatiga)</span>
              </label>
            </div>
          </div>

          {/* Row 4: Owner details if not school horse */}
          {!isSchoolHorse && (
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/60 space-y-3">
              <span className="text-xs font-bold text-amber-400 block uppercase">Datos del Propietario Pensionista</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-slate-300 block mb-1">Nombre Propietario</label>
                  <input
                    type="text"
                    placeholder="ej. Manuel Irigoyen"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                    required={!isSchoolHorse}
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">WhatsApp / Teléfono</label>
                  <input
                    type="text"
                    placeholder="+54 9 11 ..."
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">Pensión Mensual ($ USD)</label>
                  <input
                    type="number"
                    value={monthlyBoardingFee}
                    onChange={(e) => setMonthlyBoardingFee(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Row 5: Diet */}
          <div>
            <label className="text-slate-300 block mb-1 font-medium">Dieta de la Mañana (Mozos)</label>
            <input
              type="text"
              value={morningDiet}
              onChange={(e) => setMorningDiet(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
            />
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition shadow-lg shadow-amber-500/20"
            >
              Crear Ficha & Registrar
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
