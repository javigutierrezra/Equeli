import React from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  HelpCircle,
  Users,
  Sparkles,
  Info
} from 'lucide-react';

export const PricingSection: React.FC = () => {
  const { setCurrentView } = useEqueli();

  const handlePlanInquiry = (planName: string, price: string, capacity: string) => {
    const text = encodeURIComponent(
      `Hola, me comunico desde la web de Equeli. Me interesa solicitar información sobre ${planName} (${price}/mes, capacidad de ${capacity}) para mi centro ecuestre.`
    );
    window.open(`https://wa.me/56968449779?text=${text}`, '_blank');
  };

  const handleCustomInquiry = () => {
    const text = encodeURIComponent(
      'Hola, me comunico desde la web de Equeli. Mi centro ecuestre cuenta con más de 100 alumnos activos y me gustaría consultar por un plan de capacidad ampliada a medida.'
    );
    window.open(`https://wa.me/56968449779?text=${text}`, '_blank');
  };

  const commonFeatures = [
    'Gestión de clases individuales y grupales',
    'Control y registro individual de asistencia',
    'Ficha completa de alumnos y paquetes de sesiones',
    'Control de pagos, abonos y saldos pendientes',
    'Calendario mensual del profesor y reagendamientos',
    'Motor de disponibilidad horaria sin solapes de pista',
    'Recordatorios de cobro y avisos por WhatsApp',
    'Informes administrativos y analítica ecuestre',
    'Control de bienestar animal y minutos de trabajo',
    'Profesores, caballos y pistas sin límite artificial',
    'Acceso multidispositivo (computador, tablet y celular)',
    'Soporte directo y puesta en marcha inicial'
  ];

  const plans = [
    {
      id: 'esencial',
      name: 'Equeli Esencial',
      price: '$15.000',
      period: 'CLP / mes',
      activeLimit: 'Hasta 30 alumnos activos',
      limitNumber: 30,
      target: 'Ideal para escuelas de equitación y centros formativos en desarrollo que buscan ordenar su gestión.',
      popular: false,
      ctaText: 'Consultar Equeli Esencial'
    },
    {
      id: 'plus',
      name: 'Equeli Plus',
      price: '$30.000',
      period: 'CLP / mes',
      activeLimit: 'Hasta 100 alumnos activos',
      limitNumber: 100,
      target: 'Diseñado para centros ecuestres y clubes consolidados con alta concurrencia de alumnos y tandas.',
      popular: true,
      badge: 'Recomendado para Clubes Ecuestres',
      ctaText: 'Consultar Equeli Plus'
    }
  ];

  const faqs = [
    {
      q: '¿Qué se considera un alumno activo en Equeli?',
      a: 'Un alumno activo es aquel que mantiene su estado activo en el sistema, participando en clases o con matrícula vigente. Los alumnos retirados o en receso pueden marcarse como "Inactivos" para liberar cupo en tu plan: conservan siempre el 100% de su historial de clases, asistencias y pagos sin costo adicional ni pérdida de información.'
    },
    {
      q: '¿Hay alguna diferencia de funcionalidades entre ambos planes?',
      a: 'Ninguna. Ambos planes incluyen exactamente las mismas herramientas: clases, asistencias, fichas de alumnos, paquetes de sesiones, pagos, calendario para profesores, reagendamientos, recordatorios por WhatsApp e informes administrativos. La tarifa se diferencia exclusivamente por la capacidad de alumnos activos.'
    },
    {
      q: '¿Qué ocurre si me aproximo o supero el límite de mi plan?',
      a: 'En Equeli nunca bloqueamos ni eliminamos información cuando se alcanza la capacidad. El sistema te avisa cuando estás cerca de tu límite y te ofrece alternativas claras: pasar alumnos que ya no asisten a inactivos para liberar cupo, o ampliar tu capacidad a Equeli Plus de manera sencilla.'
    },
    {
      q: '¿Los límites de alumnos son definitivos?',
      a: 'Estos límites (30 y 100 alumnos activos) son configuraciones comerciales iniciales diseñadas para adaptarse a la realidad operativa de los centros ecuestres en Chile, y están sujetos a confirmación según las necesidades particulares de cada institución.'
    },
    {
      q: '¿Cómo se gestiona el cobro del servicio en Chile?',
      a: 'No implementamos cobros automáticos ni requerimos tarjetas de crédito obligatorias. La contratación se acuerda directamente con nuestro equipo y se abona mes a mes mediante transferencia bancaria o coordinación directa, con total transparencia.'
    },
    {
      q: '¿Qué opción existe para centros con más de 100 alumnos activos?',
      a: 'Disponemos de planes a medida con capacidad personalizada para grandes complejos ecuestres, haras o federaciones. Puedes contactarnos directamente por WhatsApp para coordinar una cotización ajustada a tu volumen.'
    }
  ];

  return (
    <section id="planes" className="py-20 bg-[#faf8f5] border-t border-[#e8ded3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-black px-3.5 py-1 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] uppercase tracking-wider inline-flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#164228]" />
            <span>Modelo Comercial & Planes</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#2c1a0e] tracking-tight">
            Todas las funciones incluidas. Paga solo por tu capacidad.
          </h2>
          <p className="text-[#5a3e2b] text-sm sm:text-base leading-relaxed">
            Sin versiones recortadas. En Equeli dispones del 100% de las herramientas de gestión en cualquier plan; la tarifa se adapta únicamente a la cantidad de alumnos activos de tu centro.
          </p>

          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white border border-[#d8c7b3] text-[11px] text-[#7a5c43]">
            <Info className="w-3.5 h-3.5 text-[#164228] shrink-0" />
            <span>Configuraciones comerciales iniciales adaptables a la etapa de tu centro</span>
          </div>
        </div>

        {/* Pricing Cards Grid (Equeli Esencial & Equeli Plus) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition relative ${
                p.popular
                  ? 'bg-white border-2 border-[#164228] shadow-xl ring-4 ring-[#164228]/5'
                  : 'bg-white border border-[#e8ded3] shadow-sm hover:shadow-md'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#164228] text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                  {p.badge}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-black text-[#2c1a0e]">
                      {p.name}
                    </h3>
                  </div>
                  <p className="text-xs text-[#5a3e2b] mt-1.5 leading-relaxed">
                    {p.target}
                  </p>
                </div>

                {/* Capacity Highlight Badge */}
                <div className="p-3 rounded-2xl bg-[#f4eee6] border border-[#ebdccb] flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#164228] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#7a5c43] block">
                      Capacidad Máxima
                    </span>
                    <strong className="text-sm font-black text-[#164228]">
                      {p.activeLimit}
                    </strong>
                  </div>
                </div>

                {/* Price Display */}
                <div className="pb-5 border-b border-[#f0e8dc] flex items-baseline space-x-1.5">
                  <span className="text-4xl sm:text-5xl font-black text-[#164228]">
                    {p.price}
                  </span>
                  <span className="text-xs text-[#7a5c43] font-bold">
                    {p.period}
                  </span>
                </div>

                {/* Features List: 100% features available in both */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-[#8a6e57] tracking-wider block">
                      Herramientas incluidas (100% del sistema):
                    </span>
                    <span className="text-[10px] font-bold text-[#164228] bg-[#e8f5e9] px-2 py-0.5 rounded-full">
                      Sin recortes
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-[#5a3e2b]">
                    <li className="flex items-start space-x-2.5 font-bold text-[#2c1a0e]">
                      <CheckCircle2 className="w-4 h-4 text-[#164228] shrink-0 mt-0.5" />
                      <span>{p.activeLimit}</span>
                    </li>
                    <li className="flex items-start space-x-2.5 text-[#54331c]">
                      <CheckCircle2 className="w-4 h-4 text-[#164228] shrink-0 mt-0.5" />
                      <span>Historial de alumnos inactivos ilimitado (no consumen cupo)</span>
                    </li>
                    {commonFeatures.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#164228] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 space-y-2">
                <button
                  onClick={() => handlePlanInquiry(p.name, p.price, p.activeLimit)}
                  className={`w-full py-3.5 rounded-2xl font-black text-xs transition flex items-center justify-center space-x-2 shadow-sm ${
                    p.popular
                      ? 'bg-[#164228] hover:bg-[#113320] text-white shadow-md shadow-[#164228]/20'
                      : 'bg-[#ede5d8] hover:bg-[#dfd4c3] text-[#4a2e19]'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{p.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-center text-[#7a5c43]">
                  Consultas y activación personalizada vía WhatsApp
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Plan Callout for > 100 Students */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#2c1a0e] to-[#164228] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 max-w-xl">
            <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/20 inline-block">
              Centros de Gran Capacidad
            </span>
            <h3 className="text-xl sm:text-2xl font-black">
              ¿Tu centro tiene más de 100 alumnos activos?
            </h3>
            <p className="text-xs text-amber-100/80 leading-relaxed">
              Configuramos planes personalizados y capacidad ampliada a la medida de tu club, haras o federación. Consúltanos directamente.
            </p>
          </div>

          <button
            onClick={handleCustomInquiry}
            className="px-6 py-3.5 rounded-2xl bg-white text-[#2c1a0e] hover:bg-amber-50 font-black text-xs transition shrink-0 flex items-center justify-center space-x-2 shadow-md"
          >
            <MessageSquare className="w-4 h-4 text-[#164228]" />
            <span>Consultar Plan a Medida</span>
            <ArrowRight className="w-4 h-4 text-[#164228]" />
          </button>
        </div>

        {/* Pricing Clarification Note */}
        <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-[#f4eee6] border border-[#d8c7b3] text-center text-xs text-[#54331c] space-y-1.5">
          <ShieldCheck className="w-5 h-5 text-[#164228] mx-auto mb-1" />
          <p className="font-bold text-sm text-[#2c1a0e]">
            Valores en pesos chilenos (CLP) · Sin cobros sorpresivos ni contratos de amarre
          </p>
          <p className="text-[11px] text-[#7a5c43] leading-relaxed max-w-2xl mx-auto">
            Ambos planes incluyen soporte, respaldo periódico de tus datos y puesta en marcha inicial guiada. Los límites iniciales de 30 y 100 alumnos activos pueden revisarse y adaptarse según la evolución de tu centro.
          </p>
        </div>

        {/* FAQ Section */}
        <div className="pt-8 max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-[#2c1a0e]">
              Preguntas Frecuentes sobre Planes y Precios
            </h3>
            <p className="text-xs sm:text-sm text-[#5a3e2b]">
              Criterios comerciales claros para directores y propietarios de centros ecuestres en Chile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#e8ded3] p-5 space-y-2 shadow-2xs">
                <h4 className="text-xs font-black text-[#2c1a0e] flex items-start space-x-2">
                  <HelpCircle className="w-4 h-4 text-[#164228] shrink-0 mt-0.5" />
                  <span>{f.q}</span>
                </h4>
                <p className="text-xs text-[#5a3e2b] leading-relaxed pl-6">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
