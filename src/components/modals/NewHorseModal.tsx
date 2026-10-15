import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { HorseDiscipline } from '../../types/equeli';
import { X } from 'lucide-react';

interface NewHorseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewHorseModal: React.FC<NewHorseModalProps> = ({ isOpen, onClose }) => {
  const { addHorse } = useEqueli();

  const [name, setName] = useState('');
  const [breed, setBreed] = useState('Silla Argentino');
  const [birthYear, setBirthYear] = useState(2018);
  const [gender, setGender] = useState<'Castrado' | 'Yegua' | 'Padrillo'>('Castrado');
  const [color, setColor] = useState('Zaino');
  const [discipline, setDiscipline] = useState<HorseDiscipline>('Salto');
  const [stallNumber, setStallNumber] = useState('BOX-05');
  const [ownerType, setOwnerType] = useState<'Propio Escuela' | 'Pensionista Privado'>('Propio Escuela');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [monthlyBoardingFee, setMonthlyBoardingFee] = useState(580);
  const [diet, setDiet] = useState('3 kg Avena rolada + 1 fardo Alfalfa');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const today = new Date().toISOString().split('T')[0];

    addHorse({
      name,
      breed,
      birthYear: Number(birthYear),
      gender,
      color,
      discipline,
      stallNumber,
      ownerType,
      ownerName: ownerType === 'Pensionista Privado' ? ownerName : undefined,
      ownerPhone: ownerType === 'Pensionista Privado' ? ownerPhone : undefined,
      monthlyBoardingFee: ownerType === 'Pensionista Privado' ? Number(monthlyBoardingFee) : 0,
      maxDailyMinutes: ownerType === 'Propio Escuela' ? 120 : 90,
      currentDailyMinutes: 0,
      maxDailyJumps: ownerType === 'Propio Escuela' ? 25 : 30,
      currentDailyJumps: 0,
      farrierCycleWeeks: 5,
      lastShoeingDate: today,
      daysToShoeing: 35,
      farrierStatus: 'Al día',
      photoUrl: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=600&q=80',
      status: 'Apto',
      specialDiet: diet
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-4 shadow-2xl my-8">
        
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <h3 className="text-lg font-black text-[#2c1a0e] flex items-center space-x-2">
            <span>🐎 Registrar Nuevo Caballo en Equeli</span>
          </h3>
          <button onClick={onClose} className="text-[#8a6e57] hover:text-[#2c1a0e]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Nombre del Caballo *</label>
              <input
                type="text"
                placeholder="ej. Don Corleone Z"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Raza</label>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Año Nacimiento</label>
              <input
                type="number"
                value={birthYear}
                onChange={(e) => setBirthYear(Number(e.target.value))}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Sexo</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                <option value="Castrado">Castrado</option>
                <option value="Yegua">Yegua</option>
                <option value="Padrillo">Padrillo</option>
              </select>
            </div>
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Box Asignado</label>
              <input
                type="text"
                value={stallNumber}
                onChange={(e) => setStallNumber(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] font-mono focus:outline-none focus:border-[#1e5631]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Tipo de Régimen</label>
              <select
                value={ownerType}
                onChange={(e) => setOwnerType(e.target.value as any)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] font-bold focus:outline-none focus:border-[#1e5631]"
              >
                <option value="Propio Escuela">Caballo Propio de la Escuela</option>
                <option value="Pensionista Privado">Pensionista Privado</option>
              </select>
            </div>

            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Disciplina Principal</label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value as any)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                <option value="Salto">Salto</option>
                <option value="Doma Clásica">Doma Clásica</option>
                <option value="Escuela">Escuela</option>
                <option value="Polo">Polo</option>
              </select>
            </div>
          </div>

          {ownerType === 'Pensionista Privado' && (
            <div className="p-3 bg-[#faf7f2] rounded-2xl border border-[#e8ded3] space-y-2">
              <span className="text-[11px] font-black text-[#7a481f] block uppercase">Datos del Propietario</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Nombre Propietario"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="bg-white border border-[#e8ded3] rounded-lg p-2 text-[#2c1a0e]"
                  required
                />
                <input
                  type="text"
                  placeholder="Teléfono WhatsApp"
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  className="bg-white border border-[#e8ded3] rounded-lg p-2 text-[#2c1a0e]"
                />
                <input
                  type="number"
                  placeholder="Tarifa €/mes"
                  value={monthlyBoardingFee}
                  onChange={(e) => setMonthlyBoardingFee(Number(e.target.value))}
                  className="bg-white border border-[#e8ded3] rounded-lg p-2 text-[#2c1a0e]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-[#2c1a0e] block mb-1 font-bold">Dieta & Alimentación para Mozos</label>
            <input
              type="text"
              value={diet}
              onChange={(e) => setDiet(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            />
          </div>

          <div className="flex justify-end space-x-2 pt-3 border-t border-[#f0e8dc]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[#7a5c43] hover:text-[#2c1a0e]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#1e5631] hover:bg-[#164324] text-white font-black rounded-xl transition shadow-md shadow-[#1e5631]/20"
            >
              Guardar Caballo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
