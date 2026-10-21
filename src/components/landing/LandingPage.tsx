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
import { Phone, Mail, MapPin, ArrowRight, Home, ChevronRight, ChevronLeft, Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentView, publicPage, setPublicPage } = useEqueli();

  const pageTitles: Record<string, { title: string; subtitle: string; icon: string; category: string }> = {
    'centro-ecuestre': {
      category: 'Infraestructura & Bienestar',
      title: 'Centro Ecuestre, Pistas & Cuadras',
      subtitle: 'Instalaciones, picaderos, boxes, tandas y protocolo de bienestar animal.',
      icon: '🐎'
    },
    'funcionalidades': {
      category: 'Módulos del Sistema',
      title: 'Funcionalidades Integradas',
      subtitle: 'Clases en pista, asistencias con descuento de bonos, alumnos, pagos y WhatsApp.',
      icon: '📋'
    },
    'beneficios': {
      category: 'Propuesta de Valor',
      title: 'Beneficios Operativos Reales',
      subtitle: 'Menos tiempo en planillas y cobranzas manuales, más tiempo con los caballos.',
      icon: '⭐'
    },
    'planes': {
      category: 'Tarifas Transparentes',
      title: 'Planes y Precios (CLP)',
      subtitle: 'Valores en pesos chilenos. 100% de funcionalidades incluidas en todos los planes.',
      icon: '🇨🇱'
    },
    'faq': {
      category: 'Resolución de Dudas',
      title: 'Preguntas Frecuentes',
      subtitle: 'Respuestas claras sobre la plataforma de gestión ecuestre para clubes en Chile.',
      icon: '❓'
    },
    'contacto': {
      category: 'Atención Directa',
      title: 'Contacto en Chile',
      subtitle: 'Asesoría y atención personalizada para administradores, directores e instructores.',
      icon: '📞'
    }
  };

  const currentMeta = pageTitles[publicPage];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a120b] flex flex-col font-sans selection:bg-[#0b2818] selection:text-[#faf8f5]">
      {/* Sección A: Header & Navbar */}
      <PublicNavbar />

      <main className="flex-1">
        {/* Banner editorial para subpáginas dedicadas */}
        {publicPage !== 'inicio' && currentMeta && (
          <div className="bg-gradient-to-r from-[#0b2818] via-[#133e26] to-[#0b2818] text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#235839] relative overflow-hidden shadow-md">
            <div className="absolute right-0 top-0 w-96 h-96 bg-[#c48b57]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              
              <div className="space-y-2 max-w-2xl">
                {/* Breadcrumbs */}
                <div className="flex items-center space-x-2 text-xs text-[#d8c7b3]">
                  <button
                    onClick={() => {
                      setPublicPage('inicio');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white flex items-center space-x-1 font-bold cursor-pointer transition"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>Inicio</span>
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-[#8a6e57]" />
                  <span className="text-[#c9e8d4] font-semibold">{currentMeta.category}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#8a6e57]" />
                  <span className="text-white font-black truncate">{currentMeta.title}</span>
                </div>

                <div className="pt-1">
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#faf8f5] flex items-center space-x-3">
                    <span>{currentMeta.icon}</span>
                    <span>{currentMeta.title}</span>
                  </h1>
                  <p className="text-xs sm:text-sm text-[#e8ded3] mt-1 leading-relaxed">
                    {currentMeta.subtitle}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 shrink-0">
                <button
                  onClick={() => {
                    setPublicPage('inicio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-[#faf8f5] hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center space-x-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Volver al Inicio</span>
                </button>

                <button
                  onClick={() => setCurrentView('login')}
                  className="text-xs font-black bg-[#ede5d8] hover:bg-white text-[#0b2818] px-4 py-2 rounded-xl shadow-md transition flex items-center space-x-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#0b2818]" />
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

      {/* LUXURY EQUESTRIAN FOOTER */}
      <footer className="bg-[#071b10] text-[#e8ded3] border-t border-[#1a3825] py-14 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Brand column (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <EqueliLogo
                size="md"
                textColor="text-white"
                subtext="Software de Gestión Ecuestre en Chile"
              />
              <p className="text-xs text-[#c5b8a5] max-w-sm leading-relaxed">
                Plataforma integral diseñada para escuelas de equitación, clubes de salto y centros ecuestres en Chile. Organiza clases, profesores, jinetes, caballos, asistencias y pagos en un solo lugar.
              </p>
              <p className="font-serif-heading italic text-sm text-[#e8d5b5]">
                "Menos administración, más tiempo con los caballos."
              </p>
              <div className="pt-2 flex items-center space-x-2 text-[11px] text-[#8ea896]">
                <ShieldCheck className="w-4 h-4 text-[#25D366]" />
                <span>Datos protegidos · Servidores seguros en la nube</span>
              </div>
            </div>

            {/* Navigation links (4 cols) */}
            <div className="md:col-span-3 space-y-2.5">
              <span className="text-xs font-black uppercase text-[#faf8f5] tracking-wider block mb-3">
                Páginas del Sistema
              </span>
              <ul className="space-y-2 font-semibold text-[#c5b8a5]">
                <li>
                  <button onClick={() => { setPublicPage('inicio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition cursor-pointer">
                    Inicio
                  </button>
                </li>
                <li>
                  <button onClick={() => { setPublicPage('centro-ecuestre'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition cursor-pointer">
                    Centro Ecuestre & Pistas
                  </button>
                </li>
                <li>
                  <button onClick={() => { setPublicPage('funcionalidades'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition cursor-pointer">
                    Módulos y Funcionalidades
                  </button>
                </li>
                <li>
                  <button onClick={() => { setPublicPage('beneficios'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition cursor-pointer">
                    Beneficios Operativos
                  </button>
                </li>
                <li>
                  <button onClick={() => { setPublicPage('planes'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition cursor-pointer">
                    Planes y Precios (CLP)
                  </button>
                </li>
                <li>
                  <button onClick={() => { setPublicPage('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition cursor-pointer">
                    Preguntas Frecuentes
                  </button>
                </li>
                <li>
                  <button onClick={() => { setPublicPage('contacto'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition cursor-pointer">
                    Contacto en Chile
                  </button>
                </li>
                <li className="pt-1">
                  <button onClick={() => setCurrentView('login')} className="text-[#e8d5b5] hover:text-white flex items-center space-x-1 cursor-pointer font-bold">
                    <span>Acceder a la demo interactiva</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact details (4 cols) */}
            <div className="md:col-span-4 space-y-3 text-xs">
              <span className="text-xs font-black uppercase text-[#faf8f5] tracking-wider block mb-3">
                Atención Directa en Chile
              </span>
              <div className="space-y-2.5 text-[#c5b8a5]">
                <div className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-[#25D366] shrink-0" />
                  <a
                    href="https://wa.me/56968449779?text=Hola%20Equeli,%20los%20contacto%20desde%20la%20web"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white font-mono font-bold transition"
                  >
                    +56 9 6844 9779 (WhatsApp)
                  </a>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-[#c48b57] shrink-0" />
                  <a
                    href="mailto:equeli.app@gmail.com"
                    className="hover:text-white font-mono transition"
                  >
                    equeli.app@gmail.com
                  </a>
                </div>
                <div className="flex items-center space-x-2.5">
                  <MapPin className="w-4 h-4 text-[#c48b57] shrink-0" />
                  <span>Santiago de Chile (Cobertura Nacional)</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/56968449779?text=Hola%20Equeli,%20me%20gustar%C3%ADa%20coordinar%20una%20demostraci%C3%B3n"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#143d24] hover:bg-[#1c5230] text-[#c9e8d4] font-bold text-xs transition border border-[#27643d]"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Hablar con un asesor ahora</span>
                </a>
              </div>
            </div>

          </div>

          {/* Bottom strip */}
          <div className="border-t border-[#1a3825] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8ea896]">
            <span>© 2026 Equeli · Software de Gestión para Centros Ecuestres en Chile.</span>
            <div className="flex items-center space-x-3 font-semibold text-[#d5c3aa]">
              <span>● Sistema 100% en la Nube</span>
              <span>·</span>
              <span>Disponible para todo Chile</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};
