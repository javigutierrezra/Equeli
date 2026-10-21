import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Heart,
  CheckCircle2,
  Calendar,
  Layers,
  MapPin,
  Clock,
  Activity,
  Check
} from 'lucide-react';

export const EquestrianShowcaseSection: React.FC = () => {
  const { setCurrentView, loginAs } = useEqueli();

  const [selectedArena, setSelectedArena] = useState<string>('salto-principal');

  const arenas = [
    {
      id: 'salto-principal',
      name: 'Pista de Salto Principal',
      surface: 'Arena Sílice con Geo-textil',
      dimensions: '80m x 50m',
      status: 'En uso · Tanda Avanzada',
      currentTeacher: 'Santiago Vial',
      riders: '4 binomios en pista',
      discipline: 'Salto de Obstáculos'
    },
    {
      id: 'picadero-doma',
      name: 'Picadero Cubierto de Doma',
      surface: 'Fibra & Arena Fina',
      dimensions: '60m x 20m (Reglamentario)',
      status: 'Próxima clase 11:30',
      currentTeacher: 'Valentina Soto',
      riders: '2 binomios agendados',
      discipline: 'Doma Clásica'
    },
    {
      id: 'pista-iniciacion',
      name: 'Pista Redonda & Iniciación',
      surface: 'Arena Suave Compactada',
      dimensions: '30m diámetro',
      status: 'Disponible para cuerda',
      currentTeacher: 'Camila Larraín',
      riders: 'Ponis & Niños',
      discipline: 'Iniciación Ecuestre'
    }
  ];

  const equestrianHighlights = [
    {
      title: 'Pistas de Salto & Concursos',
      subtitle: 'Entrenamiento técnico para todos los niveles',
      description: 'Organiza tandas formativas, clases particulares de salto y recorridos con control automático de cupos por pista y asignación de caballos.',
      badge: 'Pista de Salto & Concurso',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Paris_Eiffel_Jumping_2018_-_Sergio_Alvarez_Moya_et_Carlo_02.jpg',
      stats: 'Hasta 6 jinetes por tanda',
      bullets: ['Evita solapamientos entre profesores', 'Control de altura y saltos por caballo', 'Horarios de riego y rastreado']
    },
    {
      title: 'Bienestar Equino & Carga de Trabajo',
      subtitle: 'Protocolo de salud para caballos de tanda',
      description: 'Supervisa los minutos de trabajo diario de cada ejemplar (máximo 120 min/día) y cuenta de saltos para prevenir sobreesfuerzos, lesiones articulares y cojeras.',
      badge: 'Salud & Veterinaria',
      image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1200&q=80',
      stats: 'Ciclo de herraje cada 5 sem.',
      bullets: ['Límite programable de minutos diarios', 'Alertas automáticas de herradores y vacunas', 'Bitácora veterinaria por box']
    },
    {
      title: 'Doma Clásica & Entrenamiento de Pista',
      subtitle: 'Técnica ecuestre de precisión y asiento',
      description: 'Gestión de horarios de picadero cubierto y pista de arena exterior para evitar solapes entre tandas de doma y recorridos de salto.',
      badge: 'Doma & Picadero',
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Dressage_01.jpg',
      stats: 'Capacidad y pistas al día',
      bullets: ['Coordinación de música y reprises', 'Gestión de jueces y tandas de examen', 'Boxes limpios y organizados']
    },
    {
      title: 'Escuela de Iniciación & Jinetes Jóvenes',
      subtitle: 'Coordinación con apoderados y familias',
      description: 'Fichas administrativas claras con saldo de sesiones disponibles, fecha de vencimiento y envío de confirmaciones o recordatorios directamente por WhatsApp.',
      badge: 'Alumnos & WhatsApp',
      image: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Show_Jumping_-_horse_jumping_over_hurdle_with_boy_riding.jpg',
      stats: '+56 9 WhatsApp directo',
      bullets: ['Avisos de reagendamiento al apoderado', 'Ficha médica y datos de emergencia', 'Seguimiento de progresión de nivel']
    }
  ];

  return (
    <section id="centro-ecuestre" className="py-16 sm:py-24 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#ede5d8] border border-[#d8c7b3] text-[#4a2e19] text-xs font-black uppercase tracking-wider shadow-2xs">
            <span className="text-sm">🐎</span>
            <span>Un Centro Ecuestre Profesional, Conectado y en Orden</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[#1a120b] tracking-tight">
            Diseñado para el ritmo real de las pistas y cuadras
          </h2>

          <p className="text-[#5a3e2b] text-base leading-relaxed">
            Desde la iniciación infantil hasta los binomios de alta competencia. Equeli te entrega el orden administrativo para que profesores, mozos y administradores se concentren en lo que de verdad importa: los caballos.
          </p>
        </div>

        {/* INTERACTIVE FACILITY & ARENA SIMULATOR WIDGET */}
        <div className="bg-white rounded-3xl border border-[#d8c7b3] p-6 sm:p-8 shadow-lg max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#f0e8dc]">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#164228] block">
                Simulador en Vivo · Ocupación de Pistas
              </span>
              <h3 className="text-xl font-black text-[#1a120b] mt-0.5">
                Pistas y Picaderos del Centro
              </h3>
            </div>
            <span className="text-xs font-bold text-[#8a6e57] bg-[#f0eae0] px-3 py-1 rounded-xl self-start sm:self-auto">
              3 pistas activas registradas
            </span>
          </div>

          {/* Arena Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {arenas.map(a => (
              <button
                key={a.id}
                onClick={() => setSelectedArena(a.id)}
                className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between space-y-2 ${
                  selectedArena === a.id
                    ? 'bg-[#0b2818] text-white border-[#0b2818] shadow-md'
                    : 'bg-[#faf8f5] border-[#e8ded3] text-[#2c1a0e] hover:border-[#164228]/40'
                }`}
              >
                <div>
                  <span className={`text-[10px] font-bold block ${selectedArena === a.id ? 'text-[#c9e8d4]' : 'text-[#8a6e57]'}`}>
                    {a.discipline}
                  </span>
                  <strong className="text-sm font-black block leading-snug mt-0.5">
                    {a.name}
                  </strong>
                </div>

                <div className="pt-2 border-t border-current/10 flex items-center justify-between text-[11px]">
                  <span>{a.dimensions}</span>
                  <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                    selectedArena === a.id ? 'bg-white/20 text-white' : 'bg-[#e8f5e9] text-[#164228]'
                  }`}>
                    {a.status.split('·')[0]}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Selected Arena Details Box */}
          {(() => {
            const current = arenas.find(a => a.id === selectedArena) || arenas[0];
            return (
              <div className="p-5 rounded-2xl bg-[#faf8f5] border border-[#e8ded3] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-[#164228]">Detalle de Pista Seleccionada:</span>
                  <h4 className="text-base font-black text-[#1a120b]">{current.name}</h4>
                  <p className="text-[11px] text-[#5a3e2b]">
                    Superficie: <strong>{current.surface}</strong> · Dimensiones: <strong>{current.dimensions}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <div className="bg-white p-2.5 rounded-xl border border-[#e8ded3] text-left">
                    <span className="text-[9px] text-[#8a6e57] block font-bold">PROFESOR A CARGO</span>
                    <strong className="text-xs text-[#1a120b]">{current.currentTeacher}</strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-[#e8ded3] text-left">
                    <span className="text-[9px] text-[#8a6e57] block font-bold">JINETES EN TURNO</span>
                    <strong className="text-xs text-[#164228]">{current.riders}</strong>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* 4 Large Equestrian Visual Cards with High-End Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {equestrianHighlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-[#d8c7b3] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group"
            >
              {/* Photo Area with Overlay Badges */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#0b2818]/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1 rounded-full bg-[#0b2818]/90 text-[#faf8f5] text-[10px] font-black uppercase tracking-wider backdrop-blur-md border border-white/20 shadow-xs">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Stats Chip inside photo */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-3 py-1 rounded-xl border border-white/30">
                    {item.stats}
                  </span>
                  <span className="text-xs text-[#faf8f5]/90 font-medium">
                    Gestión Integral Equeli
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <h3 className="text-xl sm:text-2xl font-black text-[#1a120b] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold text-[#164228]">
                    {item.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5a3e2b] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    {item.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-center space-x-2 text-xs text-[#4a2e19]">
                        <Check className="w-3.5 h-3.5 text-[#164228] shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#f0e8dc] flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#8a6e57]">
                    100% integrado a la plataforma
                  </span>
                  <button
                    onClick={() => loginAs('admin')}
                    className="text-xs font-black text-[#164228] hover:text-[#0b2818] flex items-center space-x-1 hover:underline cursor-pointer"
                  >
                    <span>Ver en la demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Center Editorial Quote Banner with Deep British Green Elegance */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0b2818] via-[#133e26] to-[#0b2818] text-white p-8 sm:p-14 relative overflow-hidden shadow-2xl max-w-5xl mx-auto border border-[#205234]">
          <div className="absolute -right-16 -bottom-16 w-96 h-96 bg-[#c48b57]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-[#d8c7b3] block">
              Filosofía Ecuestre Equeli
            </span>

            <blockquote className="font-serif-heading italic text-2xl sm:text-4xl font-normal leading-tight text-[#faf8f5]">
              "Menos administración, más tiempo con los caballos."
            </blockquote>

            <p className="text-xs sm:text-sm text-[#e8ded3] leading-relaxed pt-1">
              Desarrollado para que el director, los instructores y los encargados de pista no pasen sus tardes rellenando planillas de cálculo o persiguiendo pagos en WhatsApp, sino entrenando jinetes, supervisando la salud de los caballos y disfrutando de la vida ecuestre.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setCurrentView('login')}
                className="px-6 py-3.5 rounded-2xl bg-[#ede5d8] hover:bg-white text-[#1a120b] font-black text-xs sm:text-sm transition shadow-md active:scale-95 cursor-pointer"
              >
                Probar Demo de Centro Ecuestre
              </button>

              <button
                onClick={() => loginAs('teacher')}
                className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/30 transition cursor-pointer"
              >
                Ingreso como Instructor de Pista →
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
