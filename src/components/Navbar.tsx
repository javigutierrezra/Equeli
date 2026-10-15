import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import {
  AlertTriangle,
  Flame,
  RotateCcw,
  Plus,
  DollarSign,
  HelpCircle,
  X,
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface NavbarProps {
  onOpenNewHorse: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenNewHorse }) => {
  const {
    horses,
    invoices,
    currentRole,
    setCurrentRole,
    activeTab,
    setActiveTab,
    resetToMockData
  } = useEquestrian();

  const [showHelpGuide, setShowHelpGuide] = useState(false);

  const expiredFarrierCount = horses.filter(h => h.farrier.status === 'Vencido').length;
  const warningFarrierCount = horses.filter(h => h.farrier.status === 'Próximo a herrar').length;

  const fatiguedHorsesCount = horses.filter(h =>
    h.isSchoolHorse &&
    (h.currentDailyMinutes || 0) >= (h.maxDailyMinutes || 120) * 0.9
  ).length;

  const pendingInvoicesSum = invoices
    .filter(inv => inv.status === 'Pendiente')
    .reduce((sum, inv) => sum + inv.totalAmount, 0);

  return (
    <>
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 shadow-xl">
        
        {/* Top Operational Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            
            {/* Brand Logo & Context */}
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => {
                if (currentRole === 'teacher') setActiveTab('teacher-portal');
                else if (currentRole === 'owner') setActiveTab('owner-portal');
                else setActiveTab('overview');
              }}
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950 font-black text-xl group-hover:scale-105 transition">
                🐎
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-extrabold tracking-tight text-white">
                    Equi<span className="text-amber-400">Pulse</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold uppercase tracking-wider">
                    Equestrian OS
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">Club Ecuestre La Herradura & Polo</p>
              </div>
            </div>

            {/* Prominent Role Selector (The requested feature: Admin vs Teacher vs Groom vs Owner) */}
            <div className="flex items-center bg-slate-950/90 p-1.5 rounded-2xl border border-slate-700/80 shadow-inner">
              <span className="hidden xl:inline text-[11px] font-bold text-slate-400 px-2 uppercase tracking-wider">
                Ver como:
              </span>

              {/* Rol Administrador */}
              <button
                onClick={() => {
                  setCurrentRole('admin');
                  setActiveTab('overview');
                }}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  currentRole === 'admin'
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
                title="Administración general del club, boxes, facturación y herradores"
              >
                <span>👑</span>
                <span>Administrador</span>
              </button>

              {/* Rol Profesor */}
              <button
                onClick={() => {
                  setCurrentRole('teacher');
                  setActiveTab('teacher-portal');
                }}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  currentRole === 'teacher'
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
                title="Portal del Profesor: agenda de hoy, alumnos, asistencias y descanso de caballos"
              >
                <span>🎓</span>
                <span>Profesor / Instructor</span>
              </button>

              {/* Rol Mozo */}
              <button
                onClick={() => {
                  setCurrentRole('groom');
                  setActiveTab('tasks');
                }}
                className={`hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                  currentRole === 'groom'
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
                title="Hoja de ruta para mozos de cuadra y peticeros"
              >
                <span>🧹</span>
                <span>Mozo</span>
              </button>

              {/* Rol Propietario */}
              <button
                onClick={() => {
                  setCurrentRole('owner');
                  setActiveTab('owner-portal');
                }}
                className={`hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                  currentRole === 'owner'
                    ? 'bg-emerald-600 text-white font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
                title="Experiencia móvil del dueño del caballo"
              >
                <span>📱</span>
                <span>Propietario VIP</span>
              </button>
            </div>

            {/* Right Tools: Help Guide, Add Horse, Reset */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowHelpGuide(true)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-slate-700 transition"
                title="¿Cómo funciona EquiPulse?"
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span className="hidden md:inline">Guía Rápida</span>
              </button>

              {currentRole === 'admin' && (
                <button
                  onClick={onOpenNewHorse}
                  className="hidden md:flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 text-slate-950 font-black px-3.5 py-1.5 rounded-xl text-xs shadow-lg shadow-amber-500/10 transition"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Nuevo Caballo</span>
                </button>
              )}

              <button
                onClick={() => {
                  if (confirm('¿Restablecer datos de muestra?')) resetToMockData();
                }}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
                title="Restablecer datos demo"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Dynamic Context Breadcrumb: Explains to the user what they are seeing */}
        <div className="bg-slate-950/70 border-t border-slate-800/80 px-4 py-2">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-300">
                {currentRole === 'admin' && '👑 Modo Administrador: Control central de cuadras, cobros y sanidad de todo el club.'}
                {currentRole === 'teacher' && '🎓 Modo Profesor: Gestiona tus clases del día, evalúa a tus alumnos y vigila el esfuerzo de los caballos de tanda.'}
                {currentRole === 'groom' && '🧹 Modo Mozo de Cuadra: Lista interactiva de comidas por horario y cuidados en los boxes.'}
                {currentRole === 'owner' && '📱 Modo Propietario VIP: Vista que ve el cliente en su móvil con fotos de su ejemplar y botón de pago.'}
              </span>
            </div>

            {/* Urgent Counters */}
            <div className="flex items-center space-x-3 text-[11px]">
              {expiredFarrierCount > 0 && (
                <button
                  onClick={() => setActiveTab('farrier-health')}
                  className="text-red-400 hover:text-red-300 font-bold flex items-center space-x-1"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{expiredFarrierCount} herraje(s) vencido(s)</span>
                </button>
              )}
              {fatiguedHorsesCount > 0 && (
                <button
                  onClick={() => setActiveTab('school')}
                  className="text-purple-400 hover:text-purple-300 font-bold flex items-center space-x-1"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>{fatiguedHorsesCount} caballo(s) en límite de esfuerzo</span>
                </button>
              )}
              <button
                onClick={() => setActiveTab('billing')}
                className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center space-x-1"
              >
                <DollarSign className="w-3.5 h-3.5" />
                <span>${pendingInvoicesSum} pendientes de cobro</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="bg-slate-900 border-t border-slate-800/80 overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-1 py-1.5 text-xs font-semibold">
              
              {/* Teacher Direct Tab */}
              {currentRole === 'teacher' ? (
                <>
                  <button
                    onClick={() => setActiveTab('teacher-portal')}
                    className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'teacher-portal'
                        ? 'bg-purple-600 text-white font-bold shadow-md'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    🎓 Mi Portal de Profesor
                  </button>
                  <button
                    onClick={() => setActiveTab('school')}
                    className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'school'
                        ? 'bg-purple-600 text-white font-bold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    ⚡ Monitor de Fatiga & Saltos
                  </button>
                  <button
                    onClick={() => setActiveTab('horses')}
                    className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'horses'
                        ? 'bg-purple-600 text-white font-bold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    🐎 Fichas de Caballos ({horses.length})
                  </button>
                </>
              ) : currentRole === 'owner' ? (
                <>
                  <button
                    onClick={() => setActiveTab('owner-portal')}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold"
                  >
                    📱 Mi Caballo & Liquidación del Mes
                  </button>
                </>
              ) : (
                /* Admin Tabs */
                <>
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'overview'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    📊 Panel General
                  </button>
                  <button
                    onClick={() => setActiveTab('teacher-portal')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'teacher-portal'
                        ? 'bg-purple-600 text-white font-bold shadow-md'
                        : 'text-purple-300 hover:bg-purple-950/40'
                    }`}
                  >
                    🎓 Vista Profesor / Clases
                  </button>
                  <button
                    onClick={() => setActiveTab('stalls')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'stalls'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    🏠 Boxes & Cuadras
                  </button>
                  <button
                    onClick={() => setActiveTab('horses')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'horses'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    🐎 Caballos & Fichas ({horses.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('farrier-health')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition relative ${
                      activeTab === 'farrier-health'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    🔨 Herrador & Sanidad
                    {expiredFarrierCount > 0 && (
                      <span className="ml-1 px-1.5 py-0.2 rounded-full bg-red-600 text-white text-[10px] font-bold">
                        {expiredFarrierCount}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('school')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'school'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    ⚡ Escuela & Fatiga Equina
                  </button>
                  <button
                    onClick={() => setActiveTab('polo')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'polo'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    🏇 Polo & Chukkers
                  </button>
                  <button
                    onClick={() => setActiveTab('tasks')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'tasks'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    📋 Tareas de Mozos
                  </button>
                  <button
                    onClick={() => setActiveTab('billing')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'billing'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    💳 Facturación & Cobros
                  </button>
                  <button
                    onClick={() => setActiveTab('pricing')}
                    className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                      activeTab === 'pricing'
                        ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    💎 Planes SaaS & ROI
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Interactive Quick Help Guide Modal */}
      {showHelpGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  🐎
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Guía Rápida de EquiPulse (Equestrian OS)</h3>
                  <p className="text-xs text-slate-400">Cómo navegar e interactuar con cada rol del sistema</p>
                </div>
              </div>
              <button onClick={() => setShowHelpGuide(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700 space-y-2">
                <span className="font-extrabold text-amber-400 text-sm flex items-center space-x-1.5">
                  <span>👑</span>
                  <span>Modo Administrador</span>
                </span>
                <p className="text-slate-300 leading-relaxed">
                  Diseñado para el dueño o director del centro ecuestre. Controla los 16 boxes, revisa quién debe dinero, y supervisa que ningún caballo pase de 5 semanas sin herrador.
                </p>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-2xl border border-purple-500/40 space-y-2">
                <span className="font-extrabold text-purple-300 text-sm flex items-center space-x-1.5">
                  <span>🎓</span>
                  <span>Modo Profesor / Instructor</span>
                </span>
                <p className="text-slate-300 leading-relaxed">
                  Tu herramienta en la pista. Consulta tus clases de hoy, pasa lista de asistencia individual y anota incidencias o descanso del caballo.
                </p>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700 space-y-2">
                <span className="font-extrabold text-slate-200 text-sm flex items-center space-x-1.5">
                  <span>🧹</span>
                  <span>Modo Mozo de Cuadra</span>
                </span>
                <p className="text-slate-300 leading-relaxed">
                  Checklist digital para los mozos: horarios de avena/heno de mañana y noche, salidas a piquete para estirar dorso y alertas de medicación o hielo.
                </p>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-2xl border border-emerald-500/40 space-y-2">
                <span className="font-extrabold text-emerald-400 text-sm flex items-center space-x-1.5">
                  <span>📱</span>
                  <span>Modo Propietario VIP</span>
                </span>
                <p className="text-slate-300 leading-relaxed">
                  Experiencia del cliente: el dueño ve fotos de su caballo, comprueba que comió bien hoy, revisa cuándo le toca herraje y paga su factura mensual en 1 clic.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 flex-shrink-0 text-amber-400" />
              <span>
                <strong>Tip de navegación:</strong> Puedes cambiar entre <strong>Administrador</strong> y <strong>Profesor</strong> en cualquier momento usando los botones superiores de la barra.
              </span>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setShowHelpGuide(false)}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
              >
                ¡Entendido, empezar a explorar!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
