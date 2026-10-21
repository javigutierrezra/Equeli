import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles, MessageCircle, Search } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'pistas' | 'pagos' | 'soporte';
}

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-6']);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'general' | 'pistas' | 'pagos' | 'soporte'>('all');

  const toggleFaq = (id: string) => {
    setOpenIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const faqs: FaqItem[] = [
    {
      id: 'faq-1',
      category: 'general',
      question: '¿Qué es Equeli?',
      answer:
        'Equeli es una plataforma de software diseñada específicamente para la gestión operativa y administrativa de centros ecuestres, escuelas de equitación y clubes hípicos. Centraliza en un solo lugar el control de clases, asistencias, alumnos, paquetes de sesiones, pagos, agendas de profesores y bienestar de los caballos, eliminando la dispersión entre planillas de cálculo, libretas de papel y chats de WhatsApp.'
    },
    {
      id: 'faq-2',
      category: 'general',
      question: '¿Para qué tipo de centros ecuestres está pensado?',
      answer:
        'Está pensado para escuelas de equitación formativa, clubes de salto, centros de adiestramiento, pupilaje y equinoterapia en Chile y Latinoamérica. Se adapta tanto a centros medianos en crecimiento que necesitan ordenar sus cobros y clases, como a instituciones consolidadas con múltiples profesores, pistas y alta concurrencia de tandas.'
    },
    {
      id: 'faq-3',
      category: 'pistas',
      question: '¿Qué puedo gestionar en el día a día?',
      answer:
        'Puedes gestionar el calendario integral de clases individuales y tandas grupales, pase de lista de asistencia con descuento automático de bonos, fichas completas de alumnos, paquetes de sesiones con fecha de caducidad, registro de pagos parciales y abonos, bitácora de recordatorios por WhatsApp, fatiga y minutos trabajados por cada caballo, y reportes operativos del centro.'
    },
    {
      id: 'faq-4',
      category: 'pistas',
      question: '¿Puedo consultar las clases desde mi celular?',
      answer:
        'Sí. Equeli está desarrollada con un diseño responsive optimizado para teléfonos celulares, tablets y computadores. Como profesor o administrador puedes abrir la plataforma desde cualquier navegador móvil, consultar tu agenda diaria, revisar quién monta cada caballo y pasar lista de asistencia directamente al pie de la pista.'
    },
    {
      id: 'faq-5',
      category: 'pistas',
      question: '¿Puedo reagendar una clase sin solapamientos?',
      answer:
        'Sí. Equeli cuenta con un motor inteligente de reagendamiento que previene conflictos de horario. Al cambiar una clase de día u hora, el sistema valida en tiempo real la disponibilidad del profesor, del caballo y de la pista, evitando duplicidades y registrando el motivo en una bitácora de auditoría.'
    },
    {
      id: 'faq-6',
      category: 'pagos',
      question: '¿Cómo se controlan las sesiones disponibles de cada alumno?',
      answer:
        'Cada vez que un alumno adquiere un bono o paquete de clases (por ejemplo, 8 o 10 sesiones), el sistema suma las sesiones a su saldo. Al pasar lista y marcar asistencia, se descuenta exactamente una sesión de forma segura y trazable, impidiendo descuentos dobles si se vuelve a consultar la lista.'
    },
    {
      id: 'faq-7',
      category: 'pagos',
      question: '¿Puedo registrar pagos parciales y consultar deudas en CLP?',
      answer:
        'Sí. El módulo financiero permite asentar pagos totales o abonos parciales en el libro mayor de cada alumno en pesos chilenos ($ CLP). Podrás ver en tiempo real qué jinetes están al día y quiénes mantienen saldo pendiente, con el detalle exacto de cada movimiento y fecha.'
    },
    {
      id: 'faq-8',
      category: 'pagos',
      question: '¿Cómo funcionan los recordatorios por WhatsApp?',
      answer:
        'Equeli genera mensajes de recordatorio personalizados y amables que incluyen el nombre del alumno, el saldo pendiente y los datos de transferencia bancaria de tu club. Con un solo clic se abre WhatsApp Web o la aplicación de WhatsApp en tu celular con el mensaje listo para enviar, registrando el envío en el historial del centro.'
    },
    {
      id: 'faq-9',
      category: 'general',
      question: '¿Qué diferencia hay entre los planes?',
      answer:
        'Nuestros planes se diferencian exclusivamente por la capacidad de alumnos activos del centro: Equeli Esencial ($15.000 CLP/mes) incluye hasta 30 alumnos activos, y Equeli Plus ($30.000 CLP/mes) hasta 100 alumnos activos. Ambos planes incluyen exactamente todas las funcionalidades de la plataforma sin restricciones artificiales de profesores, pistas ni caballos.'
    },
    {
      id: 'faq-10',
      category: 'general',
      question: '¿Qué sucede cuando un alumno queda inactivo?',
      answer:
        'Cuando un alumno entra en receso o se retira, puedes cambiar su estado a Inactivo. Deja inmediatamente de ocupar cupo dentro de tu plan comercial, pero conserva de por vida el 100% de su historial de clases, asistencias pasadas, bonos y pagos. Si regresa en el futuro, puedes reactivarlo con un clic conservando toda su información.'
    },
    {
      id: 'faq-11',
      category: 'soporte',
      question: '¿Cómo puedo probar la demo interactiva?',
      answer:
        'Puedes acceder inmediatamente a nuestra demo interactiva haciendo clic en el botón "Probar Demo" en la barra superior. Podrás explorar la interfaz real tanto con perfil de Administrador como con perfil de Profesor y Alumno, con datos ecuestres de ejemplo ya precargados.'
    },
    {
      id: 'faq-12',
      category: 'soporte',
      question: '¿A quién puedo contactar si necesito ayuda en Chile?',
      answer:
        'Nuestro equipo de soporte y atención en Chile está disponible a través de WhatsApp en el +56 9 6844 9779 y vía correo electrónico en equeli.app@gmail.com. Atendemos consultas de configuración, puesta en marcha inicial y asesoría sobre planes a medida.'
    }
  ];

  const filteredFaqs = faqs.filter(f => {
    const matchesCat = selectedCategory === 'all' || f.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === '' ||
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#faf8f5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] text-xs font-black uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#164228]" />
            <span>Resolución de Dudas Frecuentes</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#1a120b] tracking-tight">
            Preguntas Frecuentes
          </h2>

          <p className="text-sm sm:text-base text-[#5a3e2b] max-w-2xl mx-auto leading-relaxed">
            Conoce cómo funciona Equeli en el día a día de un centro ecuestre, cómo se organizan las clases y cómo protegemos la información de tu club.
          </p>

          {/* Search Bar & Category Filters */}
          <div className="pt-4 max-w-xl mx-auto space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#8a6e57] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Buscar duda (ej: bonos, pagos, whatsapp, pistas...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#d8c7b3] text-xs text-[#1a120b] placeholder-[#8a6e57] focus:outline-none focus:border-[#0b2818] shadow-xs"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#0b2818] text-white shadow-2xs'
                    : 'bg-[#ede5d8]/70 text-[#5a3e2b] hover:bg-[#ede5d8]'
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setSelectedCategory('general')}
                className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer ${
                  selectedCategory === 'general'
                    ? 'bg-[#0b2818] text-white shadow-2xs'
                    : 'bg-[#ede5d8]/70 text-[#5a3e2b] hover:bg-[#ede5d8]'
                }`}
              >
                General
              </button>
              <button
                onClick={() => setSelectedCategory('pistas')}
                className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer ${
                  selectedCategory === 'pistas'
                    ? 'bg-[#0b2818] text-white shadow-2xs'
                    : 'bg-[#ede5d8]/70 text-[#5a3e2b] hover:bg-[#ede5d8]'
                }`}
              >
                Pistas & Clases
              </button>
              <button
                onClick={() => setSelectedCategory('pagos')}
                className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer ${
                  selectedCategory === 'pagos'
                    ? 'bg-[#0b2818] text-white shadow-2xs'
                    : 'bg-[#ede5d8]/70 text-[#5a3e2b] hover:bg-[#ede5d8]'
                }`}
              >
                Pagos & Bonos
              </button>
              <button
                onClick={() => setSelectedCategory('soporte')}
                className={`px-3 py-1 rounded-xl font-bold transition cursor-pointer ${
                  selectedCategory === 'soporte'
                    ? 'bg-[#0b2818] text-white shadow-2xs'
                    : 'bg-[#ede5d8]/70 text-[#5a3e2b] hover:bg-[#ede5d8]'
                }`}
              >
                Soporte en Chile
              </button>
            </div>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#7a5c43] bg-white rounded-2xl border border-[#e8ded3] p-6">
              No encontramos preguntas que coincidan con tu búsqueda. Intenta con otra palabra o escríbenos directamente por WhatsApp.
            </div>
          ) : (
            filteredFaqs.map(faq => {
              const isOpen = openIds.includes(faq.id);

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-200 bg-white shadow-xs overflow-hidden ${
                    isOpen
                      ? 'border-[#0b2818] ring-1 ring-[#0b2818]/15'
                      : 'border-[#e8ded3] hover:border-[#164228]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none select-none"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#1a120b] flex items-center space-x-3">
                      <span className="w-2 h-2 rounded-full bg-[#164228] shrink-0" />
                      <span>{faq.question}</span>
                    </span>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-[#0b2818] text-white rotate-180'
                          : 'bg-[#faf8f5] text-[#7a5c43] border border-[#e8ded3]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#5a3e2b] leading-relaxed border-t border-[#f2ede4] bg-[#faf8f5]/40 animate-fade-in">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Support contact bar */}
        <div className="p-7 rounded-3xl bg-[#f0eae0] border border-[#d8c7b3] text-center space-y-3 shadow-xs">
          <h3 className="text-base font-black text-[#1a120b]">
            ¿Tienes otra consulta sobre tu centro ecuestre?
          </h3>
          <p className="text-xs text-[#5a3e2b] max-w-lg mx-auto">
            Conversa directamente con nuestro equipo en Santiago de Chile para resolver dudas específicas de tu club.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <a
              href="https://wa.me/56968449779?text=Hola%20Equeli,%20tengo%20una%20consulta%20adicional%20sobre%20la%20plataforma"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-[#0b2818] hover:bg-[#133e26] text-white font-black text-xs transition shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Escribir al WhatsApp +56 9 6844 9779</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
