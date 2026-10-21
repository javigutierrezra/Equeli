import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export const DemoCalloutSection: React.FC = () => {
  const { setCurrentView, loginAs } = useEqueli();

  return (
    <section className="relative py-20 sm:py-28 text-center px-4 overflow-hidden bg-gradient-to-b from-[#0b2818] via-[#0e2f1d] to-[#081f13] text-white">
      {/* Background authentic equestrian photo with deep forest overlay */}
      <img
        src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1600&q=80"
        alt="Caballo en prado al atardecer"
        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#06180e] via-transparent to-[#0b2818]/80" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#ede5d8] text-xs font-black uppercase tracking-wider shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#e8d5b5]" />
          <span>Demostración en Vivo para Centros Ecuestres</span>
        </div>

        <h3 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#faf8f5] tracking-tight uppercase leading-tight">
          Menos administración, <br />
          <span className="font-serif-heading font-normal italic lowercase text-[#e8d5b5] block sm:inline mt-1 sm:mt-0">
            más tiempo con los caballos.
          </span>
        </h3>

        <p className="text-[#e8ded3] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Explora cómo organizar las clases de salto y doma, supervisar los boxes, controlar los bonos de sesiones y mantener los pagos al día sin esfuerzo.
        </p>

        {/* CTA Launch Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3 max-w-lg mx-auto">
          <button
            onClick={() => setCurrentView('login')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#ede5d8] hover:bg-white text-[#0b2818] font-black text-sm sm:text-base shadow-xl shadow-black/25 transition active:scale-95 flex items-center justify-center space-x-2.5 cursor-pointer"
          >
            <span>Acceso a la Demo Interactiva</span>
            <ArrowRight className="w-4 h-4 text-[#0b2818]" />
          </button>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              onClick={() => loginAs('admin')}
              className="flex-1 sm:flex-initial px-4 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>👑 Admin</span>
            </button>
            <button
              onClick={() => loginAs('teacher')}
              className="flex-1 sm:flex-initial px-4 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>🎓 Profesor</span>
            </button>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-center space-x-2 text-xs text-[#d8c7b3]">
          <ShieldCheck className="w-4 h-4 text-[#c9e8d4]" />
          <span>Acceso instantáneo con datos reales precargados · Sin registro de tarjeta</span>
        </div>

      </div>
    </section>
  );
};
