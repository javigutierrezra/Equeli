import React from 'react';
import { PublicNavbar } from './PublicNavbar';
import { LandingHero } from './LandingHero';
import { EquestrianShowcaseSection } from './EquestrianShowcaseSection';
import { FeaturesSection } from './FeaturesSection';
import { BenefitsSection } from './BenefitsSection';
import { PricingSection } from './PricingSection';
import { FaqSection } from './FaqSection';
import { DemoCalloutSection } from './DemoCalloutSection';
import { ContactSection } from './ContactSection';
import { useEqueli } from '../../context/EqueliContext';
import { EqueliLogo } from '../common/EqueliLogo';
import { Phone, Mail, MapPin, ArrowRight, Home, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentView, publicPage, setPublicPage } = useEqueli();

  const pageTitles: Record<string, { title: string; subtitle: string; icon: string }> = {
    'centro-ecuestre': {
      title: 'Centro Ecuestre & Pistas',
      subtitle: 'Instalaciones, picaderos, boxes, tandas y protocolo de bienestar animal.',
      icon: '🐎'
    },
    'funcionalidades': {
      title: 'Módulos y Funcionalidades',
      subtitle: 'Clases, asistencias con descuento de bonos, alumnos, pagos y WhatsApp.',
      icon: '📋'
    },
    'beneficios': {
      title: 'Beneficios Operativos',
      subtitle: 'Menos tiempo en tareas manuales y planillas, más tiempo con los caballos.',
      icon: '⭐'
    },
    'planes': {
      title: 'Planes y Precios (CLP)',
      subtitle: 'Valores en pesos chilenos. 100% de funcionalidades incluidas en ambos planes.',
      icon: '🇨🇱'
    },
    'faq': {
      title: 'Preguntas Frecuentes',
      subtitle: 'Respuestas a todas las consultas sobre la plataforma de gestión ecuestre.',
      icon: '❓'
    },
    'contacto': {
      title: 'Contacto Directo en Chile',
      subtitle: 'Asesoría y atención para administradores, directores y profesores ecuestres.',
      icon: '📞'
    }
  };

  const currentMeta = pageTitles[publicPage];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#2c1a0e] flex flex-col font-sans selection:bg-[#164228] selection:text-white">
      {/* Sección A: Encabezado con selector de página activo */}
      <PublicNavbar />

      <main className="flex-1">
        {/* Banner de migas de pan y cabecera para subpáginas dedicadas */}
        {publicPage !== 'inicio' && currentMeta && (
          <div className="bg-[#ede5d8]/60 border-b border-[#d8c7b3] py-4 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-2 text-xs text-[#5a3e2b]">
                <button
                  onClick={() => setPublicPage('inicio')}
                  className="hover:text-[#164228] flex items-center space-x-1 font-bold cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Inicio</span>
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#8a6e57]" />
                <span className="font-black text-[#164228] flex items-center space-x-1">
                  <span>{currentMeta.icon}</span>
                  <span>{currentMeta.title}</span>
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setPublicPage('inicio')}
                  className="text-xs font-bold text-[#5a3e2b] hover:text-[#164228] flex items-center space-x-1 cursor-pointer px-2.5 py-1 rounded-lg hover:bg-white/60 transition"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Volver a Inicio</span>
                </button>

                <button
                  onClick={() => setCurrentView('login')}
                  className="text-xs font-black bg-[#164228] text-white px-3 py-1.5 rounded-xl shadow-2xs hover:bg-[#113320] transition flex items-center space-x-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-[#e2d6c5]" />
                  <span>Probar Demo</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Vista Condicional: Cada botón entra a su página dedicada */}
        {publicPage === 'inicio' && (
          <>
            <LandingHero />
            <DemoCalloutSection />
          </>
        )}

        {publicPage === 'centro-ecuestre' && (
          <>
            <EquestrianShowcaseSection />
            <DemoCalloutSection />
          </>
        )}

        {publicPage === 'funcionalidades' && (
          <>
            <FeaturesSection />
            <DemoCalloutSection />
          </>
        )}

        {publicPage === 'beneficios' && (
          <>
            <BenefitsSection />
            <DemoCalloutSection />
          </>
        )}

        {publicPage === 'planes' && (
          <>
            <PricingSection />
            <DemoCalloutSection />
          </>
        )}

        {publicPage === 'faq' && (
          <>
            <FaqSection />
            <DemoCalloutSection />
          </>
        )}

        {publicPage === 'contacto' && (
          <ContactSection />
        )}
      </main>

      {/* Sección H: Pie de página con navegación directa */}
      <footer className="bg-[#ede5d8] border-t border-[#d8c7b3] py-12 text-xs text-[#5a3e2b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Brand column (5 cols) */}
            <div className="md:col-span-5 space-y-3">
              <EqueliLogo size="md" subtext="Software de Gestión Ecuestre en Chile" />
              <p className="text-xs text-[#6b4e38] max-w-sm leading-relaxed mt-2">
                Plataforma integral para centros ecuestres, escuelas de equitación y clubes hípicos. Diseñada para ordenar clases, alumnos, asistencias, bonos y pagos en un solo lugar.
              </p>
              <p className="text-[11px] text-[#8a6e57] italic">
                "Menos tiempo administrando, más tiempo con los caballos."
              </p>
            </div>

            {/* Navigation links (4 cols) */}
            <div className="md:col-span-3 space-y-2">
              <span className="text-xs font-black uppercase text-[#2c1a0e] tracking-wider block mb-2">
                Páginas del Sitio
              </span>
              <ul className="space-y-1.5 font-bold text-[#5a3e2b]">
                <li>
                  <button onClick={() => setPublicPage('inicio')} className="hover:text-[#164228] transition cursor-pointer">
                    Inicio
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicPage('centro-ecuestre')} className="hover:text-[#164228] transition cursor-pointer">
                    Centro Ecuestre & Pistas
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicPage('funcionalidades')} className="hover:text-[#164228] transition cursor-pointer">
                    Funcionalidades
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicPage('beneficios')} className="hover:text-[#164228] transition cursor-pointer">
                    Beneficios
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicPage('planes')} className="hover:text-[#164228] transition cursor-pointer">
                    Planes y Precios (CLP)
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicPage('faq')} className="hover:text-[#164228] transition cursor-pointer">
                    Preguntas Frecuentes
                  </button>
                </li>
                <li>
                  <button onClick={() => setPublicPage('contacto')} className="hover:text-[#164228] transition cursor-pointer">
                    Contacto Directo
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('login')} className="text-[#164228] hover:underline flex items-center space-x-1 pt-1 cursor-pointer">
                    <span>Acceso a la demo</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact details (4 cols) */}
            <div className="md:col-span-4 space-y-2 text-xs">
              <span className="text-xs font-black uppercase text-[#2c1a0e] tracking-wider block mb-2">
                Contacto en Chile
              </span>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-[#164228] shrink-0" />
                  <a
                    href="https://wa.me/56968449779"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline font-mono font-bold"
                  >
                    +56 9 6844 9779 (WhatsApp)
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-[#164228] shrink-0" />
                  <a
                    href="mailto:equeli.app@gmail.com"
                    className="hover:underline font-mono"
                  >
                    equeli.app@gmail.com
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-[#164228] shrink-0" />
                  <span>Santiago de Chile</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom strip */}
          <div className="border-t border-[#d8c7b3] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#7a5c43]">
            <span>© 2026 Equeli. Plataforma de software para centros ecuestres en Chile.</span>
            <div className="flex items-center space-x-3 font-bold text-[#164228]">
              <span>● Sistema 100% en la nube</span>
              <span>·</span>
              <span>Disponible para todo Chile</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};
