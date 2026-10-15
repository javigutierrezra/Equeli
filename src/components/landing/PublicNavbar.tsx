import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { EqueliLogo } from '../common/EqueliLogo';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';

export const PublicNavbar: React.FC = () => {
  const { setCurrentView, loginAs } = useEqueli();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDemoAccess = () => {
    setMobileMenuOpen(false);
    setCurrentView('login');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#faf8f5]/95 backdrop-blur-md border-b border-[#e8ded3] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <EqueliLogo
              size="md"
              subtext="Gestión Ecuestre · Chile"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7 text-xs lg:text-sm font-semibold text-[#5a3e2b]">
            <button
              onClick={() => scrollTo('inicio')}
              className="hover:text-[#164228] transition py-1 focus:outline-none focus:ring-2 focus:ring-[#164228]/30 rounded-lg px-2"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollTo('centro-ecuestre')}
              className="hover:text-[#164228] transition py-1 focus:outline-none focus:ring-2 focus:ring-[#164228]/30 rounded-lg px-2 flex items-center space-x-1"
            >
              <span>Centro Ecuestre</span>
            </button>
            <button
              onClick={() => scrollTo('funcionalidades')}
              className="hover:text-[#164228] transition py-1 focus:outline-none focus:ring-2 focus:ring-[#164228]/30 rounded-lg px-2"
            >
              Funcionalidades
            </button>
            <button
              onClick={() => scrollTo('beneficios')}
              className="hover:text-[#164228] transition py-1 focus:outline-none focus:ring-2 focus:ring-[#164228]/30 rounded-lg px-2"
            >
              Beneficios
            </button>
            <button
              onClick={() => scrollTo('planes')}
              className="hover:text-[#164228] transition py-1 focus:outline-none focus:ring-2 focus:ring-[#164228]/30 rounded-lg px-2"
            >
              Planes
            </button>
            <button
              onClick={() => scrollTo('faq')}
              className="hover:text-[#164228] transition py-1 focus:outline-none focus:ring-2 focus:ring-[#164228]/30 rounded-lg px-2"
            >
              Preguntas
            </button>
            <button
              onClick={() => scrollTo('contacto')}
              className="hover:text-[#164228] transition py-1 focus:outline-none focus:ring-2 focus:ring-[#164228]/30 rounded-lg px-2"
            >
              Contacto
            </button>
          </nav>

          {/* Right Action: Demo Access */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={handleDemoAccess}
              className="px-3.5 py-2 text-xs font-bold text-[#5a3e2b] hover:text-[#2c1a0e] transition rounded-xl hover:bg-[#ede5d8]"
            >
              Iniciar sesión
            </button>

            <button
              onClick={handleDemoAccess}
              className="flex items-center space-x-2 bg-[#164228] hover:bg-[#113320] text-white font-extrabold px-4 lg:px-5 py-2.5 rounded-2xl text-xs sm:text-sm shadow-md shadow-[#164228]/20 transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#164228]/50"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#e2d6c5]" />
              <span>Acceso a la demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={handleDemoAccess}
              className="text-xs bg-[#164228] text-white px-3 py-1.5 rounded-xl font-black shadow-xs"
            >
              Demo
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="p-2 rounded-xl text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8] transition focus:outline-none focus:ring-2 focus:ring-[#164228]/40"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#faf8f5] border-b border-[#e8ded3] px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-lg">
          <nav className="flex flex-col space-y-2 text-sm font-bold text-[#5a3e2b]">
            <button
              onClick={() => scrollTo('inicio')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-[#ede5d8] transition text-[#2c1a0e]"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollTo('centro-ecuestre')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-[#ede5d8] transition text-[#2c1a0e]"
            >
              Centro Ecuestre & Pistas
            </button>
            <button
              onClick={() => scrollTo('funcionalidades')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-[#ede5d8] transition text-[#2c1a0e]"
            >
              Funcionalidades
            </button>
            <button
              onClick={() => scrollTo('beneficios')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-[#ede5d8] transition text-[#2c1a0e]"
            >
              Beneficios
            </button>
            <button
              onClick={() => scrollTo('planes')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-[#ede5d8] transition text-[#2c1a0e]"
            >
              Planes y Precios (CLP)
            </button>
            <button
              onClick={() => scrollTo('faq')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-[#ede5d8] transition text-[#2c1a0e]"
            >
              Preguntas Frecuentes
            </button>
            <button
              onClick={() => scrollTo('contacto')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-[#ede5d8] transition text-[#2c1a0e]"
            >
              Contacto
            </button>
          </nav>

          <div className="pt-3 border-t border-[#e8ded3] space-y-2">
            <button
              onClick={handleDemoAccess}
              className="w-full py-3 rounded-xl bg-[#164228] text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-md shadow-[#164228]/20"
            >
              <span>Acceso a la demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleDemoAccess}
              className="w-full py-2.5 rounded-xl bg-white border border-[#e8ded3] text-[#5a3e2b] font-bold text-xs"
            >
              Iniciar sesión
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
