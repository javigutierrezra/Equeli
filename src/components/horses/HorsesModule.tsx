import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { useHorses } from '../../hooks/useEqueliData';
import { HorseStatus } from '../../types/v2';
import { Plus, Shield, X } from 'lucide-react';

export const HorsesModule: React.FC = () => {
  const { activeClub } = useAuth();
  const qc = useQueryClient();
  const { data: horses = [], isLoading } = useHorses();

  const [showNew, setShowNew] = useState(false);
  const [name, setName] = useState('');
  const [age, setAge] = useState('8');
  const [level, setLevel] = useState('Todos los niveles');
  const [maxMin, setMaxMin] = useState('120');
  const [observations, setObservations] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClub || !name.trim()) return;
    await supabase.from('horses').insert({
      club_id: activeClub.id,
      name: name.trim(),
      age: Number(age) || null,
      recommended_level: level,
      max_daily_minutes: Number(maxMin) || 120,
      observations: observations.trim() || null,
      status: 'fit',
    });
    qc.invalidateQueries({ queryKey: ['horses', activeClub.id] });
    setName('');
    setObservations('');
    setShowNew(false);
  };

  const handleStatusChange = async (horseId: string, status: HorseStatus) => {
    await supabase.from('horses').update({ status }).eq('id', horseId);
    qc.invalidateQueries({ queryKey: ['horses', activeClub?.id] });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-[#252020]">Caballos (Privado)</h2>
        <button
          type="button"
          onClick={() => setShowNew(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#650D1B] text-white text-xs font-bold"
        >
          <Plus className="w-4 h-4" /> Nuevo Caballo
        </button>
      </div>

      {isLoading ? (
        <div className="p-6 text-center text-sm text-[#7a5c43]">Cargando caballos...</div>
      ) : horses.length === 0 ? (
        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-8 text-center text-sm text-[#7a5c43]">
          Registra los caballos de tu escuela para asignarlos a clases y controlar su carga diaria.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {horses.map((h) => (
            <div key={h.id} className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#FAF8F4] border border-[#E9E0D5] flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[#650D1B]" />
                  </div>
                  <div>
                    <div className="font-extrabold text-sm text-[#252020]">{h.name}</div>
                    <div className="text-xs text-[#7a5c43]">
                      {h.age ? `${h.age} años · ` : ''}
                      {h.recommended_level}
                    </div>
                  </div>
                </div>
                <select
                  value={h.status}
                  onChange={(e) => handleStatusChange(h.id, e.target.value as HorseStatus)}
                  className="text-xs font-bold px-2.5 py-1 rounded-xl border border-[#E9E0D5] bg-[#FAF8F4]"
                >
                  <option value="fit">Apto</option>
                  <option value="rest">Descanso</option>
                  <option value="vet">Enfermería</option>
                </select>
              </div>
              <div className="text-xs text-[#5a3e2b]">
                Carga máxima diaria: <span className="font-bold">{h.max_daily_minutes} min</span>
              </div>
              {h.observations && <p className="text-xs text-[#7a5c43]">{h.observations}</p>}
            </div>
          ))}
        </div>
      )}

      {showNew && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="bg-white rounded-3xl p-5 w-full max-w-md space-y-3.5 border border-[#E9E0D5]">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#252020]">Agregar Caballo</h3>
              <button type="button" onClick={() => setShowNew(false)}>
                <X className="w-5 h-5 text-[#7a5c43]" />
              </button>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-bold">Nombre</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold">Edad</span>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold">Máx. min/día</span>
                <input
                  type="number"
                  value={maxMin}
                  onChange={(e) => setMaxMin(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-bold">Nivel recomendado</span>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              >
                <option>Todos los niveles</option>
                <option>Iniciación</option>
                <option>Intermedio</option>
                <option>Avanzado</option>
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-bold">Observaciones</span>
              <textarea
                rows={2}
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
            </label>
            <button type="submit" className="w-full py-3 rounded-2xl bg-[#650D1B] text-white font-bold text-sm">
              Guardar Caballo
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
