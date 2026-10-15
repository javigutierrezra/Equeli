import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export const DemoCalloutSection: React.FC = () => {
  const { setCurrentView, loginAs } = useEqueli();

  return (
    <section className="relative py-24 text-center px-4 overflow-hidden bg-[#164228] text-white">
      {/* Background authentic equestrian photo with deep forest overlay */}
      <img
        src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1600&q=80"
        alt="Caballo en prado al atardecer"
        className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e2c1a] via-[#164228]/95 to-[#164228]/90"></div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#ede5d8] text-xs font-black uppercase tracking-wider shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#d8c7b3]" />
          <span>Demostración en Vivo para Centros Ecuestres</span>
        </div>

        <h3 className="text-3xl sm:text-5xl font-black text-[#faf8f5] tracking-tight uppercase">
          Menos administración, <br />
          <span className="text-[#d8c7b3]">más tiempo con los caballos.</span>
        </h3>

        <p className="text-[#e8ded3] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Explora cómo organizar las clases de salto y doma, supervisar los boxes, controlar los bonos de sesiones y mantener los pagos al día sin esfuerzo.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3 max-w-md mx-auto">
          <button
            onClick={() => setCurrentView('login')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#ede5d8] hover:bg-white text-[#2c1a0e] font-black text-sm sm:text-base shadow-xl shadow-black/20 transition active:scale-95 flex items-center justify-center space-x-2.5"
          >
            <span>Acceso a la demo interactiva</span>
            <ArrowRight className="w-4 h-4 text-[#164228]" />
          </button>

          <button
            onClick={() => loginAs('admin')}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition shadow-xs flex items-center justify-center space-x-2"
          >
            <span>Entrar como Administrador</span>
          </button>
        </div>

        <div className="pt-2 flex items-center justify-center space-x-2 text-xs text-[#d8c7b3]">
          <ShieldCheck className="w-4 h-4 text-[#d8c7b3]" />
          <span>Acceso instantáneo con datos reales precargados · Sin registro de tarjeta</span>
        </div>

      </div>
    </section>
  );
};
