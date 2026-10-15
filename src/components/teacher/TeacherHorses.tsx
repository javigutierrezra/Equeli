import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { ShieldCheck } from 'lucide-react';

export const TeacherHorses: React.FC = () => {
  const { horses } = useEqueli();

  const schoolHorses = horses.filter(h => h.ownerType === 'Propio Escuela');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] flex items-center space-x-2">
            <span>🐎 Monitor de Caballos de Escuela & Carga de Trabajo</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-1">
            Protocolo de Bienestar Animal: Controla los minutos de pista y saltos de cada ejemplar para evitar cojeras y lesiones en la tanda.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-[#ede3d5] border border-[#d8c7b3] text-[#54331c] font-black text-xs flex items-center space-x-1.5">
          <ShieldCheck className="w-4 h-4 text-[#1e5631]" />
          <span>Regla de Pista: Máx. 120 min/día</span>
        </div>
      </div>

      {/* Grid of School Horses */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {schoolHorses.map(horse => {
          const mins = horse.currentDailyMinutes || 0;
          const maxMins = horse.maxDailyMinutes || 120;
          const pct = Math.round((mins / maxMins) * 100);
          const isOver = pct >= 90;
          const isMid = pct >= 60 && pct < 90;

          return (
            <div
              key={horse.id}
              className={`bg-white rounded-3xl border p-5 space-y-4 shadow-xs transition flex flex-col justify-between ${
                isOver ? 'border-red-400' : isMid ? 'border-[#fae2b1]' : 'border-[#e8ded3]'
              }`}
            >
              <div className="space-y-3">
                {/* Photo & Badges */}
                <div className="relative h-36 rounded-2xl overflow-hidden bg-[#faf7f2] border border-[#e8ded3]">
                  <img src={horse.photoUrl} alt={horse.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isOver
                        ? 'bg-red-700 text-white'
                        : isMid
                        ? 'bg-[#fdf0d5] text-[#8a5300] border border-[#fae2b1]'
                        : 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                    }`}>
                      {isOver ? 'Descanso Requerido' : isMid ? 'Carga Moderada' : 'Apto para Clases'}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-black text-[#2c1a0e] text-base">{horse.name}</h3>
                  <span className="text-xs text-[#7a5c43] block">{horse.breed} · Box {horse.stallNumber}</span>
                </div>

                {/* Fatigue Progress Bars */}
                <div className="space-y-2 text-xs bg-[#faf7f2] p-3 rounded-2xl border border-[#e8ded3]">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-[#7a5c43]">Minutos en pista hoy:</span>
                      <strong className={isOver ? 'text-red-700 font-black' : 'text-[#2c1a0e]'}>
                        {mins} / {maxMins} min ({pct}%)
                      </strong>
                    </div>
                    <div className="w-full bg-[#ede5d8] rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          isOver ? 'bg-red-600' : isMid ? 'bg-[#8a5300]' : 'bg-[#1e5631]'
                        }`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-[#7a5c43]">Saltos acumulados:</span>
                      <strong className="text-[#54331c]">
                        {horse.currentDailyJumps || 0} / {horse.maxDailyJumps || 40} saltos
                      </strong>
                    </div>
                    <div className="w-full bg-[#ede5d8] rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-[#54331c] h-1.5 rounded-full"
                        style={{ width: `${Math.min(Math.round(((horse.currentDailyJumps || 0) / (horse.maxDailyJumps || 40)) * 100), 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Diet and notes */}
                <div className="bg-[#fbf9f4] p-2.5 rounded-xl border border-[#ebdccb] text-[11px] text-[#5a3e2b]">
                  <span className="font-bold text-[#7a481f] block mb-0.5">🌾 Indicación de Cuadra:</span>
                  <p className="line-clamp-2">{horse.specialDiet}</p>
                </div>
              </div>

              {/* Status footer */}
              <div className="pt-2 text-[11px] text-[#7a5c43] flex items-center justify-between border-t border-[#f0e8dc]">
                <span>Herraje: {horse.farrierStatus}</span>
                <span className={horse.status === 'Apto' ? 'text-[#1e5631] font-bold' : 'text-[#8a5300]'}>
                  ● {horse.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
