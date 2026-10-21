import React, { useState, useEffect } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { EqueliLogo } from '../common/EqueliLogo';
import { Menu, X, ArrowRight, Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';

export const PublicNavbar: React.FC = () => {
  const { setCurrentView, publicPage, setPublicPage } = useEqueli();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: 'inicio' | 'centro-ecuestre' | 'funcionalidades' | 'beneficios' | 'planes' | 'faq' | 'contacto') => {
    setMobileMenuOpen(false);
    setPublicPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDemoAccess = () => {
    setMobileMenuOpen(false);
    setCurrentView('login');
  };

  const navItems: { id: 'inicio' | 'centro-ecuestre' | 'funcionalidades' | 'beneficios' | 'planes' | 'faq' | 'contacto'; label: string; badge?: string }[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'centro-ecuestre', label: 'Centro Ecuestre' },
    { id: 'funcionalidades', label: 'Funcionalidades' },
    { id: 'beneficios', label: 'Beneficios' },
    { id: 'planes', label: 'Planes', badge: 'CLP' },
    { id: 'faq', label: 'Preguntas' },
    { id: 'contacto', label: 'Contacto' }
  ];

  return (
    <>
      {/* Top Announcement Micro-Bar */}
      <div className="bg-[#0b2818] text-[#f4efe8] text-[11px] py-1.5 px-4 font-medium border-b border-[#1b432a] relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 truncate">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-[#1b4d2f] text-[#c9e8d4] border border-[#2b6643]">
              Chile 🇨🇱
            </span>
            <span className="truncate">
              Software de gestión integral para centros ecuestres, escuelas de salto y doma clásica
            </span>
          </div>

          <div className="hidden sm:flex items-center space-x-4 shrink-0 text-[11px]">
            <a
              href="https://wa.me/56968449779?text=Hola%20Equeli,%20quiero%20conocer%20la%20plataforma%20para%20mi%20centro%20ecuestre"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d5c3aa] hover:text-white flex items-center space-x-1 font-semibold transition"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp Directo +56 9 6844 9779</span>
            </a>
            <span className="text-[#3b6348]">·</span>
            <button
              onClick={handleDemoAccess}
              className="text-[#e8d5b5] hover:text-white font-bold transition flex items-center space-x-1 cursor-pointer"
            >
              <span>Demo sin registro</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Frosted Glass Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#faf8f5]/90 backdrop-blur-xl border-b border-[#e8ded3]/80 shadow-[0_8px_30px_rgb(26,18,11,0.06)]'
            : 'bg-[#faf8f5]/80 backdrop-blur-md border-b border-[#e8ded3]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo with Equestrian Luxury Accent */}
            <div className="flex items-center space-x-3 cursor-pointer select-none">
              <EqueliLogo
                size="md"
                subtext="Software Ecuestre · Chile"
                onClick={() => handleNavClick('inicio')}
              />
            </div>

            {/* Desktop Navigation Links (Pill Style with Micro-Transitions) */}
            <nav className="hidden lg:flex items-center bg-[#f0eae0]/60 p-1.5 rounded-2xl border border-[#e2d8cb] space-x-1 text-xs font-semibold text-[#5a3e2b]">
              {navItems.map((item) => {
                const isActive = publicPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3.5 py-1.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-1.5 relative ${
                      isActive
                        ? 'bg-[#0b2818] text-[#faf8f5] font-black shadow-xs'
                        : 'text-[#4a2e19] hover:text-[#0b2818] hover:bg-white/80'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-black uppercase ${
                        isActive
                          ? 'bg-[#c9e8d4] text-[#0b2818]'
                          : 'bg-[#0b2818]/10 text-[#0b2818]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Action: Demo Access & Login */}
            <div className="hidden sm:flex items-center space-x-3">
              <button
                onClick={handleDemoAccess}
                className="px-3.5 py-2 text-xs font-bold text-[#5a3e2b] hover:text-[#0b2818] transition rounded-xl hover:bg-[#ede5d8]/70 cursor-pointer"
              >
                Ingresar
              </button>

              <button
                onClick={handleDemoAccess}
                className="group relative inline-flex items-center space-x-2 bg-gradient-to-r from-[#0b2818] via-[#133e26] to-[#0b2818] hover:from-[#133e26] hover:to-[#1a4e30] text-white font-extrabold px-5 py-2.5 rounded-2xl text-xs sm:text-sm shadow-md shadow-[#0b2818]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#0b2818]/25 active:scale-95 cursor-pointer border border-[#235839]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#e8d5b5] animate-pulse" />
                <span>Probar Demo</span>
                <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                onClick={handleDemoAccess}
                className="text-xs bg-[#0b2818] text-white px-3 py-1.5 rounded-xl font-black shadow-xs cursor-pointer flex items-center space-x-1"
              >
                <Sparkles className="w-3 h-3 text-[#e8d5b5]" />
                <span>Demo</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                className="p-2 rounded-xl text-[#4a2e19] hover:text-[#0b2818] hover:bg-[#ede5d8] transition focus:outline-none cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Accessible Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#faf8f5] border-b border-[#e8ded3] px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-fade-in">
            <div className="text-[10px] font-black uppercase tracking-wider text-[#8a6e57] px-2">
              Páginas del Sistema
            </div>
            <nav className="flex flex-col space-y-1 text-sm font-bold text-[#4a2e19]">
              {navItems.map((item) => {
                const isActive = publicPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left py-2.5 px-3.5 rounded-xl transition flex items-center justify-between ${
                      isActive
                        ? 'bg-[#0b2818] text-white font-black'
                        : 'hover:bg-[#ede5d8] text-[#2c1a0e]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-[#ede5d8] text-[#0b2818]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#e8ded3] space-y-2">
              <button
                onClick={handleDemoAccess}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0b2818] to-[#164228] text-white font-black text-sm flex items-center justify-center space-x-2 shadow-lg shadow-[#0b2818]/20 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#e8d5b5]" />
                <span>Explorar Demo Interactiva</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://wa.me/56968449779?text=Hola%20Equeli,%20quiero%20información%20sobre%20el%20software"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-2xl bg-white border border-[#25D366] text-[#128C7E] font-bold text-xs flex items-center justify-center space-x-2 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Hablar por WhatsApp (+56 9 6844 9779)</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
