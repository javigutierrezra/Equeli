import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import {
  Trophy,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Shield,
  Activity,
  Flame
} from 'lucide-react';

export const PoloManager: React.FC = () => {
  const { poloMatch, horses, setActiveTab, setSelectedHorseId } = useEquestrian();

  const poloHorses = horses.filter(h => h.discipline === 'Polo');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-bold text-white">Gestión de Polo Club, Chukkers & Peticeros</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Coordinación de lotes de polo, descanso obligatorio entre chukkers para evitar fatiga extrema en galope corto y control de peticeros por palenque.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-amber-950/40 border border-amber-800/40 px-3 py-2 rounded-xl text-center">
            <span className="text-lg font-bold text-amber-400 block">{poloHorses.length}</span>
            <span className="text-[10px] text-amber-300">Yeguas de Polo Activas</span>
          </div>
          <div className="bg-slate-800 border border-slate-700 px-3 py-2 rounded-xl text-center">
            <span className="text-lg font-bold text-white block">{poloMatch.totalChukkers}</span>
            <span className="text-[10px] text-slate-400">Chukkers Hoy</span>
          </div>
        </div>
      </div>

      {/* Match Overview Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950/30 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold uppercase">
            Práctica Oficial Programada
          </span>
          <h3 className="text-lg font-bold text-white mt-1.5">{poloMatch.title}</h3>
          <p className="text-xs text-slate-300 mt-0.5">
            {poloMatch.field} · Horario: {poloMatch.time} ({poloMatch.date})
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-slate-900/80 p-3 rounded-xl border border-slate-700/60 text-xs">
          <div className="text-right">
            <span className="text-slate-400 block text-[10px]">EQUIPO NEGRO</span>
            <span className="font-bold text-white">{poloMatch.teamA}</span>
          </div>
          <span className="font-black text-amber-400 px-2">VS</span>
          <div>
            <span className="text-slate-400 block text-[10px]">EQUIPO BLANCO</span>
            <span className="font-bold text-white">{poloMatch.teamB}</span>
          </div>
        </div>
      </div>

      {/* Chukkers Interactive Table */}
      <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Activity className="w-4 h-4 text-amber-400" />
            <span>Pizarra de Chukkers & Asignación de Montas (Rotación por Palenque)</span>
          </h3>
          <span className="text-xs text-slate-400">Regla: Mínimo 1 chukker de descanso por caballo</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(chukkerNum => {
            const slotsInChukker = poloMatch.slots.filter(s => s.chukkerNumber === chukkerNum);

            return (
              <div key={chukkerNum} className="bg-slate-800/50 rounded-xl border border-slate-700/60 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                  <span className="text-sm font-bold text-amber-400">Chukker #{chukkerNum}</span>
                  <span className="text-[10px] text-slate-400 font-mono">7 min neto</span>
                </div>

                <div className="space-y-2">
                  {slotsInChukker.map((slot, idx) => (
                    <div key={idx} className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1">
                      <div className="flex justify-between items-center">
                        <strong className="text-white">{slot.horseName}</strong>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                          HCP {slot.handicap}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-300">
                        Jugador: <span className="text-white font-medium">{slot.playerName}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] text-slate-400 pt-0.5">
                        <span>Peticero: {slot.groomName}</span>
                        <span className={`font-semibold ${
                          slot.status === 'Listo' ? 'text-emerald-400' : 'text-blue-400'
                        }`}>
                          {slot.status}
                        </span>
                      </div>
                    </div>
                  ))}

                  {slotsInChukker.length === 0 && (
                    <p className="text-xs text-slate-500 italic py-2 text-center">Sin montas asignadas</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Polo Horses Active Fleet */}
      <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2">
          <Users className="w-4 h-4 text-amber-400" />
          <span>Lote de Yeguas y Caballos de Polo Registrados</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {poloHorses.map(horse => (
            <div
              key={horse.id}
              className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center space-x-3 text-xs"
            >
              <img
                src={horse.photoUrl}
                alt={horse.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <h4 className="font-bold text-white truncate">{horse.name}</h4>
                <p className="text-slate-400 text-[11px] truncate">Patrón: {horse.ownerName}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                    horse.farrier.status === 'Vencido' ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    Herraje: {horse.farrier.status}
                  </span>
                  <button
                    onClick={() => {
                      setSelectedHorseId(horse.id);
                      setActiveTab('horses');
                    }}
                    className="text-amber-400 hover:text-amber-300 text-[11px]"
                  >
                    Ficha
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
