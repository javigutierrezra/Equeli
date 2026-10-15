import React from 'react';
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
  MapPin
} from 'lucide-react';

export const EquestrianShowcaseSection: React.FC = () => {
  const { setCurrentView, loginAs } = useEqueli();

  const equestrianHighlights = [
    {
      title: 'Escuela de Salto y Doma Clásica',
      subtitle: 'Entrenamiento técnico para todos los niveles',
      description: 'Organiza tandas formativas infantiles, clases individuales de salto y sesiones de asiento con control automático de cupos por pista y asignación de caballos.',
      badge: 'Pista de Concurso & Picadero',
      image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
      stats: 'Hasta 6 jinetes por tanda'
    },
    {
      title: 'Bienestar Equino & Control de Carga',
      subtitle: 'Protocolo de salud para caballos de tanda',
      description: 'Supervisa los minutos de trabajo diario de cada ejemplar (máximo 120 min/día) y cuenta de saltos para prevenir sobreesfuerzos, lesiones articulares y cojeras.',
      badge: 'Salud & Veterinaria',
      image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1200&q=80',
      stats: 'Ciclo de herraje cada 5 sem.'
    },
    {
      title: 'Boxes, Cuadras & Pensionistas',
      subtitle: 'Alojamiento de primer nivel para propietarios',
      description: 'Gestión individual de camas de viruta, dietas personalizadas para mozos, control de herrador y liquidación mensual de pensiones en moneda nacional (CLP).',
      badge: 'Caballerizas & Cuadras',
      image: 'https://images.unsplash.com/photo-1566251037378-5e04e3bec343?auto=format&fit=crop&w=1200&q=80',
      stats: 'Capacidad y dietas al día'
    },
    {
      title: 'Comunidad de Jinetes & Apoderados',
      subtitle: 'Coordinación directa y transparente',
      description: 'Fichas administrativas claras con saldo de sesiones disponibles, fecha de vencimiento y envío de confirmaciones o recordatorios directamente por WhatsApp.',
      badge: 'WhatsApp Integrado',
      image: 'https://images.unsplash.com/photo-1509205477838-a534e43a849f?auto=format&fit=crop&w=1200&q=80',
      stats: '+56 9 WhatsApp directo'
    }
  ];

  return (
    <section id="centro-ecuestre" className="py-20 bg-[#f7f4ee] border-t border-[#e8ded3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#ede5d8] border border-[#d8c7b3] text-[#4a2e19] text-xs font-black uppercase tracking-wider shadow-2xs">
            <span className="text-sm">🐎</span>
            <span>Un Centro Ecuestre Profesional, Conectado y en Orden</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[#2c1a0e] tracking-tight">
            Diseñado para el ritmo real de las pistas y cuadras
          </h2>

          <p className="text-[#5a3e2b] text-sm sm:text-base leading-relaxed">
            Desde la iniciación infantil hasta los binomios de alta competencia. Equeli te entrega el orden administrativo para que profesores, mozos y administradores se concentren en los caballos.
          </p>
        </div>

        {/* 4 Large Equestrian Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {equestrianHighlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-[#d8c7b3] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group"
            >
              {/* Photo Area with Overlay Badges */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#164228]/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>

                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#164228]/90 text-[#faf8f5] text-[11px] font-black uppercase tracking-wider backdrop-blur-md border border-white/20 shadow-xs">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Stats Chip inside photo */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-3 py-1 rounded-xl border border-white/30">
                    {item.stats}
                  </span>
                  <span className="text-xs text-[#faf8f5]/90 font-medium">
                    Gestión Equeli
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-black text-[#2c1a0e] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold text-[#164228]">
                    {item.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5a3e2b] leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#f0e8dc] flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#7a5c43]">
                    100% integrado a la plataforma
                  </span>
                  <button
                    onClick={() => setCurrentView('login')}
                    className="text-xs font-black text-[#164228] hover:text-[#113320] flex items-center space-x-1 hover:underline"
                  >
                    <span>Ver en la demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Center Quote Banner with Forest Elegance */}
        <div className="rounded-3xl bg-[#164228] text-white p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute -right-12 -bottom-12 w-96 h-96 bg-[#4a7c59]/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-[#d8c7b3] block">
              Filosofía Ecuestre Equeli
            </span>

            <blockquote className="text-2xl sm:text-4xl font-black leading-tight text-[#faf8f5]">
              "Menos administración, más tiempo con los caballos."
            </blockquote>

            <p className="text-xs sm:text-sm text-[#e8ded3] leading-relaxed pt-1">
              Desarrollado para que el director, los instructores y los encargados de pista no pasen sus tardes rellenando planillas de cálculo, sino entrenando jinetes, supervisando la salud de los caballos y disfrutando de la vida ecuestre.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setCurrentView('login')}
                className="px-6 py-3 rounded-2xl bg-[#ede5d8] hover:bg-white text-[#2c1a0e] font-black text-xs sm:text-sm transition shadow-md active:scale-95"
              >
                Probar Demo de Centro Ecuestre
              </button>

              <button
                onClick={() => loginAs('teacher')}
                className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/30 transition"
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
