import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  FolderTree,
  Clock,
  ShieldCheck,
  CalendarCheck,
  TrendingUp,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const { setCurrentView } = useEqueli();

  const benefits = [
    {
      icon: FolderTree,
      title: 'Centralizar la información',
      desc: 'Alumnos, caballos, clases, pagos y profesores reunidos en un único sistema. Olvídate de cuadernos de notas, planillas desactualizadas o mensajes perdidos en chats.'
    },
    {
      icon: Clock,
      title: 'Reducir el trabajo manual',
      desc: 'Pasa lista de asistencia en la pista desde el celular o tablet en pocos segundos. Equeli descuenta automáticamente la sesión del bono correspondiente.'
    },
    {
      icon: ShieldCheck,
      title: 'Control estricto de sesiones y pagos',
      desc: 'Diferencia con total claridad las clases ya realizadas del dinero efectivamente cobrado. Evita confusiones, cobros omitidos o sesiones descontadas dos veces.'
    },
    {
      icon: CalendarCheck,
      title: 'Facilitar la organización de clases',
      desc: 'Profesores y administradores coordinan horarios sin solapamientos en las pistas, cuidando la carga de trabajo de los caballos de tanda.'
    },
    {
      icon: TrendingUp,
      title: 'Información útil para decidir',
      desc: 'Conoce en cualquier momento cuántos alumnos activos tienes, el saldo de cuotas pendientes y el volumen de actividad de tu centro ecuestre.'
    }
  ];

  return (
    <section id="beneficios" className="py-20 bg-[#f4eee6]/60 border-t border-[#e8ded3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-black px-3.5 py-1 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] uppercase tracking-wider">
            Ventajas Operativas
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#2c1a0e] tracking-tight">
            ¿Por qué elegir Equeli en tu centro ecuestre?
          </h2>
          <p className="text-[#5a3e2b] text-sm sm:text-base leading-relaxed">
            Beneficios concretos diseñados para resolver los problemas habituales en la administración de escuelas de equitación y clubes hípicos.
          </p>
        </div>

        {/* Benefits Grid + Visual Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: 5 Structured Benefit Cards */}
          <div className="lg:col-span-7 space-y-4">
            {benefits.map((b, idx) => {
              const IconComp = b.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-[#e8ded3] hover:border-[#164228]/40 transition shadow-2xs flex items-start space-x-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] border border-[#c8e6c9] flex items-center justify-center text-[#164228] shrink-0 mt-0.5">
                    <IconComp className="w-5 h-5 text-[#164228]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-black text-[#2c1a0e]">
                      {b.title}
                    </h3>
                    <p className="text-xs text-[#5a3e2b] leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Authentic Equestrian Facility Photo with Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl overflow-hidden border border-[#d8c7b3] shadow-xl relative min-h-[420px] bg-[#164228]/10 group">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Paris_Eiffel_Jumping_2018_-_Sergio_Alvarez_Moya_et_Carlo_02.jpg"
                alt="Jinete y caballo en salto de obstáculos en concurso ecuestre"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#164228]/85 via-transparent to-black/20"></div>

              <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/95 backdrop-blur-md rounded-2xl border border-white/40 space-y-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#164228] block">
                  Propuesta de Valor
                </span>
                <p className="text-sm font-bold text-[#2c1a0e] leading-snug">
                  "Menos tiempo administrando, más tiempo con los caballos."
                </p>
                <div className="pt-1 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-[#7a5c43]">Disponible en Chile</span>
                  <button
                    onClick={() => setCurrentView('login')}
                    className="text-[#164228] font-black hover:underline flex items-center space-x-1"
                  >
                    <span>Probar la demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
