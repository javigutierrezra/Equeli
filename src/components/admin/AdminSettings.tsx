import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  Save,
  CheckCircle2,
  ShieldCheck,
  Scale,
  CreditCard,
  Users,
  Sparkles,
  MessageSquare,
  Info,
  CheckCircle
} from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const {
    clubSettings,
    updateClubSettings,
    activeStudentsCount,
    inactiveStudentsCount,
    currentPlanInfo,
    activeStudentsLimit,
    capacityPercentage,
    switchSubscriptionPlan
  } = useEqueli();

  const [clubName, setClubName] = useState(clubSettings.clubName);
  const [location, setLocation] = useState(clubSettings.location);
  const [phone, setPhone] = useState(clubSettings.phone);
  const [email, setEmail] = useState(clubSettings.email);
  const [cuit, setCuit] = useState(clubSettings.cuitOrTaxId);
  const [totalCapacity, setTotalCapacity] = useState(clubSettings.totalStallsCapacity);
  const [defaultRate, setDefaultRate] = useState(clubSettings.defaultBoardingRate);

  // Business rules states
  const [cancellationHours, setCancellationHours] = useState(clubSettings.rules?.cancellationDeadlineHours || 24);
  const [chargeLateCancellation, setChargeLateCancellation] = useState(clubSettings.rules?.chargeLateCancellation ?? true);
  const [chargeNoShow, setChargeNoShow] = useState(clubSettings.rules?.chargeNoShow ?? true);
  const [allowOverdraft, setAllowOverdraft] = useState(clubSettings.rules?.allowOverdraftSessions ?? false);
  const [bankInstructions, setBankInstructions] = useState(
    clubSettings.rules?.bankPaymentInstructions ||
    'Banco Santander Río · CBU: 0720112320000004561234 · Alias: EQUELI.HERRADURA.BSAS · CUIT: 30-71458922-9'
  );
  const [currencySymbol, setCurrencySymbol] = useState(clubSettings.rules?.currencySymbol || '$');

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [planFeedback, setPlanFeedback] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateClubSettings({
      ...clubSettings,
      clubName,
      location,
      phone,
      email,
      cuitOrTaxId: cuit,
      totalStallsCapacity: Number(totalCapacity),
      defaultBoardingRate: Number(defaultRate),
      rules: {
        cancellationDeadlineHours: Number(cancellationHours),
        chargeLateCancellation,
        chargeNoShow,
        allowOverdraftSessions: allowOverdraft,
        bankPaymentInstructions: bankInstructions,
        currencySymbol
      }
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  const handleSwitchPlan = (planId: 'esencial' | 'plus') => {
    switchSubscriptionPlan(planId);
    setPlanFeedback(`Plan comercial cambiado a ${planId === 'esencial' ? 'Equeli Esencial (30 alumnos)' : 'Equeli Plus (100 alumnos)'}.`);
    setTimeout(() => setPlanFeedback(''), 4000);
  };

  const handleWhatsAppCustom = () => {
    const text = encodeURIComponent(
      `Hola, me comunico desde la plataforma Equeli (${clubName}). Nos interesa solicitar una ampliación de capacidad o consultar un plan a medida (+100 alumnos activos).`
    );
    window.open(`https://wa.me/56968449779?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] flex items-center space-x-2">
            <span>⚙️ Configuración del Centro Ecuestre</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-1">
            Planes y capacidad comercial, políticas de clases, penalizaciones por inasistencia y datos bancarios para WhatsApp.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] font-bold text-xs flex items-center space-x-1.5 self-start md:self-auto">
          <ShieldCheck className="w-4 h-4 text-[#1e5631]" />
          <span>Equeli SaaS Chile</span>
        </div>
      </div>

      {/* Plan y Capacidad del Centro Ecuestre */}
      <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 sm:p-8 space-y-5 shadow-sm text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#f0e8dc] pb-3 gap-2">
          <h3 className="text-sm font-black text-[#2c1a0e] flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#1e5631]" />
            <span>Modelo Comercial y Plan Activo del Centro</span>
          </h3>
          <span className="text-[11px] text-[#7a5c43]">
            Diferenciación exclusiva por capacidad de alumnos activos
          </span>
        </div>

        {planFeedback && (
          <div className="p-3.5 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
            <CheckCircle className="w-4 h-4 shrink-0 text-[#1e5631]" />
            <span>{planFeedback}</span>
          </div>
        )}

        {/* Plan Cards Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Esencial */}
          <div className={`p-5 rounded-2xl border space-y-3 transition relative ${
            currentPlanInfo.id === 'esencial'
              ? 'border-2 border-[#1e5631] bg-[#faf8f5] shadow-xs'
              : 'border-[#e8ded3] bg-white opacity-85 hover:opacity-100'
          }`}>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-black text-sm text-[#2c1a0e]">Equeli Esencial</h4>
                <span className="text-[11px] text-[#7a5c43]">Hasta 30 alumnos activos</span>
              </div>
              {currentPlanInfo.id === 'esencial' && (
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#1e5631] text-white">
                  Plan Actual
                </span>
              )}
            </div>

            <div className="text-2xl font-black text-[#1e5631]">
              $15.000 <span className="text-xs font-normal text-[#7a5c43]">CLP / mes</span>
            </div>

            <p className="text-[11px] text-[#5a3e2b] leading-relaxed">
              Incluye el <strong>100% de las herramientas</strong>: clases, asistencias, bonos, calendario del profesor, pagos y recordatorios por WhatsApp.
            </p>

            {currentPlanInfo.id !== 'esencial' && (
              <button
                type="button"
                onClick={() => handleSwitchPlan('esencial')}
                className="w-full py-2 px-3 rounded-xl bg-[#ede5d8] hover:bg-[#dfd4c3] text-[#4a2e19] font-black text-xs transition"
              >
                Cambiar a Plan Esencial (Demo)
              </button>
            )}
          </div>

          {/* Plus */}
          <div className={`p-5 rounded-2xl border space-y-3 transition relative ${
            currentPlanInfo.id === 'plus'
              ? 'border-2 border-[#1e5631] bg-[#faf8f5] shadow-xs'
              : 'border-[#e8ded3] bg-white opacity-85 hover:opacity-100'
          }`}>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-black text-sm text-[#2c1a0e]">Equeli Plus</h4>
                <span className="text-[11px] text-[#7a5c43]">Hasta 100 alumnos activos</span>
              </div>
              {currentPlanInfo.id === 'plus' && (
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#1e5631] text-white">
                  Plan Actual
                </span>
              )}
            </div>

            <div className="text-2xl font-black text-[#1e5631]">
              $30.000 <span className="text-xs font-normal text-[#7a5c43]">CLP / mes</span>
            </div>

            <p className="text-[11px] text-[#5a3e2b] leading-relaxed">
              Mismas herramientas completas con capacidad ampliada hasta 100 alumnos activos y soporte prioritario.
            </p>

            {currentPlanInfo.id !== 'plus' ? (
              <button
                type="button"
                onClick={() => handleSwitchPlan('plus')}
                className="w-full py-2 px-3 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-xs"
              >
                Cambiar a Plan Plus (Demo)
              </button>
            ) : (
              <div className="text-center py-2 text-xs font-bold text-[#1e5631]">
                ✓ Plan Plus activo en el centro
              </div>
            )}
          </div>
        </div>

        {/* Capacity Tracking Bar */}
        <div className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-[#2c1a0e] flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-[#1e5631]" />
              <span>Ocupación de Capacidad Activa:</span>
            </span>
            <strong className="text-[#1e5631] font-black">
              {activeStudentsCount} de {activeStudentsLimit} alumnos activos ({capacityPercentage}%)
            </strong>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#ede5d8] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1e5631] transition-all duration-500"
              style={{ width: `${Math.min(100, capacityPercentage)}%` }}
            />
          </div>
          <p className="text-[11px] text-[#7a5c43] leading-relaxed">
            *Tienes <strong>{inactiveStudentsCount} alumnos inactivos</strong> archivados con su historial íntegro sin costo ni consumo de cupo activo. Los límites son configuraciones comerciales iniciales sujetas a confirmación.
          </p>
        </div>

        {/* WhatsApp Custom Plan Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-[#d8c7b3]">
          <div>
            <strong className="text-xs text-[#2c1a0e] block font-bold">¿Requieres capacidad para más de 100 alumnos o un plan a medida?</strong>
            <span className="text-[11px] text-[#7a5c43]">Coordinamos cotizaciones personalizadas directamente vía WhatsApp (+56 9 6844 9779).</span>
          </div>
          <button
            type="button"
            onClick={handleWhatsAppCustom}
            className="px-4 py-2 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs shrink-0 flex items-center space-x-1.5 shadow-xs"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Consultar por WhatsApp</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#1e5631]" />
          <span>¡Reglas del club y configuración guardadas correctamente!</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-[#e8ded3] p-6 sm:p-8 space-y-6 shadow-sm text-xs">
        
        {/* Section 1: Business Rules (Fase 2 & 3) */}
        <div className="space-y-4">
          <h3 className="text-sm font-black text-[#2c1a0e] border-b border-[#f0e8dc] pb-2 flex items-center space-x-2">
            <Scale className="w-4 h-4 text-[#1e5631]" />
            <span>Políticas de Clases, Cancelaciones e Inasistencias</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Límite de Tiempo para Cancelar sin Cargo (Horas antes)</label>
              <input
                type="number"
                min={1}
                max={72}
                value={cancellationHours}
                onChange={(e) => setCancellationHours(Number(e.target.value))}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                required
              />
              <span className="text-[11px] text-[#7a5c43] mt-1 block">
                Si el alumno cancela con menos de {cancellationHours}h de antelación se considera cancelación tardía.
              </span>
            </div>

            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Símbolo de Moneda</label>
              <select
                value={currencySymbol}
                onChange={(e) => setCurrencySymbol(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e]"
              >
                <option value="$">Peso Chileno ($ CLP)</option>
                <option value="€">Euro (€)</option>
                <option value="USD ">Dólar (USD)</option>
              </select>
            </div>
          </div>

          <div className="space-y-3 p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3]">
            <div className="flex items-center space-x-2.5">
              <input
                type="checkbox"
                id="chargeLate"
                checked={chargeLateCancellation}
                onChange={(e) => setChargeLateCancellation(e.target.checked)}
                className="w-4 h-4 rounded text-[#1e5631] focus:ring-[#1e5631]"
              />
              <label htmlFor="chargeLate" className="text-xs font-bold text-[#2c1a0e] cursor-pointer">
                Descontar sesión de bono en cancelaciones tardías (&lt; {cancellationHours}h)
              </label>
            </div>

            <div className="flex items-center space-x-2.5">
              <input
                type="checkbox"
                id="chargeNoShow"
                checked={chargeNoShow}
                onChange={(e) => setChargeNoShow(e.target.checked)}
                className="w-4 h-4 rounded text-[#1e5631] focus:ring-[#1e5631]"
              />
              <label htmlFor="chargeNoShow" className="text-xs font-bold text-[#2c1a0e] cursor-pointer">
                Descontar sesión de bono automáticamente en inasistencias injustificadas (No-Show)
              </label>
            </div>

            <div className="flex items-center space-x-2.5">
              <input
                type="checkbox"
                id="allowOverdraft"
                checked={allowOverdraft}
                onChange={(e) => setAllowOverdraft(e.target.checked)}
                className="w-4 h-4 rounded text-[#1e5631] focus:ring-[#1e5631]"
              />
              <label htmlFor="allowOverdraft" className="text-xs font-bold text-[#2c1a0e] cursor-pointer">
                Permitir reservar turno temporalmente si el alumno tiene 0 sesiones activas (saldo negativo alertado)
              </label>
            </div>
          </div>
        </div>

        {/* Section 2: WhatsApp Banking Instructions (Fase 4) */}
        <div className="space-y-4 pt-4 border-t border-[#f0e8dc]">
          <h3 className="text-sm font-black text-[#2c1a0e] border-b border-[#f0e8dc] pb-2 flex items-center space-x-2">
            <CreditCard className="w-4 h-4 text-[#1e5631]" />
            <span>Datos Bancarios e Instrucciones para Recordatorios WhatsApp</span>
          </h3>

          <div>
            <label className="text-[#2c1a0e] block mb-1 font-bold">
              Instrucciones de Pago que se insertan automáticamente en el mensaje de cobranza
            </label>
            <textarea
              rows={3}
              value={bankInstructions}
              onChange={(e) => setBankInstructions(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] font-mono text-xs focus:outline-none focus:border-[#1e5631]"
              placeholder="ej: Banco de Chile · Cuenta Corriente: 00-123456-78 · RUT: 76.123.456-7 · Email: pagos@centroecuestre.cl"
              required
            />
          </div>
        </div>

        {/* Section 3: General Info */}
        <div className="space-y-4 pt-4 border-t border-[#f0e8dc]">
          <h3 className="text-sm font-black text-[#2c1a0e] border-b border-[#f0e8dc] pb-2">
            Información Institucional del Club
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Nombre Oficial del Club / Haras</label>
              <input
                type="text"
                value={clubName}
                onChange={(e) => setClubName(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                required
              />
            </div>
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Identificación Fiscal / RUT</label>
              <input
                type="text"
                value={cuit}
                onChange={(e) => setCuit(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] font-mono focus:outline-none focus:border-[#1e5631]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Dirección / Ubicación</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Teléfono de Contacto</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Correo Electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Physical capacity & rates */}
        <div className="space-y-4 pt-4 border-t border-[#f0e8dc]">
          <h3 className="text-sm font-black text-[#2c1a0e] border-b border-[#f0e8dc] pb-2">
            Capacidad Instalada & Tarifas
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Capacidad Total de Boxes Instalados</label>
              <input
                type="number"
                value={totalCapacity}
                onChange={(e) => setTotalCapacity(Number(e.target.value))}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
              <span className="text-[11px] text-[#7a5c43] mt-1 block">Utilizado para calcular el % de ocupación de pesebreras</span>
            </div>

            <div>
              <label className="text-[#2c1a0e] block mb-1 font-bold">Tarifa Base de Pensión Mensual ({currencySymbol})</label>
              <input
                type="number"
                value={defaultRate}
                onChange={(e) => setDefaultRate(Number(e.target.value))}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-[#f0e8dc] flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs sm:text-sm shadow-md shadow-[#1e5631]/20 transition flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Guardar Configuración y Políticas</span>
          </button>
        </div>

      </form>

    </div>
  );
};
