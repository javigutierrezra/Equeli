import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  FolderTree,
  Clock,
  ShieldCheck,
  CalendarCheck,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Zap
} from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const { setCurrentView } = useEqueli();

  const comparisonRows = [
    {
      aspect: 'Registro de Asistencia',
      before: 'Libreta de papel en la pista o planillas que se actualizan días después.',
      withEqueli: '1 clic desde el celular al pie de pista. Descuento automático e inmediato del bono.'
    },
    {
      aspect: 'Control de Bonos y Sesiones',
      before: 'Discusiones frecuentes con apoderados sobre cuántas clases quedan o si asistieron.',
      withEqueli: 'Historial transparente e irrefutable con fecha, hora, caballo y notas del profesor.'
    },
    {
      aspect: 'Cobranza y Mensualidades',
      before: 'Revisar cartolas bancarias manualmente y enviar recordatorios informales por chat.',
      withEqueli: 'Estado de deuda al instante con botón directo de cobranza por WhatsApp en 1 clic.'
    },
    {
      aspect: 'Salud y Carga del Caballo',
      before: 'Sin control de fatiga: caballos sobreentrenados o con herrajes vencidos por descuido.',
      withEqueli: 'Límite programado de 120 min/día, contador de saltos y alerta de herrajes.'
    },
    {
      aspect: 'Tiempo del Director / Profesor',
      before: 'Tardes enteras perdidas en cuadrar horas y responder mensajes sobre horarios.',
      withEqueli: 'Menos administración y estrés. Más tiempo entrenando y disfrutando con los caballos.'
    }
  ];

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
    <section id="beneficios" className="py-16 sm:py-24 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-black px-3.5 py-1 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] uppercase tracking-wider inline-flex items-center space-x-1.5">
            <Zap className="w-3.5 h-3.5 text-[#164228]" />
            <span>Ventajas Operativas Demostrables</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#1a120b] tracking-tight">
            ¿Por qué transformar la gestión de tu centro con Equeli?
          </h2>
          <p className="text-[#5a3e2b] text-base leading-relaxed">
            Beneficios concretos diseñados para resolver los problemas reales que enfrentan a diario los clubes hípicos y escuelas de equitación en Chile.
          </p>
        </div>

        {/* COMPARISON TABLE: ANTES VS CON EQUELI */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-[#d8c7b3] shadow-lg overflow-hidden p-6 sm:p-8 space-y-6">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-[10px] font-black uppercase text-[#164228] tracking-wider">
              Comparativa de Operación Diaria
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#1a120b]">
              El cambio real en tu centro ecuestre
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-[#e8ded3] text-[11px] font-black uppercase text-[#8a6e57]">
                  <th className="py-3 px-3 w-1/4">Área Operativa</th>
                  <th className="py-3 px-3 w-3/8 text-red-900 bg-red-50/50 rounded-t-xl">
                    <span className="flex items-center space-x-1.5">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>Con planillas y WhatsApp</span>
                    </span>
                  </th>
                  <th className="py-3 px-3 w-3/8 text-[#0b2818] bg-[#e8f5e9]/70 rounded-t-xl">
                    <span className="flex items-center space-x-1.5 font-black">
                      <CheckCircle2 className="w-4 h-4 text-[#164228]" />
                      <span>Con Equeli OS</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0e8dc]">
                {comparisonRows.map((r, i) => (
                  <tr key={i} className="hover:bg-[#faf8f5] transition">
                    <td className="py-4 px-3 font-bold text-[#1a120b]">
                      {r.aspect}
                    </td>
                    <td className="py-4 px-3 text-[#7a5c43] bg-red-50/20 leading-relaxed">
                      {r.before}
                    </td>
                    <td className="py-4 px-3 font-semibold text-[#0b2818] bg-[#e8f5e9]/30 leading-relaxed">
                      {r.withEqueli}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Benefits Cards + Equestrian Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Left: 5 Structured Benefit Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-3.5">
            {benefits.map((b, idx) => {
              const IconComp = b.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-[#e8ded3] hover:border-[#164228]/50 transition-all duration-200 shadow-2xs hover:shadow-md flex items-start space-x-4 group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] flex items-center justify-center text-[#164228] shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <IconComp className="w-5 h-5 text-[#164228]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-black text-[#1a120b]">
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

          {/* Right: Authentic Equestrian Facility Photo with Floating Badge (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl overflow-hidden border border-[#d8c7b3] shadow-xl relative min-h-[460px] bg-[#0b2818]/10 group">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Paris_Eiffel_Jumping_2018_-_Sergio_Alvarez_Moya_et_Carlo_02.jpg"
                alt="Jinete y caballo en salto de obstáculos en concurso ecuestre"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2818]/90 via-[#0b2818]/25 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-md rounded-3xl border border-white/50 space-y-3 shadow-lg">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#164228] block">
                  Propuesta de Valor
                </span>
                <p className="font-serif-heading italic text-base font-bold text-[#1a120b] leading-snug">
                  "Menos tiempo administrando, más tiempo con los caballos."
                </p>
                <div className="pt-2 border-t border-[#f0e8dc] flex items-center justify-between text-xs">
                  <span className="text-[11px] font-semibold text-[#8a6e57]">Disponible en todo Chile</span>
                  <button
                    onClick={() => setCurrentView('login')}
                    className="text-[#164228] font-black hover:underline flex items-center space-x-1 cursor-pointer"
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
