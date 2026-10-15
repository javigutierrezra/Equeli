import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import { Stall, StallWing } from '../types/equestrian';
import {
  Home,
  User,
  CheckCircle,
  AlertCircle,
  Wrench,
  Shield,
  ArrowRightLeft,
  X,
  Plus
} from 'lucide-react';

export const StallManager: React.FC = () => {
  const {
    stalls,
    horses,
    assignHorseToStall,
    unassignHorseFromStall,
    updateStallStatus,
    setSelectedHorseId,
    setActiveTab
  } = useEquestrian();

  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [assigningStallId, setAssigningStallId] = useState<string | null>(null);
  const [selectedHorseToAssign, setSelectedHorseToAssign] = useState<string>('');

  const wings: StallWing[] = [
    'Ala Norte (Boxes Premium)',
    'Ala Sur (Boxes Estándar)',
    'Piquetes & Paddocks'
  ];

  // Filtered stalls
  const filteredStalls = stalls.filter(s => {
    if (filterStatus === 'all') return true;
    return s.status === filterStatus;
  });

  // Horses currently without a stall
  const unassignedHorses = horses.filter(h => !h.stallId);

  const handleAssignSubmit = (stallId: string) => {
    if (!selectedHorseToAssign) return;
    assignHorseToStall(selectedHorseToAssign, stallId);
    setAssigningStallId(null);
    setSelectedHorseToAssign('');
  };

  const totalMonthlyBoardingRevenue = stalls
    .filter(s => s.status === 'Ocupado')
    .reduce((sum, s) => sum + s.monthlyRate, 0);

  return (
    <div className="space-y-6">
      
      {/* Header and Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Home className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-bold text-white">Gestión de Boxes, Cuadras & Paddocks</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Control de ocupación, mantenimiento de camas, asignación de pensionistas y facturación por box.
          </p>
        </div>

        <div className="flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700/60">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Facturación Base Boxes</span>
            <span className="text-lg font-extrabold text-emerald-400">${totalMonthlyBoardingRevenue.toLocaleString()} <span className="text-xs font-normal text-slate-400">USD/mes</span></span>
          </div>
          <div className="h-8 w-px bg-slate-700"></div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Disponibilidad</span>
            <span className="text-lg font-extrabold text-white">
              {stalls.filter(s => s.status === 'Disponible').length} <span className="text-xs font-normal text-slate-400">/ {stalls.length}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setFilterStatus('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            filterStatus === 'all'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Todos los Boxes ({stalls.length})
        </button>
        <button
          onClick={() => setFilterStatus('Ocupado')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            filterStatus === 'Ocupado'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Ocupados ({stalls.filter(s => s.status === 'Ocupado').length})
        </button>
        <button
          onClick={() => setFilterStatus('Disponible')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            filterStatus === 'Disponible'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Disponibles ({stalls.filter(s => s.status === 'Disponible').length})
        </button>
        <button
          onClick={() => setFilterStatus('Mantenimiento')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            filterStatus === 'Mantenimiento'
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          En Mantenimiento ({stalls.filter(s => s.status === 'Mantenimiento').length})
        </button>
        <button
          onClick={() => setFilterStatus('Aislamiento')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            filterStatus === 'Aislamiento'
              ? 'bg-red-600 text-white shadow-md'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Aislamiento / Cuarentena ({stalls.filter(s => s.status === 'Aislamiento').length})
        </button>
      </div>

      {/* Wings and Stalls Display */}
      <div className="space-y-8">
        {wings.map(wing => {
          const stallsInWing = filteredStalls.filter(s => s.wing === wing);
          if (stallsInWing.length === 0) return null;

          return (
            <div key={wing} className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span>{wing}</span>
                </h3>
                <span className="text-xs text-slate-400">
                  {stallsInWing.filter(s => s.status === 'Ocupado').length} de {stallsInWing.length} ocupados
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {stallsInWing.map(stall => {
                  const horse = horses.find(h => h.id === stall.currentHorseId);
                  const isAssigning = assigningStallId === stall.id;

                  return (
                    <div
                      key={stall.id}
                      className={`rounded-2xl border p-4 transition relative overflow-hidden flex flex-col justify-between ${
                        stall.status === 'Ocupado'
                          ? 'bg-slate-900/90 border-slate-800 hover:border-slate-700 shadow-md'
                          : stall.status === 'Disponible'
                          ? 'bg-slate-900/60 border-emerald-800/40 hover:border-emerald-600/60 shadow-sm'
                          : stall.status === 'Mantenimiento'
                          ? 'bg-slate-900/60 border-amber-800/40 shadow-sm'
                          : 'bg-slate-900/60 border-red-800/40 shadow-sm'
                      }`}
                    >
                      {/* Top Bar of Stall Card */}
                      <div>
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-extrabold text-white tracking-wide">{stall.code}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                stall.status === 'Ocupado'
                                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                  : stall.status === 'Disponible'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : stall.status === 'Mantenimiento'
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
                              }`}>
                                {stall.status}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400 block mt-0.5">{stall.type}</span>
                          </div>
                          <span className="text-xs font-bold text-emerald-400 bg-emerald-950/40 px-2 py-1 rounded-lg border border-emerald-800/30">
                            ${stall.monthlyRate}/mes
                          </span>
                        </div>

                        {/* Card Body: Horse info or Available State */}
                        <div className="mt-4">
                          {stall.status === 'Ocupado' && horse ? (
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3">
                                <img
                                  src={horse.photoUrl}
                                  alt={horse.name}
                                  className="w-12 h-12 rounded-xl object-cover border border-slate-700 flex-shrink-0"
                                />
                                <div className="min-w-0">
                                  <h4 
                                    onClick={() => {
                                      setSelectedHorseId(horse.id);
                                      setActiveTab('horses');
                                    }}
                                    className="font-bold text-white text-sm hover:text-amber-400 cursor-pointer truncate transition"
                                  >
                                    {horse.name}
                                  </h4>
                                  <p className="text-xs text-slate-400 truncate">{horse.breed} · {horse.discipline}</p>
                                  <div className="flex items-center space-x-1 text-[11px] text-slate-400 mt-0.5">
                                    <User className="w-3 h-3 text-slate-500" />
                                    <span className="truncate">{horse.ownerName}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Dieta Rápida para Mozos */}
                              <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 text-[11px]">
                                <span className="font-semibold text-amber-300 block mb-0.5">🌾 Dieta Mañana:</span>
                                <p className="text-slate-300 line-clamp-1">{horse.diet.morning}</p>
                              </div>
                            </div>
                          ) : stall.status === 'Disponible' ? (
                            <div className="py-4 text-center">
                              <p className="text-xs text-emerald-400 font-medium">Box limpio y acondicionado</p>
                              <p className="text-[11px] text-slate-400 mt-1">Listo para ingreso inmediato de pensionista</p>
                            </div>
                          ) : (
                            <div className="py-4 text-center">
                              <div className="inline-flex p-2 rounded-full bg-slate-800 mb-2 text-slate-400">
                                {stall.status === 'Mantenimiento' ? <Wrench className="w-4 h-4 text-amber-400" /> : <Shield className="w-4 h-4 text-red-400" />}
                              </div>
                              <p className="text-xs text-slate-300 font-medium">{stall.notes || 'Box no apto temporalmente'}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Modal/Dropdown for Assignment */}
                      {isAssigning && (
                        <div className="mt-3 p-3 bg-slate-800 rounded-xl border border-amber-500/40 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-white">Asignar Caballo al {stall.code}</span>
                            <button onClick={() => setAssigningStallId(null)} className="text-slate-400 hover:text-white">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          <select
                            value={selectedHorseToAssign}
                            onChange={(e) => setSelectedHorseToAssign(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 text-xs rounded-lg p-2 text-white focus:outline-none focus:border-amber-500"
                          >
                            <option value="">Selecciona un ejemplar...</option>
                            {horses.map(h => (
                              <option key={h.id} value={h.id}>
                                {h.name} ({h.discipline}) - {h.stallId ? 'Mudar de box actual' : 'Sin box'}
                              </option>
                            ))}
                          </select>

                          <div className="flex justify-end space-x-2 pt-1">
                            <button
                              onClick={() => setAssigningStallId(null)}
                              className="px-2.5 py-1 text-xs text-slate-400 hover:text-white"
                            >
                              Cancelar
                            </button>
                            <button
                              onClick={() => handleAssignSubmit(stall.id)}
                              disabled={!selectedHorseToAssign}
                              className="px-3 py-1 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-lg transition"
                            >
                              Confirmar
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Bottom Action Footer */}
                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                        {stall.status === 'Ocupado' && horse ? (
                          <>
                            <button
                              onClick={() => {
                                setSelectedHorseId(horse.id);
                                setActiveTab('horses');
                              }}
                              className="text-amber-400 hover:text-amber-300 font-semibold"
                            >
                              Ver Ficha Caballo →
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`¿Desasignar a ${horse.name} del ${stall.code}?`)) {
                                  unassignHorseFromStall(stall.id);
                                }
                              }}
                              className="text-slate-400 hover:text-red-400 text-[11px] transition"
                              title="Liberar box"
                            >
                              Liberar Box
                            </button>
                          </>
                        ) : stall.status === 'Disponible' ? (
                          <>
                            <button
                              onClick={() => setAssigningStallId(stall.id)}
                              className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Asignar Caballo</span>
                            </button>
                          </>
                        ) : (
                          <div className="flex items-center justify-between w-full">
                            <button
                              onClick={() => updateStallStatus(stall.id, 'Disponible')}
                              className="text-emerald-400 hover:text-emerald-300 font-semibold text-xs"
                            >
                              Habilitar Box
                            </button>
                            <span className="text-[11px] text-slate-500">Mantenimiento</span>
                          </div>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
