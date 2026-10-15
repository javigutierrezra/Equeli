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
  Sparkles,
  MapPin,
  HeartHandshake
} from 'lucide-react';

export const LandingHero: React.FC = () => {
  const { setCurrentView, loginAs, setPublicPage } = useEqueli();

  const equestrianCards = [
    {
      title: 'Salto de Obstáculos',
      level: 'Concurso & Pistas',
      image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Show_jumping.jpg',
      badge: 'Pista Principal'
    },
    {
      title: 'Caballos & Bienestar',
      level: 'Praderas & Descanso',
      image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=600&q=80',
      badge: 'Bienestar Equino'
    },
    {
      title: 'Gran Premio de Salto',
      level: 'Competición & Técnica',
      image: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Showjumping.JPG',
      badge: 'Boxes & Pistas'
    },
    {
      title: 'Escuela de Jinetes',
      level: 'Iniciación & Tandas',
      image: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Show_Jumping_-_horse_jumping_over_hurdle_with_boy_riding.jpg',
      badge: 'Alumnos & Niños'
    }
  ];

  return (
    <section id="inicio" className="relative pt-6 sm:pt-12 pb-20 overflow-hidden bg-[#faf8f5]">
      {/* Subtle Warm Forest Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-tr from-[#164228]/8 via-[#4a7c59]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Hero Top Tag */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-[#ede5d8] border border-[#d8c7b3] text-[#4a2e19] text-xs font-black uppercase tracking-wider shadow-2xs">
            <span className="text-sm">🐎</span>
            <span>Centro Ecuestre · Escuela de Equitación · Club de Salto</span>
          </div>

          {/* Primary Headlines - USER EXPLICIT REQUEST: "MENOS ADMINISTRACION, MAS TIEMPO CON LOS CABALLOS" */}
          <div className="space-y-4 max-w-5xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-[#2c1a0e] tracking-tight leading-[1.08] uppercase">
              MENOS ADMINISTRACIÓN, <br className="hidden sm:inline" />
              <span className="text-[#164228] underline decoration-[#164228]/30 decoration-wavy decoration-from-font">
                MÁS TIEMPO CON LOS CABALLOS.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-[#5a3e2b] max-w-3xl mx-auto font-normal leading-relaxed">
              Equeli es la plataforma de gestión creada para centros ecuestres en Chile. Organiza clases, profesores, jinetes, caballos, asistencias en pista y pagos en un solo lugar.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
            <button
              onClick={() => setCurrentView('login')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#164228] hover:bg-[#113320] text-white font-black text-sm sm:text-base shadow-xl shadow-[#164228]/25 transition active:scale-95 flex items-center justify-center space-x-2.5 focus:outline-none focus:ring-2 focus:ring-[#164228]/50"
            >
              <span>Acceso a la demo interactiva</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </button>

            <button
              onClick={() => setPublicPage('funcionalidades')}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-[#ede5d8] text-[#2c1a0e] font-black text-sm sm:text-base border border-[#d8c7b3] shadow-xs transition active:scale-95 flex items-center justify-center space-x-2"
            >
              <span>Conoce las funcionalidades</span>
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 pt-1 text-xs font-bold text-[#5a3e2b]">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>Control de clases y pistas</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>Saldo de bonos y asistencias</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>100% en la nube (computador y celular)</span>
            </div>
          </div>
        </div>

        {/* EQUESTRIAN LIFE PHOTO STRIP (Shows real horses, riders, stables) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto pt-2">
          {equestrianCards.map((c, i) => (
            <div
              key={i}
              className="group relative h-40 sm:h-52 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#d8c7b3] shadow-md bg-[#164228]/10"
            >
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              <div className="absolute top-2.5 left-2.5">
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/90 text-[#164228] backdrop-blur-xs shadow-2xs">
                  {c.badge}
                </span>
              </div>

              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                <span className="text-[10px] text-[#e8ded3] block font-medium">{c.level}</span>
                <strong className="text-xs sm:text-sm font-black block leading-tight text-[#faf8f5]">
                  {c.title}
                </strong>
              </div>
            </div>
          ))}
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
                <span className="text-[#7a5c43] font-mono text-[11px] ml-1">equeli.app · Club Ecuestre La Dehesa (Santiago)</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#164228] font-bold text-[10px] border border-[#c8e6c9]">
                  ● Pistas y Clases en Vivo
                </span>
              </div>
            </div>

            {/* Split Content: Equestrian Photo + Real Software Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
              
              {/* Left: Authentic Show Jumping Equestrian Photo */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[320px] bg-[#164228]/10 group">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/57/John_Whitaker_and_Argento_jumping_at_Olympia_2017.jpg"
                  alt="Caballo y jinete en salto de obstáculos en pista ecuestre"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#164228]/85 via-transparent to-black/10"></div>
                <div className="absolute bottom-3 left-3 right-3 p-3 bg-white/95 backdrop-blur-md rounded-xl border border-white/40 text-xs">
                  <span className="text-[10px] font-black uppercase text-[#164228] block tracking-wider">
                    Pistas de Salto & Picadero Cubierto
                  </span>
                  <p className="text-[11px] font-black text-[#2c1a0e] mt-0.5">
                    "Menos administración, más tiempo con los caballos."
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

        {/* Dedicated Pages Navigation Showcase */}
        <div className="pt-6 max-w-5xl mx-auto space-y-4">
          <div className="text-center space-y-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#7a5c43]">
              Navegación por Áreas de Gestión
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e]">
              Cada área de tu centro ecuestre en su página correspondiente
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setPublicPage('centro-ecuestre')}
              className="p-5 rounded-2xl bg-white border border-[#e8ded3] hover:border-[#164228] transition-all hover:shadow-lg text-left group flex flex-col justify-between space-y-3 cursor-pointer"
            >
              <div className="space-y-1.5">
                <div className="w-10 h-10 rounded-xl bg-[#e8f5e9] text-[#164228] flex items-center justify-center text-lg">
                  🐎
                </div>
                <h3 className="font-black text-[#2c1a0e] text-base group-hover:text-[#164228] transition">
                  Centro Ecuestre & Pistas
                </h3>
                <p className="text-xs text-[#5a3e2b] leading-relaxed">
                  Conoce la gestión de pistas de salto, doma clásica, cuadras, boxes y el control de carga física de los caballos.
                </p>
              </div>
              <span className="text-xs font-black text-[#164228] flex items-center space-x-1 pt-2">
                <span>Ver página del Centro Ecuestre</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </span>
            </button>

            <button
              onClick={() => setPublicPage('funcionalidades')}
              className="p-5 rounded-2xl bg-white border border-[#e8ded3] hover:border-[#164228] transition-all hover:shadow-lg text-left group flex flex-col justify-between space-y-3 cursor-pointer"
            >
              <div className="space-y-1.5">
                <div className="w-10 h-10 rounded-xl bg-[#f4eee6] text-[#54331c] flex items-center justify-center text-lg">
                  📋
                </div>
                <h3 className="font-black text-[#2c1a0e] text-base group-hover:text-[#164228] transition">
                  Módulos y Funcionalidades
                </h3>
                <p className="text-xs text-[#5a3e2b] leading-relaxed">
                  Clases y asistencias con descuento automático de bonos, alumnos, pagos, calendario y recordatorios de WhatsApp.
                </p>
              </div>
              <span className="text-xs font-black text-[#164228] flex items-center space-x-1 pt-2">
                <span>Ver página de Funcionalidades</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </span>
            </button>

            <button
              onClick={() => setPublicPage('planes')}
              className="p-5 rounded-2xl bg-white border border-[#e8ded3] hover:border-[#164228] transition-all hover:shadow-lg text-left group flex flex-col justify-between space-y-3 cursor-pointer"
            >
              <div className="space-y-1.5">
                <div className="w-10 h-10 rounded-xl bg-[#ede5d8] text-[#164228] flex items-center justify-center text-lg">
                  🇨🇱
                </div>
                <h3 className="font-black text-[#2c1a0e] text-base group-hover:text-[#164228] transition">
                  Planes y Precios (CLP)
                </h3>
                <p className="text-xs text-[#5a3e2b] leading-relaxed">
                  Equeli Esencial ($15.000) y Equeli Plus ($30.000). 100% de funciones incluidas, sin cobros automáticos obligatorios.
                </p>
              </div>
              <span className="text-xs font-black text-[#164228] flex items-center space-x-1 pt-2">
                <span>Ver página de Planes</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
