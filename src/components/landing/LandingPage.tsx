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
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentView } = useEqueli();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#2c1a0e] flex flex-col font-sans selection:bg-[#164228] selection:text-white">
      {/* Sección A: Encabezado */}
      <PublicNavbar />

      <main className="flex-1">
        {/* Sección B: Portada principal con titular y fotos de equitación */}
        <LandingHero />

        {/* Sección Ecuestre: Vida en el centro ecuestre, caballos, cuadras y pistas */}
        <EquestrianShowcaseSection />

        {/* Sección C: Funcionalidades */}
        <FeaturesSection />

        {/* Sección D: Beneficios */}
        <BenefitsSection />

        {/* Sección E: Planes y precios */}
        <PricingSection />

        {/* Sección F: Preguntas frecuentes oficiales (12 preguntas) */}
        <FaqSection />

        {/* Sección G: Acceso a la demo */}
        <DemoCalloutSection />

        {/* Sección H: Contacto */}
        <ContactSection />
      </main>

      {/* Sección H: Pie de página */}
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
                Navegación
              </span>
              <ul className="space-y-1.5 font-bold text-[#5a3e2b]">
                <li>
                  <button onClick={() => scrollTo('inicio')} className="hover:text-[#164228] transition">
                    Inicio
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo('funcionalidades')} className="hover:text-[#164228] transition">
                    Funcionalidades
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo('beneficios')} className="hover:text-[#164228] transition">
                    Beneficios
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo('planes')} className="hover:text-[#164228] transition">
                    Planes y Precios (CLP)
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo('faq')} className="hover:text-[#164228] transition">
                    Preguntas Frecuentes
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo('contacto')} className="hover:text-[#164228] transition">
                    Contacto Directo
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('login')} className="text-[#164228] hover:underline flex items-center space-x-1 pt-1">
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
