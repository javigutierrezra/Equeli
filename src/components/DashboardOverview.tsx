import React from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import {
  Home,
  Hammer,
  GraduationCap,
  DollarSign,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldAlert,
  Zap,
  Activity,
  User,
  HeartHandshake,
  Compass
} from 'lucide-react';

export const DashboardOverview: React.FC = () => {
  const {
    horses,
    stalls,
    lessons,
    invoices,
    groomTasks,
    setActiveTab,
    setCurrentRole,
    setSelectedHorseId
  } = useEquestrian();

  // Metrics
  const totalStalls = stalls.length;
  const occupiedStalls = stalls.filter(s => s.status === 'Ocupado').length;
  const availableStalls = stalls.filter(s => s.status === 'Disponible').length;
  const maintenanceStalls = stalls.filter(s => s.status === 'Mantenimiento' || s.status === 'Aislamiento').length;
  const occupancyPercent = Math.round((occupiedStalls / totalStalls) * 100);

  const expiredFarriers = horses.filter(h => h.farrier.status === 'Vencido');
  const warningFarriers = horses.filter(h => h.farrier.status === 'Próximo a herrar');

  const schoolHorses = horses.filter(h => h.isSchoolHorse);
  const schoolFatigueOverload = schoolHorses.filter(h => (h.currentDailyMinutes || 0) >= (h.maxDailyMinutes || 120) * 0.9);

  const pendingInvoices = invoices.filter(inv => inv.status === 'Pendiente');
  const totalBilled = invoices.reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalPending = pendingInvoices.reduce((acc, inv) => acc + inv.totalAmount, 0);

  const pendingTasks = groomTasks.filter(t => !t.completed);

  return (
    <div className="space-y-8">
      
      {/* Friendly Welcome & Guided Tour Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-amber-950/40 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
              <span>🏰 Centro Ecuestre La Herradura & Haras San Jorge</span>
              <span>·</span>
              <span className="text-emerald-400">En Vivo</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Panel de Administración General
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Aquí tienes el control de todo el centro: ocupación de boxes, cobranzas mensuales, ciclo preventivo de herrajes a 5 semanas y bienestar de los caballos de escuela.
            </p>
          </div>

          {/* Quick Role Jump */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setCurrentRole('teacher');
                setActiveTab('teacher-portal');
              }}
              className="px-4 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-900/40 transition flex items-center space-x-2"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Abrir Modo Profesor →</span>
            </button>
            <button
              onClick={() => setActiveTab('farrier-health')}
              className="px-4 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 transition flex items-center space-x-2"
            >
              <Hammer className="w-4 h-4" />
              <span>Gestionar Herradores</span>
            </button>
          </div>
        </div>
      </div>

      {/* "¿Qué deseas hacer hoy?" - Friendly Action Grid */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider flex items-center space-x-1.5">
          <Compass className="w-4 h-4 text-amber-400" />
          <span>Acciones Frecuentes en 1 Clic</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Action 1: Boxes */}
          <div
            onClick={() => setActiveTab('stalls')}
            className="bg-slate-900/90 hover:bg-slate-850 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 cursor-pointer transition shadow-md group flex items-start space-x-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold text-lg flex-shrink-0 group-hover:scale-110 transition">
              🏠
            </div>
            <div>
              <h4 className="font-bold text-white text-sm group-hover:text-amber-400 transition">
                Boxes & Cuadras
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {availableStalls} libres de {totalStalls}. Asigna pensionados en 1 clic.
              </p>
            </div>
          </div>

          {/* Action 2: Herrador */}
          <div
            onClick={() => setActiveTab('farrier-health')}
            className="bg-slate-900/90 hover:bg-slate-850 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 cursor-pointer transition shadow-md group flex items-start space-x-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold text-lg flex-shrink-0 group-hover:scale-110 transition">
              🔨
            </div>
            <div>
              <h4 className="font-bold text-white text-sm group-hover:text-amber-400 transition">
                Citas de Herrador
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {expiredFarriers.length} vencidos. Renueva ciclos y cobra a dueños.
              </p>
            </div>
          </div>

          {/* Action 3: Clases y Profesor */}
          <div
            onClick={() => {
              setCurrentRole('teacher');
              setActiveTab('teacher-portal');
            }}
            className="bg-slate-900/90 hover:bg-slate-850 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 cursor-pointer transition shadow-md group flex items-start space-x-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center font-bold text-lg flex-shrink-0 group-hover:scale-110 transition">
              🎓
            </div>
            <div>
              <h4 className="font-bold text-white text-sm group-hover:text-amber-400 transition">
                Portal de Profesores
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {lessons.length} clases hoy. Evalúa alumnos y cuida los caballos.
              </p>
            </div>
          </div>

          {/* Action 4: Facturación */}
          <div
            onClick={() => setActiveTab('billing')}
            className="bg-slate-900/90 hover:bg-slate-850 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 cursor-pointer transition shadow-md group flex items-start space-x-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-lg flex-shrink-0 group-hover:scale-110 transition">
              💳
            </div>
            <div>
              <h4 className="font-bold text-white text-sm group-hover:text-amber-400 transition">
                Cobros & Liquidaciones
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                ${totalPending} USD por cobrar. Genera recibos y cobra en línea.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Boxes */}
        <div
          onClick={() => setActiveTab('stalls')}
          className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 hover:border-slate-700 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ocupación de Boxes</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition">
              <Home className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{occupancyPercent}%</span>
            <span className="text-xs text-slate-400">({occupiedStalls} de {totalStalls} ocupados)</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 mt-3 overflow-hidden">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${occupancyPercent}%` }}
            ></div>
          </div>
          <div className="mt-3 flex justify-between text-[11px]">
            <span className="text-emerald-400 font-semibold">{availableStalls} libres</span>
            <span className="text-amber-400">{maintenanceStalls} limpieza</span>
          </div>
        </div>

        {/* KPI 2: Farrier */}
        <div
          onClick={() => setActiveTab('farrier-health')}
          className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 hover:border-slate-700 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ciclo de Herrador</span>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-110 transition ${
              expiredFarriers.length > 0
                ? 'bg-red-500/10 border border-red-500/20 text-red-400'
                : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
            }`}>
              <Hammer className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{horses.length - expiredFarriers.length}</span>
            <span className="text-xs text-slate-400">al día</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 mt-3 overflow-hidden flex">
            <div
              className="bg-emerald-500 h-2"
              style={{ width: `${((horses.length - expiredFarriers.length - warningFarriers.length) / horses.length) * 100}%` }}
            ></div>
            <div
              className="bg-amber-500 h-2"
              style={{ width: `${(warningFarriers.length / horses.length) * 100}%` }}
            ></div>
            <div
              className="bg-red-500 h-2"
              style={{ width: `${(expiredFarriers.length / horses.length) * 100}%` }}
            ></div>
          </div>
          <div className="mt-3 flex justify-between text-[11px]">
            <span className="text-amber-400 font-semibold">{warningFarriers.length} por herrar</span>
            <span className="text-red-400 font-bold">{expiredFarriers.length} vencidos</span>
          </div>
        </div>

        {/* KPI 3: School Fatigue */}
        <div
          onClick={() => setActiveTab('school')}
          className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 hover:border-slate-700 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Escuela & Fatiga</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{schoolHorses.length}</span>
            <span className="text-xs text-slate-400">caballos activos</span>
          </div>
          <div className="mt-3 flex items-center space-x-2 text-xs">
            <Activity className="w-4 h-4 text-purple-400" />
            <span className="text-slate-300">{lessons.length} clases programadas</span>
          </div>
          <div className="mt-3 flex justify-between text-[11px] text-slate-400">
            <span className={schoolFatigueOverload.length > 0 ? 'text-amber-400 font-semibold' : 'text-emerald-400'}>
              {schoolFatigueOverload.length > 0 ? `${schoolFatigueOverload.length} en límite de fatiga` : 'Carga de trabajo óptima'}
            </span>
          </div>
        </div>

        {/* KPI 4: Billing */}
        <div
          onClick={() => setActiveTab('billing')}
          className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 hover:border-slate-700 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Facturación Mensual</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">${totalBilled.toLocaleString()}</span>
            <span className="text-xs text-slate-400">USD</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 mt-3 overflow-hidden">
            <div
              className="bg-emerald-500 h-2 rounded-full"
              style={{ width: `${Math.round(((totalBilled - totalPending) / totalBilled) * 100)}%` }}
            ></div>
          </div>
          <div className="mt-3 flex justify-between text-[11px]">
            <span className="text-emerald-400 font-semibold">Cobrado: ${(totalBilled - totalPending).toLocaleString()}</span>
            <span className="text-amber-400 font-bold">Por cobrar: ${totalPending.toLocaleString()}</span>
          </div>
        </div>

      </div>

      {/* Urgent Alerts & Action Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Urgent Attention & Health / Farrier Alerts */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">Alertas Operativas Críticas</h3>
              </div>
              <span className="text-xs text-slate-400">Bienestar y Sanidad Equina</span>
            </div>

            <div className="space-y-3">
              {expiredFarriers.map(horse => (
                <div
                  key={horse.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-red-950/30 border border-red-800/40 hover:bg-red-950/50 transition cursor-pointer gap-3"
                  onClick={() => {
                    setSelectedHorseId(horse.id);
                    setActiveTab('horses');
                  }}
                >
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={horse.photoUrl}
                      alt={horse.name}
                      className="w-12 h-12 rounded-xl object-cover border border-red-500/40 flex-shrink-0"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-sm">{horse.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-red-600 text-white font-bold uppercase">
                          Herraje Vencido ({Math.abs(horse.farrier.daysRemaining)} días)
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {horse.farrier.notes || 'Ciclo de 5 semanas superado. Requiere herrado urgente.'} · Propietario: <strong>{horse.ownerName}</strong>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab('farrier-health');
                    }}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition flex items-center space-x-1 self-end sm:self-center flex-shrink-0"
                  >
                    <span>Herrar Ahora</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              {warningFarriers.slice(0, 2).map(horse => (
                <div
                  key={horse.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-950/20 border border-amber-800/30 hover:bg-amber-950/40 transition cursor-pointer"
                  onClick={() => {
                    setSelectedHorseId(horse.id);
                    setActiveTab('horses');
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={horse.photoUrl}
                      alt={horse.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-white text-sm">{horse.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                          Herrar en {horse.farrier.daysRemaining} días
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">
                        {horse.farrier.shoeingType} · Herrador: {horse.farrier.farrierName}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-amber-400 font-bold">Programar</span>
                </div>
              ))}

              {expiredFarriers.length === 0 && warningFarriers.length === 0 && (
                <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-800/30 flex items-center space-x-3 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-xs font-semibold">Toda la manada está con cascos y herrajes al día.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Col: Groom Tasks & Quick Status */}
        <div className="space-y-4">
          <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">Tareas de Cuadra de Hoy</h3>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold">
                {pendingTasks.length} pendientes
              </span>
            </div>

            <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
              {groomTasks.slice(0, 5).map(task => (
                <div
                  key={task.id}
                  className={`p-3 rounded-2xl border transition ${
                    task.completed
                      ? 'bg-slate-900/40 border-slate-800 text-slate-500'
                      : 'bg-slate-800/50 border-slate-700/60 text-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-amber-400">{task.time}</span>
                        <span className="text-xs font-bold text-white">{task.horseName}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-700 text-slate-300">
                          {task.stallCode}
                        </span>
                      </div>
                      <p className={`text-xs mt-1 ${task.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>
                        {task.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveTab('tasks')}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
            >
              Abrir Hoja de Mozos Completa →
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
