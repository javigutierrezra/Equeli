import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import {
  Hammer,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Calendar,
  DollarSign,
  Plus,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export const FarrierHealthCenter: React.FC = () => {
  const {
    horses,
    recordFarrierShoeing,
    setSelectedHorseId,
    setActiveTab
  } = useEquestrian();

  const [selectedHorseForShoeing, setSelectedHorseForShoeing] = useState<string>('');
  const [shoeingType, setShoeingType] = useState<any>('Herradura 4 patas');
  const [farrierName, setFarrierName] = useState<string>('Carlos M. Herrador');
  const [cost, setCost] = useState<number>(95);
  const [notes, setNotes] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const expiredHorses = horses.filter(h => h.farrier.status === 'Vencido');
  const warningHorses = horses.filter(h => h.farrier.status === 'Próximo a herrar');
  const okHorses = horses.filter(h => h.farrier.status === 'Al día');

  const handleQuickShoe = (horseId: string) => {
    const horse = horses.find(h => h.id === horseId);
    if (!horse) return;
    recordFarrierShoeing(horseId, horse.farrier.shoeingType, horse.farrier.cost, horse.farrier.farrierName, 'Herrado preventivo registrado');
    setSuccessMessage(`¡Herraje registrado para ${horse.name}! El contador se reinició y el monto ($${horse.farrier.cost}) fue imputado a la cuenta del propietario.`);
    setTimeout(() => setSuccessMessage(''), 6000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHorseForShoeing) return;
    const horse = horses.find(h => h.id === selectedHorseForShoeing);
    if (!horse) return;

    recordFarrierShoeing(horse.id, shoeingType, Number(cost), farrierName, notes);
    setSuccessMessage(`¡Herraje completado para ${horse.name}! Ciclo renovado a 5 semanas.`);
    setSelectedHorseForShoeing('');
    setNotes('');
    setTimeout(() => setSuccessMessage(''), 6000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Hammer className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-bold text-white">Centro de Control de Herrador & Sanidad Preventiva</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Solución al dolor #1 de las cuadras: control del ciclo de 4 a 6 semanas para evitar cojeras y lesiones en cascos, con imputación automática a la factura del propietario.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-red-950/40 border border-red-800/40 px-3 py-2 rounded-xl text-center">
            <span className="text-lg font-bold text-red-400 block">{expiredHorses.length}</span>
            <span className="text-[10px] text-red-300">Vencidos</span>
          </div>
          <div className="bg-amber-950/40 border border-amber-800/40 px-3 py-2 rounded-xl text-center">
            <span className="text-lg font-bold text-amber-400 block">{warningHorses.length}</span>
            <span className="text-[10px] text-amber-300">Por Vencer</span>
          </div>
          <div className="bg-emerald-950/40 border border-emerald-800/40 px-3 py-2 rounded-xl text-center">
            <span className="text-lg font-bold text-emerald-400 block">{okHorses.length}</span>
            <span className="text-[10px] text-emerald-300">Al Día</span>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-600/60 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-fade-in shadow-lg">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Grid: Urgencies + Quick Action Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Urgencies & Hoof Schedule */}
        <div className="lg:col-span-2 space-y-5">
          
          {/* Critical Overdue Section */}
          {expiredHorses.length > 0 && (
            <div className="bg-slate-900/90 rounded-2xl border border-red-800/40 p-5 space-y-3">
              <div className="flex items-center space-x-2 text-red-400">
                <ShieldAlert className="w-5 h-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">¡Urgente! Herrajes Vencidos (Riesgo de Lesión Articular)</h3>
              </div>

              <div className="space-y-3">
                {expiredHorses.map(horse => (
                  <div
                    key={horse.id}
                    className="p-4 rounded-xl bg-red-950/20 border border-red-800/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={horse.photoUrl}
                        alt={horse.name}
                        className="w-12 h-12 rounded-xl object-cover border border-red-700/50 flex-shrink-0"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-white text-sm">{horse.name}</h4>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-red-600 text-white font-bold">
                            {Math.abs(horse.farrier.daysRemaining)} días vencido
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-0.5">
                          {horse.farrier.shoeingType} · Herrador: {horse.farrier.farrierName} (${horse.farrier.cost} USD)
                        </p>
                        <p className="text-[11px] text-red-400 mt-0.5 italic">
                          "{horse.farrier.notes || 'Casco crecido desequilibrando aplomos.'}"
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <button
                        onClick={() => handleQuickShoe(horse.id)}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-md flex items-center space-x-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Herrar Hoy (1 Clic)</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Warning: Due in next 14 days */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Próximos en Lista de Espera (Herrar en próximos 14 días)</span>
              </h3>
              <span className="text-xs text-slate-400">{warningHorses.length} caballos</span>
            </div>

            <div className="space-y-2.5">
              {warningHorses.map(horse => (
                <div
                  key={horse.id}
                  className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={horse.photoUrl}
                      alt={horse.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white">{horse.name}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-medium">
                          en {horse.farrier.daysRemaining} días
                        </span>
                      </div>
                      <span className="text-slate-400 text-[11px]">
                        {horse.farrier.shoeingType} · Propietario: {horse.ownerName}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleQuickShoe(horse.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-700 hover:bg-emerald-600 text-white text-xs font-semibold transition"
                  >
                    Herrar ya
                  </button>
                </div>
              ))}
              {warningHorses.length === 0 && (
                <p className="text-xs text-slate-500 italic py-2">No hay herrajes pendientes a corto plazo.</p>
              )}
            </div>
          </div>

          {/* All other horses */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-3">
            <h3 className="text-sm font-bold text-white">Cascos al Día (Ciclo Óptimo)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {okHorses.map(horse => (
                <div key={horse.id} className="p-2.5 rounded-xl bg-slate-800/30 border border-slate-700/30 flex items-center justify-between text-xs">
                  <div className="truncate">
                    <span className="font-medium text-white truncate block">{horse.name}</span>
                    <span className="text-[11px] text-emerald-400">{horse.farrier.daysRemaining} días restantes</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedHorseId(horse.id);
                      setActiveTab('horses');
                    }}
                    className="text-slate-400 hover:text-white text-[11px]"
                  >
                    Ver Ficha
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: Register Form & Farrier Financial Impact */}
        <div className="space-y-5">
          
          {/* Quick Register Farrier Form */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2 mb-3">
              <Plus className="w-4 h-4 text-amber-400" />
              <span>Registrar Visita de Herrador</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Cada herraje registrado resetea la fecha y añade el importe exacto a la liquidación del propietario automáticamente.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1 font-medium">Caballo</label>
                <select
                  value={selectedHorseForShoeing}
                  onChange={(e) => {
                    setSelectedHorseForShoeing(e.target.value);
                    const h = horses.find(item => item.id === e.target.value);
                    if (h) {
                      setShoeingType(h.farrier.shoeingType);
                      setCost(h.farrier.cost);
                      setFarrierName(h.farrier.farrierName);
                    }
                  }}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500"
                  required
                >
                  <option value="">Selecciona un ejemplar...</option>
                  {horses.map(h => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.farrier.status} - {h.farrier.daysRemaining}d)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-medium">Tipo de Trabajo</label>
                <select
                  value={shoeingType}
                  onChange={(e) => setShoeingType(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                >
                  <option value="Herradura 4 patas">Herradura 4 patas ($95 USD)</option>
                  <option value="Herradura manos">Herradura manos ($80 USD)</option>
                  <option value="Ortopédica / Barra">Ortopédica / Barra ($130 USD)</option>
                  <option value="Desvasado descalzo">Desvasado descalzo ($50 USD)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Herrador</label>
                  <input
                    type="text"
                    value={farrierName}
                    onChange={(e) => setFarrierName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Costo ($ USD)</label>
                  <input
                    type="number"
                    value={cost}
                    onChange={(e) => setCost(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-medium">Notas Técnicas del Casco</label>
                <textarea
                  placeholder="ej. Aplomo corregido, clavo fino en muralla externa..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={!selectedHorseForShoeing}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold transition shadow-md"
              >
                Registrar Herrado & Cargar a Factura
              </button>
            </form>
          </div>

          {/* Educational Callout: Why EquiPulse Solves This */}
          <div className="bg-slate-800/40 border border-slate-700/60 p-4 rounded-2xl text-xs space-y-2">
            <span className="font-bold text-amber-400 block">💡 El Secreto Operativo:</span>
            <p className="text-slate-300 leading-relaxed">
              En centros ecuestres tradicionales, cuando el herrador atiende 15 caballos en un día, el encargado olvida anotar 3 o 4 facturas a los propietarios. 
              <strong> EquiPulse sincroniza la ficha clínica del caballo directamente con la cuenta mensual del dueño</strong>, garantizando 0% de pérdidas de cobro.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
