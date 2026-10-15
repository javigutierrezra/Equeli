import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { EqueliLogo } from '../common/EqueliLogo';
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  CreditCard,
  UserCheck,
  RotateCcw,
  Sparkles
} from 'lucide-react';

export const LandingHero: React.FC = () => {
  const { setCurrentView, loginAs } = useEqueli();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative pt-8 sm:pt-14 pb-20 overflow-hidden bg-[#faf8f5]">
      {/* Subtle Warm Forest Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-tr from-[#164228]/8 via-[#4a7c59]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Hero Top Tag */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-[#ede5d8] border border-[#d8c7b3] text-[#4a2e19] text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#164228]"></span>
            <span>Plataforma para Centros Ecuestres & Escuelas de Equitación en Chile</span>
          </div>

          {/* Primary Headlines */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#2c1a0e] tracking-tight leading-[1.08]">
              Tu centro ecuestre, <span className="text-[#164228]">mejor organizado.</span>
            </h1>
            <p className="text-base sm:text-xl text-[#5a3e2b] max-w-2xl mx-auto font-normal leading-relaxed">
              Gestiona clases, alumnos, asistencias y pagos en un solo lugar. Dedica menos tiempo a las tareas administrativas y más a lo que realmente importa.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
            <button
              onClick={() => setCurrentView('login')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#164228] hover:bg-[#113320] text-white font-black text-sm sm:text-base shadow-xl shadow-[#164228]/25 transition active:scale-95 flex items-center justify-center space-x-2.5 focus:outline-none focus:ring-2 focus:ring-[#164228]/50"
            >
              <span>Acceso a la demo</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </button>

            <button
              onClick={() => scrollTo('funcionalidades')}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-[#ede5d8] text-[#2c1a0e] font-black text-sm sm:text-base border border-[#d8c7b3] shadow-xs transition active:scale-95 flex items-center justify-center space-x-2"
            >
              <span>Conoce las funcionalidades</span>
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 pt-2 text-xs font-bold text-[#5a3e2b]">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>Control de clases y asistencias</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>Saldo de sesiones y pagos al día</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>100% en la nube (computador y celular)</span>
            </div>
          </div>
        </div>

        {/* Visual Composition: Real Show Jumping Photo + Software Preview */}
        <div className="relative pt-4 max-w-5xl mx-auto">
          <div className="rounded-3xl border border-[#d8c7b3] bg-white shadow-2xl overflow-hidden p-2 sm:p-3">
            
            {/* Top Window Bar */}
            <div className="flex items-center justify-between px-3 py-2.5 bg-[#faf8f5] rounded-2xl border border-[#e8ded3] text-xs mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-[#d8c7b3]"></div>
                <div className="w-3 h-3 rounded-full bg-[#e4d6c4]"></div>
                <div className="w-3 h-3 rounded-full bg-[#164228]/40"></div>
                <span className="text-[#7a5c43] font-mono text-[11px] ml-1">equeli.app · Centro Ecuestre Santiago</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#164228] font-bold text-[10px] border border-[#c8e6c9]">
                  ● Plataforma Activa
                </span>
              </div>
            </div>

            {/* Split Content: Equestrian Photo + Real Software Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
              
              {/* Left: Authentic Show Jumping Equestrian Photo */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[320px] bg-[#164228]/10 group">
                <img
                  src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80"
                  alt="Caballo y jinete en salto ecuestre de obstáculos"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#164228]/80 via-transparent to-black/10"></div>
                <div className="absolute bottom-3 left-3 right-3 p-3 bg-white/90 backdrop-blur-md rounded-xl border border-white/40 text-xs">
                  <span className="text-[10px] font-black uppercase text-[#164228] block tracking-wider">
                    Equitación & Pistas de Salto
                  </span>
                  <p className="text-[11px] font-bold text-[#2c1a0e] mt-0.5">
                    "Menos tiempo administrando, más tiempo con los caballos."
                  </p>
                </div>
              </div>

              {/* Right: UI Snapshot of Equeli's Actual Modules */}
              <div className="lg:col-span-7 bg-[#fbf9f6] rounded-2xl border border-[#e8ded3] p-4 sm:p-5 flex flex-col justify-between space-y-4">
                
                {/* Metric Cards Row */}
                <div className="grid grid-cols-3 gap-2.5 text-xs">
                  <div className="bg-white p-3 rounded-xl border border-[#e8ded3] space-y-1">
                    <span className="text-[9px] uppercase font-bold text-[#7a5c43]">Alumnos Activos</span>
                    <div className="text-xl sm:text-2xl font-black text-[#2c1a0e]">48</div>
                    <span className="text-[10px] text-[#164228] font-bold block">✓ Bonos al día</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-[#e8ded3] space-y-1">
                    <span className="text-[9px] uppercase font-bold text-[#7a5c43]">Clases de Hoy</span>
                    <div className="text-xl sm:text-2xl font-black text-[#164228]">6 turnos</div>
                    <span className="text-[10px] text-[#7a5c43] block">Salto & Iniciación</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-[#e8ded3] space-y-1">
                    <span className="text-[9px] uppercase font-bold text-[#7a5c43]">Disponibilidad</span>
                    <div className="text-xl sm:text-2xl font-black text-[#54331c]">Libre</div>
                    <span className="text-[10px] text-[#164228] font-bold block">Sin solapamientos</span>
                  </div>
                </div>

                {/* Real Software Snippet: Class Agenda */}
                <div className="bg-white p-3.5 rounded-xl border border-[#e8ded3] space-y-2 text-xs">
                  <div className="flex items-center justify-between pb-1 border-b border-[#f0e8dc]">
                    <span className="font-bold text-[#2c1a0e] flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#164228]" />
                      <span>Agenda de Clases en Pista</span>
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede5d8] text-[#54331c] font-black">
                      Hoy
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="p-2 bg-[#faf8f5] rounded-lg border border-[#e8ded3] flex items-center justify-between text-[11px]">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-[#164228] bg-white px-2 py-0.5 rounded border border-[#d8c7b3]">10:00</span>
                        <div>
                          <strong className="text-[#2c1a0e]">Agustina Gómez</strong>
                          <span className="text-[#7a5c43] block text-[10px]">Salto · Caballo: Tornado del Alba</span>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#e8f5e9] text-[#164228] font-bold">
                        Asistió · 1 sesión descontada
                      </span>
                    </div>

                    <div className="p-2 bg-[#faf8f5] rounded-lg border border-[#e8ded3] flex items-center justify-between text-[11px]">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-[#54331c] bg-white px-2 py-0.5 rounded border border-[#d8c7b3]">11:30</span>
                        <div>
                          <strong className="text-[#2c1a0e]">Mateo Fernández</strong>
                          <span className="text-[#7a5c43] block text-[10px]">Iniciación · Caballo: Pegaso de Cristal</span>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#fdf0d5] text-[#8a5300] font-bold">
                        Programada (3 sesiones en bono)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Instant Demo Switcher Buttons */}
                <div className="pt-1 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[11px] text-[#7a5c43] hidden sm:inline">
                    Pruébalo con datos precargados:
                  </span>
                  <div className="flex items-center space-x-2 w-full sm:w-auto">
                    <button
                      onClick={() => loginAs('admin')}
                      className="flex-1 sm:flex-initial px-3.5 py-1.5 bg-[#164228] hover:bg-[#113320] text-white font-bold rounded-xl transition text-[11px] shadow-2xs"
                    >
                      Probar como Administrador →
                    </button>
                    <button
                      onClick={() => loginAs('teacher')}
                      className="flex-1 sm:flex-initial px-3.5 py-1.5 bg-[#ede5d8] hover:bg-[#dfd4c3] text-[#54331c] font-bold rounded-xl transition text-[11px] border border-[#d8c7b3]"
                    >
                      Probar como Profesor →
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
