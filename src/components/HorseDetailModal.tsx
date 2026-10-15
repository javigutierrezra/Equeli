import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import {
  X,
  Hammer,
  ShieldCheck,
  Utensils,
  Activity,
  Calendar,
  User,
  Phone,
  Mail,
  DollarSign,
  Plus,
  Home,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const HorseDetailModal: React.FC = () => {
  const {
    selectedHorseId,
    setSelectedHorseId,
    horses,
    stalls,
    recordFarrierShoeing,
    addHealthRecord,
    invoices,
    setActiveTab
  } = useEquestrian();

  const [activeTab, setModalTab] = useState<'info' | 'farrier' | 'health' | 'diet'>('info');

  // Farrier form state
  const [shoeingType, setShoeingType] = useState<any>('Herradura 4 patas');
  const [farrierCost, setFarrierCost] = useState<number>(95);
  const [farrierName, setFarrierName] = useState<string>('Carlos M. Herrador');
  const [farrierNotes, setFarrierNotes] = useState<string>('');
  const [showShoeingForm, setShowShoeingForm] = useState(false);

  // Health record form state
  const [showHealthForm, setShowHealthForm] = useState(false);
  const [healthType, setHealthType] = useState<any>('Vacuna AIE');
  const [vetName, setVetName] = useState<string>('Dra. Sofía Mendoza');
  const [healthDesc, setHealthDesc] = useState<string>('');
  const [healthCost, setHealthCost] = useState<number>(60);

  if (!selectedHorseId) return null;

  const horse = horses.find(h => h.id === selectedHorseId);
  if (!horse) return null;

  const stall = stalls.find(s => s.id === horse.stallId);
  const invoice = invoices.find(inv => inv.horseName === horse.name && inv.status === 'Pendiente');

  const handleRecordShoeingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    recordFarrierShoeing(horse.id, shoeingType, Number(farrierCost), farrierName, farrierNotes);
    setShowShoeingForm(false);
    setFarrierNotes('');
  };

  const handleAddHealthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    addHealthRecord(horse.id, {
      date: today,
      type: healthType,
      veterinarian: vetName,
      description: healthDesc || `Tratamiento de ${healthType}`,
      cost: Number(healthCost)
    });
    setShowHealthForm(false);
    setHealthDesc('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header with Cover / Image */}
        <div className="relative h-56 bg-slate-950">
          <img
            src={horse.photoUrl}
            alt={horse.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

          {/* Close button */}
          <button
            onClick={() => setSelectedHorseId(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title info */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-extrabold text-xs">
                  {horse.discipline}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700">
                  {stall ? stall.code : 'Sin Box Asignado'}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-lg ${
                  horse.status === 'Activo' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {horse.status}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {horse.name}
              </h2>
              <p className="text-xs text-slate-300">
                {horse.breed} · {horse.color} · Nacido en {horse.birthYear} ({2026 - horse.birthYear} años) · {horse.gender}
              </p>
            </div>

            {!horse.isSchoolHorse && (
              <div className="bg-slate-900/90 border border-slate-700 px-3 py-1.5 rounded-xl text-right">
                <span className="text-[10px] text-slate-400 block uppercase">Pensión Base</span>
                <span className="text-base font-bold text-emerald-400">${horse.monthlyBoardingFee}/mes</span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="border-b border-slate-800 bg-slate-900/90 px-6">
          <nav className="flex space-x-4 text-xs font-semibold">
            <button
              onClick={() => setModalTab('info')}
              className={`py-3 border-b-2 transition ${
                activeTab === 'info'
                  ? 'border-amber-400 text-amber-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              General & Propietario
            </button>
            <button
              onClick={() => setModalTab('farrier')}
              className={`py-3 border-b-2 transition flex items-center space-x-1.5 ${
                activeTab === 'farrier'
                  ? 'border-amber-400 text-amber-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Hammer className="w-3.5 h-3.5" />
              <span>Ciclo de Herrador</span>
              {horse.farrier.status === 'Vencido' && (
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              )}
            </button>
            <button
              onClick={() => setModalTab('health')}
              className={`py-3 border-b-2 transition flex items-center space-x-1.5 ${
                activeTab === 'health'
                  ? 'border-amber-400 text-amber-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Plan Sanitario & Vacunas ({horse.healthRecords.length})</span>
            </button>
            <button
              onClick={() => setModalTab('diet')}
              className={`py-3 border-b-2 transition flex items-center space-x-1.5 ${
                activeTab === 'diet'
                  ? 'border-amber-400 text-amber-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Dieta para Mozos</span>
            </button>
          </nav>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">

          {/* TAB 1: INFO GENERAL & PROPIETARIO */}
          {activeTab === 'info' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Owner Info Box */}
              <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/60 space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <User className="w-4 h-4" />
                  <span>Propietario / Responsable</span>
                </h4>
                <div>
                  <h3 className="text-base font-bold text-white">{horse.ownerName}</h3>
                  <div className="mt-2 space-y-1 text-xs text-slate-300">
                    <p className="flex items-center space-x-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{horse.ownerPhone}</span>
                    </p>
                    <p className="flex items-center space-x-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>{horse.ownerEmail}</span>
                    </p>
                  </div>
                </div>

                {invoice && (
                  <div className="mt-3 p-3 rounded-xl bg-amber-950/20 border border-amber-800/30 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-amber-300 font-medium">Factura Pendiente:</span>
                      <span className="text-white font-bold">${invoice.totalAmount} USD</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Incluye box + {invoice.extraCharges.length} gastos extras registrados
                    </p>
                  </div>
                )}
              </div>

              {/* Box & Care Details */}
              <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/60 space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <Home className="w-4 h-4" />
                  <span>Alojamiento & Régimen</span>
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-700">
                    <span className="text-slate-400">Box Actual:</span>
                    <span className="font-semibold text-white">{stall ? `${stall.code} (${stall.wing})` : 'Sin Box'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-700">
                    <span className="text-slate-400">Tipo de Alojamiento:</span>
                    <span className="font-semibold text-white">{stall ? stall.type : 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-700">
                    <span className="text-slate-400">Es Caballo de Escuela:</span>
                    <span className="font-semibold text-white">{horse.isSchoolHorse ? 'Sí (Rotación diaria)' : 'No (Propiedad privada)'}</span>
                  </div>
                  {horse.isSchoolHorse && (
                    <div className="flex justify-between py-1 border-b border-slate-700">
                      <span className="text-slate-400">Nivel de Jinete:</span>
                      <span className="font-semibold text-purple-400">{horse.riderSkillLevel}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FARRIER (HERRADOR) */}
          {activeTab === 'farrier' && (
            <div className="space-y-4">
              <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                horse.farrier.status === 'Vencido'
                  ? 'bg-red-950/40 border-red-800/50'
                  : horse.farrier.status === 'Próximo a herrar'
                  ? 'bg-amber-950/30 border-amber-800/40'
                  : 'bg-emerald-950/30 border-emerald-800/40'
              }`}>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-white">Estado del Herrador: {horse.farrier.status}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      horse.farrier.daysRemaining < 0 ? 'bg-red-500 text-white' : 'bg-slate-800 text-amber-300'
                    }`}>
                      {horse.farrier.daysRemaining < 0
                        ? `${Math.abs(horse.farrier.daysRemaining)} días de retraso`
                        : `${horse.farrier.daysRemaining} días restantes`}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Último herrado el <strong>{horse.farrier.lastShoeingDate}</strong> por <strong>{horse.farrier.farrierName}</strong> · Ciclo programado: {horse.farrier.cycleWeeks} semanas
                  </p>
                </div>

                <button
                  onClick={() => setShowShoeingForm(!showShoeingForm)}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center space-x-1.5 flex-shrink-0"
                >
                  <Hammer className="w-4 h-4" />
                  <span>{showShoeingForm ? 'Cerrar Registro' : 'Registrar Nuevo Herrado'}</span>
                </button>
              </div>

              {/* Form to record new farrier shoeing */}
              {showShoeingForm && (
                <form onSubmit={handleRecordShoeingSubmit} className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700 space-y-3">
                  <h4 className="text-xs font-bold text-amber-400 uppercase">Nuevo Servicio de Herrador (Reinicia ciclo y carga a factura)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Tipo de Herraje</label>
                      <select
                        value={shoeingType}
                        onChange={(e) => setShoeingType(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                      >
                        <option value="Herradura 4 patas">Herradura 4 patas</option>
                        <option value="Herradura manos">Herradura manos</option>
                        <option value="Ortopédica / Barra">Ortopédica / Barra</option>
                        <option value="Desvasado descalzo">Desvasado descalzo</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Herrador</label>
                      <input
                        type="text"
                        value={farrierName}
                        onChange={(e) => setFarrierName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Costo (USD)</label>
                      <input
                        type="number"
                        value={farrierCost}
                        onChange={(e) => setFarrierCost(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 text-xs">Observaciones Técnicas del Casco</label>
                    <input
                      type="text"
                      placeholder="ej. Plantillas de silicona en manos, aplomo corregido..."
                      value={farrierNotes}
                      onChange={(e) => setFarrierNotes(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white"
                    />
                  </div>
                  <div className="flex justify-end space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowShoeingForm(false)}
                      className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition"
                    >
                      Guardar Herrado & Facturar
                    </button>
                  </div>
                </form>
              )}

              {/* Current Farrier Notes */}
              <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 text-xs">
                <span className="font-semibold text-slate-400 block mb-1">Historial & Notas Técnicas:</span>
                <p className="text-slate-200">{horse.farrier.notes || 'Sin observaciones registradas.'}</p>
                <div className="mt-2 text-[11px] text-slate-500">
                  Tipo: {horse.farrier.shoeingType} · Tarifa regular: ${horse.farrier.cost} USD
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: HEALTH RECORDS */}
          {activeTab === 'health' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Historial Clínico & Sanidad</h4>
                <button
                  onClick={() => setShowHealthForm(!showHealthForm)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Añadir Registro Veterinario</span>
                </button>
              </div>

              {showHealthForm && (
                <form onSubmit={handleAddHealthSubmit} className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Tipo de Intervención</label>
                      <select
                        value={healthType}
                        onChange={(e) => setHealthType(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                      >
                        <option value="Vacuna AIE">Vacuna AIE (Coggins)</option>
                        <option value="Influenza / Tétanos">Influenza / Tétanos</option>
                        <option value="Desparasitación">Desparasitación</option>
                        <option value="Revisión Veterinaria">Revisión Veterinaria</option>
                        <option value="Fisioterapia">Fisioterapia</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Veterinario</label>
                      <input
                        type="text"
                        value={vetName}
                        onChange={(e) => setVetName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Costo (USD)</label>
                      <input
                        type="number"
                        value={healthCost}
                        onChange={(e) => setHealthCost(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 text-xs">Diagnóstico o Descripción</label>
                    <input
                      type="text"
                      placeholder="ej. Test de Coggins oficial negativo para SENASA / Guía de traslado"
                      value={healthDesc}
                      onChange={(e) => setHealthDesc(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white"
                    />
                  </div>
                  <div className="flex justify-end space-x-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowHealthForm(false)}
                      className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition"
                    >
                      Guardar en Ficha
                    </button>
                  </div>
                </form>
              )}

              {/* Health Records List */}
              <div className="space-y-2">
                {horse.healthRecords.map(rec => (
                  <div key={rec.id} className="p-3 bg-slate-800/40 rounded-xl border border-slate-700/60 flex items-start justify-between text-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-amber-300">{rec.type}</span>
                        <span className="text-slate-500">· {rec.date}</span>
                        <span className="text-slate-400">por {rec.veterinarian}</span>
                      </div>
                      <p className="text-slate-300 mt-1">{rec.description}</p>
                    </div>
                    <span className="font-bold text-emerald-400">${rec.cost} USD</span>
                  </div>
                ))}
                {horse.healthRecords.length === 0 && (
                  <p className="text-xs text-slate-500 italic text-center py-4">No hay intervenciones clínicas registradas.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: DIET FOR GROOMS */}
          {activeTab === 'diet' && (
            <div className="space-y-4">
              <div className="bg-amber-950/20 border border-amber-800/40 p-3.5 rounded-xl text-xs text-amber-300">
                ⚠️ <strong>Protocolo de Cuadra:</strong> Los mozos y peticeros deben respetar estrictamente los horarios y medidas prescritas para evitar cólicos.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700 space-y-1">
                  <span className="font-bold text-amber-400 block">🌅 Mañana (07:00 AM)</span>
                  <p className="text-white text-sm font-medium">{horse.diet.morning}</p>
                </div>
                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700 space-y-1">
                  <span className="font-bold text-amber-400 block">☀️ Mediodía (13:00 PM)</span>
                  <p className="text-white text-sm font-medium">{horse.diet.afternoon}</p>
                </div>
                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700 space-y-1">
                  <span className="font-bold text-amber-400 block">🌙 Noche (19:00 PM)</span>
                  <p className="text-white text-sm font-medium">{horse.diet.night}</p>
                </div>
              </div>

              {horse.diet.specialNotes && (
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700 text-xs">
                  <span className="font-bold text-slate-300 block mb-1">Notas Nutricionales Especiales:</span>
                  <p className="text-slate-400">{horse.diet.specialNotes}</p>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-between items-center text-xs">
          <span className="text-slate-500">ID: {horse.id}</span>
          <button
            onClick={() => setSelectedHorseId(null)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition"
          >
            Cerrar Ficha
          </button>
        </div>

      </div>
    </div>
  );
};
