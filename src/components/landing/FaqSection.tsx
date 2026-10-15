import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles, MessageCircle } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-9']);

  const toggleFaq = (id: string) => {
    setOpenIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const faqs: FaqItem[] = [
    {
      id: 'faq-1',
      question: '¿Qué es Equeli?',
      answer:
        'Equeli es una plataforma de software diseñada específicamente para la gestión operativa y administrativa de centros ecuestres, escuelas de equitación y clubes hípicos. Centraliza en un solo lugar el control de clases, asistencias, alumnos, paquetes de sesiones, pagos, agendas de profesores y bienestar de los caballos, eliminando la dispersión entre planillas de cálculo, libretas de papel y chats de WhatsApp.'
    },
    {
      id: 'faq-2',
      question: '¿Para qué tipo de centros ecuestres está pensado?',
      answer:
        'Está pensado para escuelas de equitación formativa, clubes de salto, centros de adiestramiento, pupilaje y equinoterapia en Chile y Latinoamérica. Se adapta tanto a centros medianos en crecimiento que necesitan ordenar sus cobros y clases, como a instituciones consolidadas con múltiples profesores, pistas y alta concurrencia de tandas.'
    },
    {
      id: 'faq-3',
      question: '¿Qué puedo gestionar con la plataforma?',
      answer:
        'Puedes gestionar el calendario integral de clases individuales y tandas grupales, pase de lista de asistencia con descuento automático de bonos, fichas completas de alumnos, paquetes de sesiones con fecha de caducidad, registro de pagos parciales y abonos, bitácora de recordatorios por WhatsApp, fatiga y minutos trabajados por cada caballo, y reportes operativos del centro.'
    },
    {
      id: 'faq-4',
      question: '¿Puedo consultar las clases desde mi celular?',
      answer:
        'Sí. Equeli está desarrollada con un diseño responsive optimizado para teléfonos celulares, tablets y computadores. Como profesor o administrador puedes abrir la plataforma desde cualquier navegador móvil, consultar tu agenda diaria, revisar quién monta cada caballo y pasar lista de asistencia directamente al pie de la pista.'
    },
    {
      id: 'faq-5',
      question: '¿Puedo reagendar una clase?',
      answer:
        'Sí. Equeli cuenta con un motor inteligente de reagendamiento que previene conflictos de horario. Al cambiar una clase de día u hora, el sistema valida en tiempo real la disponibilidad del profesor, del caballo y de la pista, evitando duplicidades y registrando el motivo en una bitácora de auditoría.'
    },
    {
      id: 'faq-6',
      question: '¿Cómo se controlan las sesiones disponibles de cada alumno?',
      answer:
        'Cada vez que un alumno adquiere un bono o paquete de clases (por ejemplo, 8 o 10 sesiones), el sistema suma las sesiones a su saldo. Al pasar lista y marcar asistencia, se descuenta exactamente una sesión de forma segura y trazable, impidiendo descuentos dobles si se vuelve a consultar la lista.'
    },
    {
      id: 'faq-7',
      question: '¿Puedo registrar pagos parciales y consultar deudas?',
      answer:
        'Sí. El módulo financiero permite asentar pagos totales o abonos parciales en el libro mayor de cada alumno. Podrás ver en tiempo real qué jinetes están al día y quiénes mantienen saldo pendiente, con el detalle exacto de cada movimiento y fecha.'
    },
    {
      id: 'faq-8',
      question: '¿Cómo funcionan los recordatorios por WhatsApp?',
      answer:
        'Equeli genera mensajes de recordatorio personalizados y amables que incluyen el nombre del alumno, el saldo pendiente y los datos de transferencia bancaria de tu club. Con un solo clic se abre WhatsApp Web o la aplicación de WhatsApp en tu celular con el mensaje listo para enviar, registrando el envío en el historial del centro.'
    },
    {
      id: 'faq-9',
      question: '¿Qué diferencia hay entre los planes?',
      answer:
        'Nuestros planes se diferencian exclusivamente por la capacidad de alumnos activos del centro: Equeli Esencial ($15.000 CLP/mes) incluye hasta 30 alumnos activos, y Equeli Plus ($30.000 CLP/mes) hasta 100 alumnos activos. Ambos planes incluyen exactamente todas las funcionalidades de la plataforma sin restricciones artificiales de profesores, pistas ni caballos.'
    },
    {
      id: 'faq-10',
      question: '¿Qué sucede cuando un alumno queda inactivo?',
      answer:
        'Cuando un alumno entra en receso o se retira, puedes cambiar su estado a Inactivo. Deja inmediatamente de ocupar cupo dentro de tu plan comercial, pero conserva de por vida el 100% de su historial de clases, asistencias pasadas, bonos y pagos. Si regresa en el futuro, puedes reactivarlo con un clic conservando toda su información.'
    },
    {
      id: 'faq-11',
      question: '¿Cómo puedo probar la demo?',
      answer:
        'Puedes acceder inmediatamente a nuestra demo interactiva haciendo clic en el botón "Probar Demo Interactiva" en la esquina superior de la web. Podrás explorar la interfaz real tanto con perfil de Administrador como con perfil de Profesor, con datos ecuestres de ejemplo ya cargados.'
    },
    {
      id: 'faq-12',
      question: '¿A quién puedo contactar si necesito ayuda?',
      answer:
        'Nuestro equipo de soporte y atención en Chile está disponible a través de WhatsApp en el +56 9 6844 9779 y vía correo electrónico en equeli.app@gmail.com. Atendemos consultas de configuración, puesta en marcha inicial y asesoría sobre planes a medida.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-[#faf8f5] border-t border-[#e8ded3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9] text-xs font-black uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Resolución de Dudas Frecuentes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2c1a0e] tracking-tight">
            Preguntas Frecuentes
          </h2>
          <p className="text-sm sm:text-base text-[#7a5c43] max-w-2xl mx-auto leading-relaxed">
            Conoce cómo funciona Equeli en el día a día de un centro ecuestre, cómo se organizan las clases y cómo protegemos la información de tu club.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqs.map(faq => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 bg-white shadow-xs overflow-hidden ${
                  isOpen
                    ? 'border-[#1e5631] ring-1 ring-[#1e5631]/20'
                    : 'border-[#e8ded3] hover:border-[#1e5631]/40'
                }`}
              >
                <button
                  type="button"
                  id={`accordion-btn-${faq.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`accordion-panel-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e5631] select-none"
                >
                  <span className="text-sm sm:text-base font-bold text-[#2c1a0e] flex items-center space-x-3">
                    <span className="w-2 h-2 rounded-full bg-[#1e5631] shrink-0" />
                    <span>{faq.question}</span>
                  </span>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#1e5631] text-white rotate-180'
                        : 'bg-[#faf7f2] text-[#7a5c43] border border-[#e8ded3]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`accordion-panel-${faq.id}`}
                    role="region"
                    aria-labelledby={`accordion-btn-${faq.id}`}
                    className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#5a3e2b] leading-relaxed border-t border-[#f2ede4] bg-[#faf8f5]/40"
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support contact bar */}
        <div className="mt-12 p-6 rounded-3xl bg-[#ede5d8]/60 border border-[#d8c7b3] text-center space-y-3">
          <h3 className="text-base font-black text-[#2c1a0e]">
            ¿Tienes otra consulta sobre tu centro ecuestre?
          </h3>
          <p className="text-xs text-[#7a5c43] max-w-lg mx-auto">
            Conversa directamente con nuestro equipo en Santiago de Chile para resolver requerimientos especiales de tu club.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <a
              href="https://wa.me/56968449779?text=Hola%20Equeli,%20tengo%20una%20consulta%20adicional%20sobre%20la%20plataforma"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Escribir al WhatsApp +56 9 6844 9779</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
