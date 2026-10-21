import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  CreditCard,
  Sparkles,
  ShieldCheck,
  Clock,
  MessageSquare,
  Activity,
  ChevronRight,
  Play,
  Flame,
  Award,
  Users
} from 'lucide-react';

export const LandingHero: React.FC = () => {
  const { setCurrentView, loginAs, setPublicPage } = useEqueli();

  // Interactive OS preview tab in Hero
  const [activeHeroTab, setActiveHeroTab] = useState<'asistencia' | 'bienestar' | 'finanzas'>('asistencia');
  const [simulatedAttendance, setSimulatedAttendance] = useState<'Pendiente' | 'Asistió'>('Asistió');
  const [simulatedSessions, setSimulatedSessions] = useState(4);

  const handleToggleSimulatedAttendance = () => {
    if (simulatedAttendance === 'Pendiente') {
      setSimulatedAttendance('Asistió');
      setSimulatedSessions(prev => Math.max(prev - 1, 0));
    } else {
      setSimulatedAttendance('Pendiente');
      setSimulatedSessions(prev => prev + 1);
    }
  };

  const equestrianCards = [
    {
      title: 'Pistas de Salto & Concurso',
      subtitle: 'Tandas formativas y binomios',
      image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Show_jumping.jpg',
      badge: 'Salto de Obstáculos',
      metric: '6 jinetes / tanda'
    },
    {
      title: 'Bienestar & Descanso Equino',
      subtitle: 'Control de fatiga y minutos',
      image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800&q=80',
      badge: 'Salud Equina',
      metric: 'Máx 120 min/día'
    },
    {
      title: 'Doma Clásica & Asiento',
      subtitle: 'Picadero cubierto y técnica',
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Dressage_01.jpg',
      badge: 'Doma & Precisión',
      metric: 'Sin solapamientos'
    },
    {
      title: 'Escuela de Iniciación & Ponys',
      subtitle: 'Alumnos, tutores y bonos',
      image: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Show_Jumping_-_horse_jumping_over_hurdle_with_boy_riding.jpg',
      badge: 'Escuela Formativa',
      metric: '+56 9 WhatsApp'
    }
  ];

  return (
    <section id="inicio" className="relative pt-6 sm:pt-14 pb-20 overflow-hidden bg-[#faf8f5]">
      
      {/* Subtle Luxury Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-gradient-to-b from-[#164228]/10 via-[#c48b57]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#164228]/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Hero Top Copy & Headlines */}
        <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
          
          {/* Status Eyebrow Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#f0eae0] border border-[#e0d3c1] text-[#4a2e19] text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#164228] animate-ping" />
            <span className="text-[11px] font-black uppercase tracking-wider">
              Plataforma SaaS para Centros Ecuestres en Chile
            </span>
          </div>

          {/* Primary Slogan Headline - Exact User Requirement */}
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold text-[#1a120b] tracking-tight leading-[1.08] uppercase">
              MENOS ADMINISTRACIÓN, <br className="hidden sm:inline" />
              <span className="font-serif-heading font-normal italic lowercase tracking-normal text-[#133e26] decoration-[#c48b57]/40 underline decoration-wavy decoration-from-font block sm:inline mt-1 sm:mt-0">
                más tiempo con los caballos.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-[#5a3e2b] max-w-2xl mx-auto font-normal leading-relaxed pt-1">
              Centraliza en un solo lugar las clases en pista, la asistencia de tus jinetes, el consumo de bonos, la salud de los caballos y la cobranza en pesos chilenos.
            </p>
          </div>

          {/* High-Converting CTA Button Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
            <button
              onClick={() => setCurrentView('login')}
              className="group w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#0b2818] via-[#133e26] to-[#0b2818] hover:from-[#133e26] hover:to-[#1a4e30] text-white font-black text-sm sm:text-base shadow-xl shadow-[#0b2818]/25 transition-all duration-300 hover:shadow-2xl hover:shadow-[#0b2818]/30 active:scale-95 flex items-center justify-center space-x-3 cursor-pointer border border-[#235839]"
            >
              <Sparkles className="w-5 h-5 text-[#e8d5b5]" />
              <span>Explorar Demo Interactiva</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5] text-white/80 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setPublicPage('funcionalidades')}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-[#ede5d8]/70 text-[#2c1a0e] font-extrabold text-sm sm:text-base border border-[#d8c7b3] shadow-xs transition active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Ver Funcionalidades</span>
              <ChevronRight className="w-4 h-4 text-[#8a6e57]" />
            </button>
          </div>

          {/* Trust Highlights Pill Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-1 text-xs font-bold text-[#5a3e2b]">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>100% en la Nube (Móvil y PC)</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>Valores y Facturación en CLP</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#164228]" />
              <span>Sin cobros automáticos obligatorios</span>
            </div>
          </div>

        </div>

        {/* HERO INTERACTIVE OPERATING SYSTEM MOCKUP */}
        <div className="relative max-w-5xl mx-auto pt-2">
          
          {/* Glassmorphic Outer Card with Equestrian Frame */}
          <div className="rounded-3xl border border-[#d8c7b3] bg-white shadow-[0_20px_50px_rgba(26,18,11,0.12)] overflow-hidden p-2.5 sm:p-4 transition-all">
            
            {/* Top Mockup Browser / OS Bar */}
            <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#faf8f5] rounded-2xl border border-[#e8ded3] text-xs mb-3">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#e28b8b]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#f3d085]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#82c99a]"></div>
                </div>
                <span className="text-[#8a6e57] font-mono text-[11px] ml-2 hidden sm:inline">
                  https://equeli.app/club-ecuestre-dehesa
                </span>
              </div>

              {/* Mode switch pills right inside the mock */}
              <div className="flex items-center space-x-1 bg-[#ede5d8]/70 p-1 rounded-xl text-[11px]">
                <button
                  onClick={() => setActiveHeroTab('asistencia')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    activeHeroTab === 'asistencia'
                      ? 'bg-[#0b2818] text-white shadow-xs'
                      : 'text-[#5a3e2b] hover:text-[#0b2818]'
                  }`}
                >
                  Asistencia en Pista
                </button>
                <button
                  onClick={() => setActiveHeroTab('bienestar')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    activeHeroTab === 'bienestar'
                      ? 'bg-[#0b2818] text-white shadow-xs'
                      : 'text-[#5a3e2b] hover:text-[#0b2818]'
                  }`}
                >
                  Carga Equina
                </button>
                <button
                  onClick={() => setActiveHeroTab('finanzas')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition ${
                    activeHeroTab === 'finanzas'
                      ? 'bg-[#0b2818] text-white shadow-xs'
                      : 'text-[#5a3e2b] hover:text-[#0b2818]'
                  }`}
                >
                  Cobros CLP
                </button>
              </div>
            </div>

            {/* Main Interactive Grid: High-Res Equestrian Photo + Dynamic OS Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
              
              {/* Left Column (5 cols): Authentic Action Photo with Live Badges */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[300px] sm:min-h-[360px] group bg-[#0b2818]/10">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Paris_Eiffel_Jumping_2018_-_Sergio_Alvarez_Moya_et_Carlo_02.jpg"
                  alt="Caballo en salto de obstáculos en concurso"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2818]/90 via-[#0b2818]/25 to-transparent" />
                
                {/* Floating Top Badge */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-white/95 text-[#0b2818] text-[10px] font-black uppercase tracking-wider backdrop-blur-md shadow-sm">
                    ● Pista Principal de Salto
                  </span>
                </div>

                {/* Floating Bottom Card over photo */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 bg-white/95 backdrop-blur-md rounded-2xl border border-white/50 text-xs shadow-lg space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-[#164228] tracking-wider">
                      Caballo de Tanda Activo
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#8a6e57]">BOX-04</span>
                  </div>
                  <strong className="text-sm font-black text-[#1a120b] block">
                    Tornado del Alba (Holsteiner)
                  </strong>
                  <div className="flex items-center justify-between text-[11px] text-[#5a3e2b] pt-1 border-t border-[#f0e8dc]">
                    <span>Trabajo de hoy: <strong>65 / 120 min</strong></span>
                    <span className="text-[#164228] font-bold">Estado: Apto</span>
                  </div>
                </div>
              </div>

              {/* Right Column (7 cols): Dynamic Interactive SaaS View */}
              <div className="lg:col-span-7 bg-[#fbf9f6] rounded-2xl border border-[#e8ded3] p-4 sm:p-6 flex flex-col justify-between space-y-4">
                
                {/* KPI Metrics Strip */}
                <div className="grid grid-cols-3 gap-2.5 text-xs">
                  <div className="bg-white p-3 rounded-xl border border-[#e8ded3] space-y-0.5 shadow-2xs">
                    <span className="text-[9px] uppercase font-bold text-[#8a6e57] block">Jinetes Activos</span>
                    <div className="text-xl sm:text-2xl font-black text-[#1a120b]">48</div>
                    <span className="text-[10px] text-[#164228] font-bold block">✓ Todos al día</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-[#e8ded3] space-y-0.5 shadow-2xs">
                    <span className="text-[9px] uppercase font-bold text-[#8a6e57] block">Tandas de Hoy</span>
                    <div className="text-xl sm:text-2xl font-black text-[#164228]">6 clases</div>
                    <span className="text-[10px] text-[#5a3e2b] block">Pista Salto & Doma</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-[#e8ded3] space-y-0.5 shadow-2xs">
                    <span className="text-[9px] uppercase font-bold text-[#8a6e57] block">Cobros del Mes</span>
                    <div className="text-xl sm:text-2xl font-black text-[#54331c]">$720.000</div>
                    <span className="text-[10px] text-[#164228] font-bold block">En pesos CLP</span>
                  </div>
                </div>

                {/* Tab 1 Content: Interactive Class Attendance */}
                {activeHeroTab === 'asistencia' && (
                  <div className="bg-white p-4 rounded-2xl border border-[#e8ded3] shadow-xs space-y-3 animate-fade-in">
                    <div className="flex items-center justify-between pb-2 border-b border-[#f0e8dc]">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-[#164228]" />
                        <strong className="text-xs text-[#1a120b]">Tanda de Salto 10:00 hrs · Pista Principal</strong>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#e8f5e9] text-[#164228] font-black">
                        Prof. Santiago Vial
                      </span>
                    </div>

                    {/* Class card with interactive attendance toggle */}
                    <div className="p-3 bg-[#faf8f5] rounded-xl border border-[#ebdccb] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="flex items-center space-x-2">
                          <strong className="text-sm font-black text-[#1a120b]">Agustina Gómez</strong>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white text-[#7a5c43] border border-[#d8c7b3]">
                            Nivel Avanzado
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5a3e2b] mt-0.5">
                          Caballo: <strong>Tornado del Alba</strong> · Plan: 8 clases
                        </p>
                        <span className="text-[10px] text-[#164228] font-bold block mt-1">
                          Saldo restante: <strong>{simulatedSessions} clases disponibles</strong>
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={handleToggleSimulatedAttendance}
                          className={`px-3.5 py-2 rounded-xl text-xs font-black transition cursor-pointer flex items-center space-x-1.5 shadow-xs ${
                            simulatedAttendance === 'Asistió'
                              ? 'bg-[#164228] text-white hover:bg-[#113320]'
                              : 'bg-white border border-[#d8c7b3] text-[#54331c] hover:bg-[#ede5d8]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{simulatedAttendance === 'Asistió' ? '✓ Asistió (1 descontada)' : 'Marcar Asistencia'}</span>
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#7a5c43] italic">
                      💡 <strong>Pruébalo aquí:</strong> Haz clic en el botón superior para ver cómo el sistema descuenta la sesión en tiempo real de forma segura.
                    </p>
                  </div>
                )}

                {/* Tab 2 Content: Horse Welfare & Workload */}
                {activeHeroTab === 'bienestar' && (
                  <div className="bg-white p-4 rounded-2xl border border-[#e8ded3] shadow-xs space-y-3 animate-fade-in">
                    <div className="flex items-center justify-between pb-2 border-b border-[#f0e8dc]">
                      <div className="flex items-center space-x-2">
                        <Activity className="w-4 h-4 text-[#164228]" />
                        <strong className="text-xs text-[#1a120b]">Protocolo de Salud y Descanso Equino</strong>
                      </div>
                      <span className="text-[10px] font-bold text-[#8a6e57]">Máximo 120 min / día</span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8ded3] space-y-1">
                        <div className="flex justify-between items-center text-[11px]">
                          <strong>Tornado del Alba (Holsteiner)</strong>
                          <span className="font-mono text-[#164228] font-bold">65 / 120 min</span>
                        </div>
                        <div className="w-full bg-[#e8ded3] rounded-full h-2">
                          <div className="bg-[#164228] h-2 rounded-full" style={{ width: '54%' }}></div>
                        </div>
                      </div>

                      <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8ded3] space-y-1">
                        <div className="flex justify-between items-center text-[11px]">
                          <strong>Pegaso de Cristal (Silla Chileno)</strong>
                          <span className="font-mono text-[#54331c] font-bold">45 / 120 min</span>
                        </div>
                        <div className="w-full bg-[#e8ded3] rounded-full h-2">
                          <div className="bg-[#54331c] h-2 rounded-full" style={{ width: '37%' }}></div>
                        </div>
                      </div>

                      <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8ded3] flex items-center justify-between text-[11px]">
                        <span>Próximo herraje veterinario:</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#e8f5e9] text-[#164228] font-bold">
                          ✓ Al día (en 12 días)
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 3 Content: CLP Billing & WhatsApp */}
                {activeHeroTab === 'finanzas' && (
                  <div className="bg-white p-4 rounded-2xl border border-[#e8ded3] shadow-xs space-y-3 animate-fade-in">
                    <div className="flex items-center justify-between pb-2 border-b border-[#f0e8dc]">
                      <div className="flex items-center space-x-2">
                        <CreditCard className="w-4 h-4 text-[#164228]" />
                        <strong className="text-xs text-[#1a120b]">Cobranza & Cuotas Mensuales en CLP</strong>
                      </div>
                      <span className="text-[10px] font-bold text-[#164228] bg-[#e8f5e9] px-2 py-0.5 rounded-full">
                        WhatsApp 1-Clic
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8ded3] flex items-center justify-between">
                        <div>
                          <strong className="text-[#1a120b]">Martín Morales (Apoderado)</strong>
                          <span className="text-[10px] text-[#7a5c43] block">Cuota Plan Intensivo · $30.000 CLP</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Pagado
                        </span>
                      </div>

                      <div className="p-2.5 bg-[#faf8f5] rounded-xl border border-[#e8ded3] flex items-center justify-between">
                        <div>
                          <strong className="text-[#1a120b]">Ignacia Larraín (Apoderada)</strong>
                          <span className="text-[10px] text-[#8a5300] block">Vencido hace 3 días · $15.000 CLP</span>
                        </div>
                        <a
                          href="https://wa.me/56968449779?text=Hola%20Ignacia,%20te%20escribimos%20desde%20el%20Club%20Ecuestre%20para%20recordarte%20el%20pago%20de%20tu%20mensualidad."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-[#25D366] text-white text-[10px] font-bold flex items-center space-x-1 shadow-2xs"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>Recordar</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* Instant Live Role Launch Buttons */}
                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 text-xs">
                  <span className="text-[11px] text-[#7a5c43] font-medium hidden sm:inline">
                    Prueba el software con datos reales precargados:
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => loginAs('admin')}
                      className="flex-1 sm:flex-initial px-4 py-2 bg-[#0b2818] hover:bg-[#133e26] text-white font-extrabold rounded-xl transition text-[11px] shadow-sm cursor-pointer flex items-center justify-center space-x-1"
                    >
                      <span>👑 Vista Administrador</span>
                    </button>
                    <button
                      onClick={() => loginAs('teacher')}
                      className="flex-1 sm:flex-initial px-4 py-2 bg-[#ede5d8] hover:bg-[#dfd4c3] text-[#4a2e19] font-extrabold rounded-xl transition text-[11px] border border-[#d8c7b3] cursor-pointer flex items-center justify-center space-x-1"
                    >
                      <span>🎓 Vista Profesor</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* EQUESTRIAN LIFE STRIP (Authentic High-Resolution Photography) */}
        <div className="space-y-4 max-w-5xl mx-auto pt-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#8a6e57]">
              Ambiente Ecuestre · Instalaciones & Pistas
            </span>
            <span className="text-xs text-[#164228] font-bold cursor-pointer hover:underline" onClick={() => setPublicPage('centro-ecuestre')}>
              Ver Centro Ecuestre →
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {equestrianCards.map((c, i) => (
              <div
                key={i}
                onClick={() => setPublicPage('centro-ecuestre')}
                className="group relative h-44 sm:h-56 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#d8c7b3] shadow-md bg-[#0b2818]/10 cursor-pointer"
              >
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute top-2.5 left-2.5">
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/95 text-[#0b2818] backdrop-blur-xs shadow-2xs">
                    {c.badge}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] text-[#e8ded3] block font-medium">{c.subtitle}</span>
                  <strong className="text-xs sm:text-sm font-black block leading-tight text-[#faf8f5]">
                    {c.title}
                  </strong>
                  <span className="text-[9px] text-[#c9e8d4] font-mono mt-0.5 block">
                    {c.metric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Pages Navigation Showcase */}
        <div className="pt-6 max-w-5xl mx-auto space-y-5">
          <div className="text-center space-y-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#8a6e57]">
              Arquitectura Modular del Sistema
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a120b] tracking-tight">
              Cada área de tu centro en su espacio correspondiente
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <button
              onClick={() => setPublicPage('centro-ecuestre')}
              className="p-6 rounded-3xl bg-white border border-[#e8ded3] hover:border-[#164228] transition-all duration-300 hover:shadow-xl text-left group flex flex-col justify-between space-y-4 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#e8f5e9] text-[#164228] flex items-center justify-center text-xl shadow-2xs group-hover:scale-110 transition-transform">
                  🐎
                </div>
                <h3 className="font-black text-[#1a120b] text-lg group-hover:text-[#164228] transition">
                  Centro Ecuestre & Pistas
                </h3>
                <p className="text-xs text-[#5a3e2b] leading-relaxed">
                  Pistas de salto, picaderos cubiertos, rotación de boxes y control riguroso de carga física para evitar sobreesfuerzos.
                </p>
              </div>
              <span className="text-xs font-black text-[#164228] flex items-center space-x-1 pt-1">
                <span>Explorar Pistas & Boxes</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button
              onClick={() => setPublicPage('funcionalidades')}
              className="p-6 rounded-3xl bg-white border border-[#e8ded3] hover:border-[#164228] transition-all duration-300 hover:shadow-xl text-left group flex flex-col justify-between space-y-4 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#f0eae0] text-[#54331c] flex items-center justify-center text-xl shadow-2xs group-hover:scale-110 transition-transform">
                  📋
                </div>
                <h3 className="font-black text-[#1a120b] text-lg group-hover:text-[#164228] transition">
                  Módulos y Funcionalidades
                </h3>
                <p className="text-xs text-[#5a3e2b] leading-relaxed">
                  Control de clases, pase de lista con descuento automático de sesiones, calendario de profesores y recordatorios por WhatsApp.
                </p>
              </div>
              <span className="text-xs font-black text-[#164228] flex items-center space-x-1 pt-1">
                <span>Ver Módulos Integrados</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button
              onClick={() => setPublicPage('planes')}
              className="p-6 rounded-3xl bg-white border border-[#e8ded3] hover:border-[#164228] transition-all duration-300 hover:shadow-xl text-left group flex flex-col justify-between space-y-4 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#ede5d8] text-[#0b2818] flex items-center justify-center text-xl shadow-2xs group-hover:scale-110 transition-transform">
                  🇨🇱
                </div>
                <h3 className="font-black text-[#1a120b] text-lg group-hover:text-[#164228] transition">
                  Planes y Precios (CLP)
                </h3>
                <p className="text-xs text-[#5a3e2b] leading-relaxed">
                  Equeli Esencial ($15.000 CLP) y Equeli Plus ($30.000 CLP). 100% de funcionalidades incluidas sin cobros ocultos ni sorpresas.
                </p>
              </div>
              <span className="text-xs font-black text-[#164228] flex items-center space-x-1 pt-1">
                <span>Consultar Tarifas en Chile</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};
