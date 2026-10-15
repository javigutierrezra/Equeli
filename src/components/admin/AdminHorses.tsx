import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { Horse } from '../../types/equeli';
import {
  Search,
  Plus,
  Hammer,
  CheckCircle2,
  User,
  X
} from 'lucide-react';

interface AdminHorsesProps {
  onOpenNewHorse: () => void;
}

export const AdminHorses: React.FC<AdminHorsesProps> = ({ onOpenNewHorse }) => {
  const { horses, recordFarrier } = useEqueli();

  const [search, setSearch] = useState('');
  const [ownerFilter, setOwnerFilter] = useState<'all' | 'school' | 'private'>('all');
  const [selectedHorseDetail, setSelectedHorseDetail] = useState<Horse | null>(null);
  const [successToast, setSuccessToast] = useState('');

  const filteredHorses = horses.filter(h => {
    const matchesSearch =
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.breed.toLowerCase().includes(search.toLowerCase()) ||
      (h.ownerName && h.ownerName.toLowerCase().includes(search.toLowerCase()));

    if (!matchesSearch) return false;
    if (ownerFilter === 'school' && h.ownerType !== 'Propio Escuela') return false;
    if (ownerFilter === 'private' && h.ownerType !== 'Pensionista Privado') return false;
    return true;
  });

  const handleQuickShoe = (horseId: string, cost: number) => {
    recordFarrier(horseId, cost);
    setSuccessToast('¡Herraje registrado con éxito! El ciclo se renovó a 5 semanas y el costo fue imputado a la cuenta.');
    setTimeout(() => setSuccessToast(''), 5000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] flex items-center space-x-2">
            <span>🐎 Gestión de Caballos & Boxes</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-1">
            Fichas clínicas, control del ciclo de herrador, dietas para mozos y límites de esfuerzo para caballos de escuela.
          </p>
        </div>

        <button
          onClick={onOpenNewHorse}
          className="px-5 py-2.5 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-1.5 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Registrar Nuevo Caballo</span>
        </button>
      </div>

      {successToast && (
        <div className="p-4 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#1e5631]" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setOwnerFilter('all')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              ownerFilter === 'all'
                ? 'bg-[#1e5631] text-white shadow-xs'
                : 'bg-white text-[#5a3e2b] border border-[#e8ded3] hover:bg-[#ede5d8]'
            }`}
          >
            Todos ({horses.length})
          </button>
          <button
            onClick={() => setOwnerFilter('school')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              ownerFilter === 'school'
                ? 'bg-[#54331c] text-white shadow-xs'
                : 'bg-white text-[#5a3e2b] border border-[#e8ded3] hover:bg-[#ede5d8]'
            }`}
          >
            Caballos de Escuela ({horses.filter(h => h.ownerType === 'Propio Escuela').length})
          </button>
          <button
            onClick={() => setOwnerFilter('private')}
            className={`px-3 py-1.5 rounded-xl font-black transition ${
              ownerFilter === 'private'
                ? 'bg-[#7a481f] text-white shadow-xs'
                : 'bg-white text-[#5a3e2b] border border-[#e8ded3] hover:bg-[#ede5d8]'
            }`}
          >
            Pensionistas Privados ({horses.filter(h => h.ownerType === 'Pensionista Privado').length})
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#8a6e57] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nombre, raza o dueño..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 bg-white border border-[#e8ded3] rounded-2xl pl-9 pr-4 py-2 text-xs text-[#2c1a0e] placeholder-[#a8907d] focus:outline-none focus:border-[#1e5631]"
          />
        </div>
      </div>

      {/* Horse Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHorses.map(horse => {
          const isOverworked = horse.ownerType === 'Propio Escuela' && horse.currentDailyMinutes >= horse.maxDailyMinutes * 0.9;
          const fatiguePct = Math.round((horse.currentDailyMinutes / horse.maxDailyMinutes) * 100);

          return (
            <div
              key={horse.id}
              className="bg-white rounded-3xl border border-[#e8ded3] hover:border-[#1e5631]/40 overflow-hidden shadow-xs transition flex flex-col justify-between group"
            >
              <div>
                {/* Image & Top Badges */}
                <div className="relative h-44 bg-[#f2ece2] overflow-hidden">
                  <img
                    src={horse.photoUrl}
                    alt={horse.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/90 backdrop-blur-md text-[#54331c] font-black text-[10px] border border-[#e8ded3]">
                      {horse.discipline}
                    </span>
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
                      horse.ownerType === 'Propio Escuela' ? 'bg-[#54331c] text-white' : 'bg-[#1e5631] text-white'
                    }`}>
                      {horse.ownerType === 'Propio Escuela' ? 'Escuela' : 'Pensionista'}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-xl bg-white/95 text-[#2c1a0e] font-mono font-bold text-xs border border-[#e8ded3]">
                      {horse.stallNumber}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-lg font-black text-white">{horse.name}</h3>
                    <p className="text-xs text-white/80">
                      {horse.breed} · {2026 - horse.birthYear} años · {horse.gender}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-3 text-xs">
                  
                  {/* Farrier Pill */}
                  <div className={`p-2.5 rounded-2xl border flex items-center justify-between ${
                    horse.farrierStatus === 'Vencido'
                      ? 'bg-[#fff8f8] border-red-200 text-red-700'
                      : horse.farrierStatus === 'Próximo'
                      ? 'bg-[#fdf0d5] border-[#fae2b1] text-[#8a5300]'
                      : 'bg-[#e8f5e9] border-[#c8e6c9] text-[#1e5631]'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <Hammer className="w-4 h-4 flex-shrink-0" />
                      <div>
                        <span className="font-bold block">
                          {horse.farrierStatus === 'Vencido'
                            ? `Herraje Vencido (${Math.abs(horse.daysToShoeing)}d)`
                            : `Herrar en ${horse.daysToShoeing} días`}
                        </span>
                        <span className="text-[10px] text-[#7a5c43]">Ciclo {horse.farrierCycleWeeks} semanas</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleQuickShoe(horse.id, 95)}
                      className="px-2.5 py-1 rounded-lg bg-[#ede3d5] hover:bg-[#e0d2c1] text-[#2c1a0e] text-[11px] font-black transition border border-[#d8c7b3]"
                    >
                      Herrar Hoy
                    </button>
                  </div>

                  {/* School Fatigue Indicator */}
                  {horse.ownerType === 'Propio Escuela' && (
                    <div className="bg-[#faf7f2] p-2.5 rounded-2xl border border-[#e8ded3] space-y-1">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-[#7a5c43]">Fatiga de Pista Hoy:</span>
                        <strong className={isOverworked ? 'text-red-600' : 'text-[#54331c]'}>
                          {horse.currentDailyMinutes} / {horse.maxDailyMinutes} min ({fatiguePct}%)
                        </strong>
                      </div>
                      <div className="w-full bg-[#ede5d8] rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-1.5 rounded-full ${isOverworked ? 'bg-red-500' : fatiguePct >= 60 ? 'bg-[#8a5300]' : 'bg-[#1e5631]'}`}
                          style={{ width: `${Math.min(fatiguePct, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Owner details if private */}
                  {horse.ownerType === 'Pensionista Privado' && (
                    <div className="flex items-center justify-between text-[#5a3e2b] pt-1">
                      <div className="flex items-center space-x-1.5 truncate">
                        <User className="w-3.5 h-3.5 text-[#8a6e57]" />
                        <span className="truncate">{horse.ownerName}</span>
                      </div>
                      <span className="font-black text-[#1e5631]">€{horse.monthlyBoardingFee}/mes</span>
                    </div>
                  )}

                  {/* Diet snippet */}
                  <div className="bg-[#faf7f2] p-2 rounded-xl border border-[#e8ded3] text-[11px] text-[#5a3e2b]">
                    <span className="font-bold text-[#7a481f]">Dieta: </span>
                    <span className="line-clamp-1">{horse.specialDiet}</span>
                  </div>

                </div>
              </div>

              {/* Footer */}
              <div className="p-4 pt-0">
                <button
                  onClick={() => setSelectedHorseDetail(horse)}
                  className="w-full py-2 rounded-xl bg-[#ede3d5] hover:bg-[#e0d2c1] text-[#2c1a0e] font-black text-xs transition border border-[#d8c7b3]"
                >
                  Ver Ficha Médica Completa
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Horse Detail Modal */}
      {selectedHorseDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm">
          <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl relative">
            <button
              onClick={() => setSelectedHorseDetail(null)}
              className="absolute top-4 right-4 p-2 text-[#8a6e57] hover:text-[#2c1a0e]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3.5">
              <img
                src={selectedHorseDetail.photoUrl}
                alt={selectedHorseDetail.name}
                className="w-16 h-16 rounded-2xl object-cover border border-[#e8ded3]"
              />
              <div>
                <h3 className="text-xl font-black text-[#2c1a0e]">{selectedHorseDetail.name}</h3>
                <p className="text-xs text-[#7a5c43]">{selectedHorseDetail.breed} · Box {selectedHorseDetail.stallNumber}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs divide-y divide-[#f0e8dc]">
              <div className="py-2 flex justify-between">
                <span className="text-[#7a5c43]">Tipo de Régimen:</span>
                <span className="font-bold text-[#2c1a0e]">{selectedHorseDetail.ownerType}</span>
              </div>
              {selectedHorseDetail.ownerName && (
                <div className="py-2 flex justify-between">
                  <span className="text-[#7a5c43]">Propietario:</span>
                  <span className="font-bold text-[#2c1a0e]">{selectedHorseDetail.ownerName} ({selectedHorseDetail.ownerPhone})</span>
                </div>
              )}
              <div className="py-2 flex justify-between">
                <span className="text-[#7a5c43]">Último Herrado:</span>
                <span className="font-bold text-[#2c1a0e]">{selectedHorseDetail.lastShoeingDate} (Ciclo: {selectedHorseDetail.farrierCycleWeeks} sem)</span>
              </div>
              <div className="py-2 space-y-1">
                <span className="text-[#7a5c43] block font-semibold">Dieta Prescrita:</span>
                <p className="text-[#5a3e2b] bg-[#faf7f2] p-2.5 rounded-xl border border-[#e8ded3] leading-relaxed">
                  {selectedHorseDetail.specialDiet}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedHorseDetail(null)}
              className="w-full py-2.5 rounded-xl bg-[#ede3d5] hover:bg-[#e0d2c1] text-[#2c1a0e] font-black text-xs border border-[#d8c7b3]"
            >
              Cerrar Ficha
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
