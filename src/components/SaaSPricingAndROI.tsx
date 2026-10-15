import React, { useState } from 'react';
import {
  Check,
  Zap,
  TrendingUp,
  ShieldCheck,
  Building,
  Sparkles,
  HelpCircle,
  Calculator,
  ArrowRight
} from 'lucide-react';

export const SaaSPricingAndROI: React.FC = () => {
  const [boxesCount, setBoxesCount] = useState<number>(25);
  const [averageBoardingRate, setAverageBoardingRate] = useState<number>(550);

  // ROI calculations
  // Estimado: En un centro ecuestre típico, se pierden $60 USD por caballo al mes en extras olvidados (herrajes, suplementos, clases extras)
  const monthlyExtrasRecovered = boxesCount * 65;
  // Ahorro veterinario por prevención de herrajes a tiempo y rotación de escuela
  const veterinarySavings = Math.round(boxesCount * 35);
  // Total beneficio mensual
  const totalMonthlyBenefit = monthlyExtrasRecovered + veterinarySavings;

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 uppercase tracking-wider">
          Modelo de Negocio B2B SaaS
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Planes Diseñados para Centros Ecuestres y Clubes
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto">
          Multiplica la rentabilidad de tu centro, profesionaliza el trato con propietarios y elimina el caos de libretas y chats de WhatsApp.
        </p>
      </div>

      {/* Interactive ROI Calculator */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-amber-950/30 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center space-x-2 text-amber-400">
          <Calculator className="w-5 h-5" />
          <h3 className="text-lg font-bold text-white">Calculadora Interactiva de Retorno de Inversión (ROI)</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left: Sliders */}
          <div className="space-y-5 text-xs">
            <div>
              <div className="flex justify-between items-center mb-1 text-slate-300">
                <span className="font-semibold text-sm">Número de Boxes / Caballos en tu Centro:</span>
                <span className="text-lg font-bold text-amber-400">{boxesCount} boxes</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                step={5}
                value={boxesCount}
                onChange={(e) => setBoxesCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>5 boxes (Escuela pequeña)</span>
                <span>50 boxes (Hípico medio)</span>
                <span>100 boxes (Haras / Polo)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1 text-slate-300">
                <span className="font-semibold text-sm">Tarifa Promedio de Pensión Mensual:</span>
                <span className="text-lg font-bold text-emerald-400">${averageBoardingRate} USD</span>
              </div>
              <input
                type="range"
                min={300}
                max={1500}
                step={50}
                value={averageBoardingRate}
                onChange={(e) => setAverageBoardingRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 text-xs">
              💬 <em>"El 87% de los centros ecuestres pierden entre $50 y $100 USD al mes por caballo en consumos extras de herradores, curaciones y clases particulares no facturadas."</em>
            </div>
          </div>

          {/* Right: Output calculation */}
          <div className="bg-slate-900/90 p-6 rounded-2xl border border-amber-500/30 text-center space-y-4">
            <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Beneficio Mensual Estimado con EquiPulse</span>
            <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-300">
              +${totalMonthlyBenefit.toLocaleString()} <span className="text-sm font-semibold text-slate-400">USD/mes</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left pt-2 text-xs">
              <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                <span className="text-slate-400 block text-[11px]">Extras recuperados:</span>
                <span className="text-base font-bold text-emerald-400">+${monthlyExtrasRecovered.toLocaleString()} USD</span>
              </div>
              <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                <span className="text-slate-400 block text-[11px]">Lesiones prevenidas:</span>
                <span className="text-base font-bold text-amber-400">+${veterinarySavings.toLocaleString()} USD</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400">
              Costo del SaaS: <strong>$129 USD/mes</strong> · Retorno neto de inversión: <strong>{(totalMonthlyBenefit / 129).toFixed(1)}x al mes</strong>
            </p>
          </div>

        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        
        {/* Tier 1: Starter */}
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Club Starter</span>
            <div>
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-extrabold text-white">$49</span>
                <span className="text-xs text-slate-400">USD/mes</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Para pequeñas academias y cuadras de paso.</p>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Hasta 15 boxes o caballos</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Control de ciclo de herrador a 5 semanas</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Hoja de dietas para 2 mozos</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Exportación básica a PDF</span>
              </li>
            </ul>
          </div>

          <button className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition">
            Comenzar Prueba de 14 Días
          </button>
        </div>

        {/* Tier 2: Pro (Featured) */}
        <div className="bg-gradient-to-b from-slate-900 to-amber-950/20 rounded-3xl border-2 border-amber-500/80 p-6 space-y-5 flex flex-col justify-between relative shadow-2xl shadow-amber-500/10">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 font-black text-[10px] uppercase px-3 py-0.5 rounded-full tracking-wider">
            Más Popular
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Hípico & Academia Pro</span>
            <div>
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-extrabold text-white">$129</span>
                <span className="text-xs text-slate-400">USD/mes</span>
              </div>
              <p className="text-xs text-slate-300 mt-1">Para centros ecuestres, salto, doma y escuelas activas.</p>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-200">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Hasta 50 boxes o caballos</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span><strong>Monitor de fatiga de escuela</strong> y saltos</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span><strong>Portal VIP para propietarios</strong></span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Facturación automática con extras de herradores</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Pasarela Stripe y recordatorios WhatsApp</span>
              </li>
            </ul>
          </div>

          <button className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition shadow-lg shadow-amber-500/20">
            Elegir Plan Pro
          </button>
        </div>

        {/* Tier 3: Enterprise */}
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Polo & Haras Enterprise</span>
            <div>
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-extrabold text-white">$249</span>
                <span className="text-xs text-slate-400">USD/mes</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Para clubes de polo, criaderos y centros multi-sede.</p>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span><strong>Boxes y caballos ilimitados</strong></span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Módulo de Polo: Chukkers, hándicaps y peticeros</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Múltiples cuadras y pistas simultáneas</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Integración contable ERP y API dedicada</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Soporte telefónico prioritario 24/7</span>
              </li>
            </ul>
          </div>

          <button className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition">
            Contactar Ventas Enterprise
          </button>
        </div>

      </div>

    </div>
  );
};
