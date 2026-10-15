import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export const DemoCalloutSection: React.FC = () => {
  const { setCurrentView, loginAs } = useEqueli();

  return (
    <section className="py-20 bg-[#ede5d8]/70 border-t border-[#d8c7b3] text-center px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white border border-[#d8c7b3] text-[#164228] text-xs font-bold uppercase tracking-wider shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#164228]" />
          <span>Demostración en Vivo</span>
        </div>

        <h3 className="text-3xl sm:text-5xl font-black text-[#2c1a0e] tracking-tight">
          ¿Quieres conocer Equeli en acción?
        </h3>

        <p className="text-[#5a3e2b] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Explora cómo puedes organizar las clases, controlar las sesiones y mantener los pagos de tu centro ecuestre en un solo lugar.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3 max-w-md mx-auto">
          <button
            onClick={() => setCurrentView('login')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#164228] hover:bg-[#113320] text-white font-black text-sm sm:text-base shadow-xl shadow-[#164228]/20 transition active:scale-95 flex items-center justify-center space-x-2.5 focus:outline-none focus:ring-2 focus:ring-[#164228]/50"
          >
            <span>Acceso a la demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => loginAs('admin')}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-[#ede5d8] text-[#2c1a0e] font-black text-xs sm:text-sm border border-[#d8c7b3] transition shadow-xs flex items-center justify-center space-x-2"
          >
            <span>Ingreso rápido como Administrador</span>
          </button>
        </div>

        <div className="pt-2 flex items-center justify-center space-x-2 text-xs text-[#7a5c43]">
          <ShieldCheck className="w-4 h-4 text-[#164228]" />
          <span>Acceso instantáneo con datos precargados · Sin registro de tarjeta</span>
        </div>

      </div>
    </section>
  );
};
