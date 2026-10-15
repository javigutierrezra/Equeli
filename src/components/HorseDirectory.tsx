import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import { Discipline, Horse } from '../types/equestrian';
import {
  Search,
  Filter,
  Hammer,
  GraduationCap,
  Home,
  User,
  AlertTriangle,
  Plus,
  Eye,
  CheckCircle2,
  Activity
} from 'lucide-react';

interface HorseDirectoryProps {
  onOpenNewHorse: () => void;
}

export const HorseDirectory: React.FC<HorseDirectoryProps> = ({ onOpenNewHorse }) => {
  const {
    horses,
    stalls,
    selectedHorseId,
    setSelectedHorseId,
    searchQuery,
    setSearchQuery,
    setActiveTab
  } = useEquestrian();

  const [disciplineFilter, setDisciplineFilter] = useState<string>('all');
  const [farrierFilter, setFarrierFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all'); // all, school, private

  // Filter horses
  const filteredHorses = horses.filter(horse => {
    // Search query
    const matchesSearch = 
      horse.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      horse.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      horse.ownerName.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // Discipline filter
    if (disciplineFilter !== 'all' && horse.discipline !== disciplineFilter) {
      return false;
    }

    // Farrier filter
    if (farrierFilter !== 'all' && horse.farrier.status !== farrierFilter) {
      return false;
    }

    // Type filter
    if (typeFilter === 'school' && !horse.isSchoolHorse) return false;
    if (typeFilter === 'private' && horse.isSchoolHorse) return false;

    return true;
  });

  const disciplines: Discipline[] = ['Salto', 'Adiestramiento', 'Polo', 'Escuela', 'Paseo'];

  return (
    <div className="space-y-6">
      
      {/* Directory Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <span>🐎 Directorio de Caballos & Fichas Clínicas</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Historial de herraje, dietas para mozos, control de fatiga y genealogía de cada ejemplar.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por nombre, raza o dueño..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 w-64 focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            onClick={onOpenNewHorse}
            className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow-md transition"
          >
            <Plus className="w-4 h-4" />
            <span>Registrar Caballo</span>
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-400 font-semibold mr-1 flex items-center space-x-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Filtros:</span>
        </span>

        {/* Discipline pill filters */}
        <button
          onClick={() => setDisciplineFilter('all')}
          className={`px-3 py-1.5 rounded-lg font-medium transition ${
            disciplineFilter === 'all'
              ? 'bg-amber-500 text-slate-950 font-bold'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Todas las Disciplinas
        </button>
        {disciplines.map(d => (
          <button
            key={d}
            onClick={() => setDisciplineFilter(d)}
            className={`px-3 py-1.5 rounded-lg font-medium transition ${
              disciplineFilter === d
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {d}
          </button>
        ))}

        <div className="h-5 w-px bg-slate-700 mx-1"></div>

        {/* School vs Private */}
        <button
          onClick={() => setTypeFilter('all')}
          className={`px-3 py-1.5 rounded-lg font-medium transition ${
            typeFilter === 'all'
              ? 'bg-slate-700 text-white'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setTypeFilter('school')}
          className={`px-3 py-1.5 rounded-lg font-medium transition ${
            typeFilter === 'school'
              ? 'bg-purple-600 text-white font-bold'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          🎓 Escuela
        </button>
        <button
          onClick={() => setTypeFilter('private')}
          className={`px-3 py-1.5 rounded-lg font-medium transition ${
            typeFilter === 'private'
              ? 'bg-blue-600 text-white font-bold'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          ⭐ Pensionados Privados
        </button>

        <div className="h-5 w-px bg-slate-700 mx-1"></div>

        {/* Farrier status filter */}
        <button
          onClick={() => setFarrierFilter('Vencido')}
          className={`px-3 py-1.5 rounded-lg font-medium transition ${
            farrierFilter === 'Vencido'
              ? 'bg-red-600 text-white font-bold'
              : 'bg-slate-800 text-red-400 hover:bg-slate-700'
          }`}
        >
          ⚠️ Herrajes Vencidos
        </button>
      </div>

      {/* Horse Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredHorses.map(horse => {
          const stall = stalls.find(s => s.id === horse.stallId);
          const isFatigued = horse.isSchoolHorse && (horse.currentDailyMinutes || 0) >= (horse.maxDailyMinutes || 120) * 0.9;
          const fatiguePercent = horse.isSchoolHorse 
            ? Math.round(((horse.currentDailyMinutes || 0) / (horse.maxDailyMinutes || 120)) * 100) 
            : 0;

          return (
            <div
              key={horse.id}
              className="bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-slate-700 overflow-hidden shadow-lg transition flex flex-col justify-between group"
            >
              <div>
                {/* Image Banner & Top Badges */}
                <div className="relative h-44 overflow-hidden bg-slate-950">
                  <img
                    src={horse.photoUrl}
                    alt={horse.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md text-amber-300 font-bold text-[11px] border border-slate-700">
                      {horse.discipline}
                    </span>
                    {horse.isSchoolHorse ? (
                      <span className="px-2 py-0.5 rounded-lg bg-purple-500/80 backdrop-blur-md text-white font-semibold text-[10px]">
                        Caballo de Escuela
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-lg bg-blue-500/80 backdrop-blur-md text-white font-semibold text-[10px]">
                        Pensionista VIP
                      </span>
                    )}
                  </div>

                  {/* Stall Code Floating Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur-md text-white font-mono font-bold text-xs border border-slate-700 flex items-center space-x-1">
                      <Home className="w-3 h-3 text-amber-400" />
                      <span>{stall ? stall.code : 'Sin Box'}</span>
                    </span>
                  </div>

                  {/* Horse Title at Bottom of Image */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-lg font-bold text-white tracking-tight drop-shadow">
                      {horse.name}
                    </h3>
                    <p className="text-xs text-slate-300 drop-shadow">
                      {horse.breed} · {horse.birthYear} ({2026 - horse.birthYear} años) · {horse.gender}
                    </p>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-4 space-y-3">
                  
                  {/* Farrier Status Bar */}
                  <div className={`p-2.5 rounded-xl border flex items-center justify-between text-xs ${
                    horse.farrier.status === 'Vencido'
                      ? 'bg-red-950/40 border-red-800/50 text-red-300'
                      : horse.farrier.status === 'Próximo a herrar'
                      ? 'bg-amber-950/30 border-amber-800/40 text-amber-300'
                      : 'bg-emerald-950/20 border-emerald-800/30 text-emerald-300'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <Hammer className="w-4 h-4 flex-shrink-0" />
                      <div>
                        <span className="font-bold block">
                          {horse.farrier.status === 'Vencido'
                            ? `Herraje Vencido (-${Math.abs(horse.farrier.daysRemaining)} días)`
                            : horse.farrier.status === 'Próximo a herrar'
                            ? `Herrar en ${horse.farrier.daysRemaining} días`
                            : `Herraje al día (${horse.farrier.daysRemaining} días rest.)`
                          }
                        </span>
                        <span className="text-[10px] text-slate-400 opacity-90">
                          {horse.farrier.shoeingType} · {horse.farrier.farrierName}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab('farrier-health')}
                      className="px-2 py-1 rounded bg-slate-800/80 hover:bg-slate-700 text-white text-[10px] font-semibold transition"
                    >
                      Gestionar
                    </button>
                  </div>

                  {/* School Horse Fatigue Indicator */}
                  {horse.isSchoolHorse && (
                    <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/40 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 font-medium flex items-center space-x-1">
                          <Activity className="w-3.5 h-3.5 text-purple-400" />
                          <span>Fatiga Hoy:</span>
                        </span>
                        <span className={`font-bold ${
                          isFatigued ? 'text-red-400' : 'text-purple-300'
                        }`}>
                          {horse.currentDailyMinutes || 0} / {horse.maxDailyMinutes} min ({fatiguePercent}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-700/80 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-1.5 rounded-full ${
                            fatiguePercent >= 90 ? 'bg-red-500' : fatiguePercent >= 60 ? 'bg-amber-400' : 'bg-purple-400'
                          }`}
                          style={{ width: `${Math.min(fatiguePercent, 100)}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Saltos: {horse.currentDailyJumps || 0} / {horse.maxDailyJumps || 30}</span>
                        <span>Nivel: {horse.riderSkillLevel}</span>
                      </div>
                    </div>
                  )}

                  {/* Owner & Boarding Info */}
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                    <div className="flex items-center space-x-1.5 truncate">
                      <User className="w-3.5 h-3.5 text-slate-500" />
                      <span className="truncate">{horse.ownerName}</span>
                    </div>
                    {!horse.isSchoolHorse && (
                      <span className="font-bold text-emerald-400 flex-shrink-0">
                        ${horse.monthlyBoardingFee}/mes
                      </span>
                    )}
                  </div>

                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 pt-0">
                <button
                  onClick={() => setSelectedHorseId(horse.id)}
                  className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition flex items-center justify-center space-x-1.5 border border-slate-700/60"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ver Ficha Clínica & Dietas</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
