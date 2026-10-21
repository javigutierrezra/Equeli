import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  Calendar,
  Users,
  CreditCard,
  CalendarDays,
  MessageSquare,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Check,
  Sparkles,
  Zap,
  Lock
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const { setCurrentView, loginAs } = useEqueli();
  const [activeCategory, setActiveCategory] = useState<'all' | 'pistas' | 'alumnos' | 'finanzas'>('all');

  const coreFeatures = [
    {
      id: 'clases-asistencia',
      category: 'pistas',
      icon: Calendar,
      title: 'Clases y Asistencia en Pista',
      subtitle: 'Programación de turnos y descuento de sesiones',
      description: 'Crea turnos individuales o tandas grupales, asigna caballo, pista y profesor, y registra la asistencia de cada jinete en pista con control de sesiones.',
      example: 'Al confirmar una asistencia, el sistema descuenta automáticamente la sesión del bono del alumno una sola vez (idempotente).',
      status: 'Operativo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Show_jumping.jpg',
      tag: 'Salto & Doma',
      benefits: ['Control de cupos por pista', 'Detección automática de solapamientos', 'Pase de lista en 5 segundos desde celular']
    },
    {
      id: 'alumnos-paquetes',
      category: 'alumnos',
      icon: Users,
      title: 'Alumnos y Paquetes de Sesiones',
      subtitle: 'Historial administrativo y clases disponibles',
      description: 'Ficha individual con datos de contacto, tutor responsable, paquetes activos, sesiones compradas, utilizadas y disponibles actualizadas al instante.',
      example: 'Acceso inmediato a la fecha de última clase, próxima clase agendada y estado del bono sin planillas paralelas.',
      status: 'Operativo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Show_Jumping_-_horse_jumping_over_hurdle_with_boy_riding.jpg',
      tag: 'Jinetes & Tutores',
      benefits: ['Trazabilidad de bonos activos', 'Alumnos inactivos sin costo de cupo', 'Contacto de emergencia del tutor']
    },
    {
      id: 'pagos-deudas',
      category: 'finanzas',
      icon: CreditCard,
      title: 'Pagos, Cuotas y Deudas en CLP',
      subtitle: 'Cobros, abonos parciales y saldos pendientes',
      description: 'Libro de movimientos contables para asentar pagos en efectivo, transferencias o tarjetas. Diferencia nítidamente el dinero cobrado del saldo por cobrar.',
      example: 'Identifica deudores con estado de cuenta al día, pendiente o vencido y fecha límite de pago.',
      status: 'Operativo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/5/57/John_Whitaker_and_Argento_jumping_at_Olympia_2017.jpg',
      tag: 'Caja & Pensiones',
      benefits: ['Precios en pesos chilenos ($ CLP)', 'Registro de transferencias y boletas', 'Diferenciación estricta de ingresos y deudas']
    },
    {
      id: 'calendario-profesor',
      category: 'pistas',
      icon: CalendarDays,
      title: 'Calendario del Profesor',
      subtitle: 'Organización mensual y reagendamiento seguro',
      description: 'Vista mensual y diaria para instructores. Consulta turnos agendados y huecos libres según la jornada configurada, con detección de choques de pista o caballos.',
      example: 'Reagenda una clase a un horario compatible conservando el historial y sin descontar sesiones extra.',
      status: 'Operativo',
      image: 'https://images.unsplash.com/photo-1598974357801-cbca100e65d3?auto=format&fit=crop&w=800&q=80',
      tag: 'Agenda & Pistas',
      benefits: ['Vista limpia sin acceso a finanzas privadas', 'Reagendamiento inteligente asistido', 'Horarios de trabajo por instructor']
    },
    {
      id: 'recordatorios-whatsapp',
      category: 'alumnos',
      icon: MessageSquare,
      title: 'Recordatorios por WhatsApp (1-Clic)',
      subtitle: 'Mensajes de cobro y avisos preparados',
      description: 'Genera textos listos para enviar por WhatsApp a apoderados y alumnos con el monto exacto adeudado o la confirmación de una clase reagendada.',
      example: 'Un clic abre WhatsApp con el mensaje estructurado y el número del apoderado ya cargado.',
      status: 'Operativo',
      image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800&q=80',
      tag: 'WhatsApp Directo',
      benefits: ['Enlaces wa.me directos sin configuración compleja', 'Textos cordiales y profesionales', 'Historial de recordatorios enviados']
    },
    {
      id: 'informes-administrativos',
      category: 'finanzas',
      icon: BarChart3,
      title: 'Informes Administrativos & Métricas',
      subtitle: 'Ingresos cobrados, deudas y actividad del centro',
      description: 'Panel de control con métricas esenciales para la toma de decisiones: total recaudado, saldo pendiente de cobro, volumen de clases y ocupación de cuadras.',
      example: 'Información consolidada para revisar el rendimiento financiero y operativo de tu centro ecuestre.',
      status: 'Operativo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Showjumping.JPG',
      tag: 'Analítica Ecuestre',
      benefits: ['Filtros por período, profesor y caballo', 'Exportación e impresión en PDF', 'Métricas basadas en datos reales de pista']
    }
  ];

  const filteredFeatures = activeCategory === 'all'
    ? coreFeatures
    : coreFeatures.filter(f => f.category === activeCategory);

  return (
    <section id="funcionalidades" className="py-16 sm:py-24 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#164228]" />
            <span>Módulos del Sistema Ecuestre</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[#1a120b] tracking-tight">
            Funcionalidades integradas para tu centro ecuestre
          </h2>

          <p className="text-[#5a3e2b] text-base leading-relaxed">
            Cada módulo de Equeli está sincronizado con los demás: los cambios en clases actualizan los bonos de los alumnos, y los pagos se reflejan directamente en los informes ejecutivos.
          </p>

          {/* Category Filter Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#0b2818] text-white shadow-xs'
                  : 'bg-white border border-[#d8c7b3] text-[#5a3e2b] hover:bg-[#ede5d8]'
              }`}
            >
              Todos los Módulos (6)
            </button>
            <button
              onClick={() => setActiveCategory('pistas')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeCategory === 'pistas'
                  ? 'bg-[#0b2818] text-white shadow-xs'
                  : 'bg-white border border-[#d8c7b3] text-[#5a3e2b] hover:bg-[#ede5d8]'
              }`}
            >
              🐎 Pistas & Clases
            </button>
            <button
              onClick={() => setActiveCategory('alumnos')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeCategory === 'alumnos'
                  ? 'bg-[#0b2818] text-white shadow-xs'
                  : 'bg-white border border-[#d8c7b3] text-[#5a3e2b] hover:bg-[#ede5d8]'
              }`}
            >
              👥 Alumnos & Bonos
            </button>
            <button
              onClick={() => setActiveCategory('finanzas')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeCategory === 'finanzas'
                  ? 'bg-[#0b2818] text-white shadow-xs'
                  : 'bg-white border border-[#d8c7b3] text-[#5a3e2b] hover:bg-[#ede5d8]'
              }`}
            >
              💳 Finanzas & Reportes CLP
            </button>
          </div>
        </div>

        {/* Feature Cards Grid (6 functional blocks with real equestrian photography) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {filteredFeatures.map(item => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-[#e8ded3] hover:border-[#164228]/50 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                {/* Photo header on card */}
                <div className="relative h-48 overflow-hidden bg-[#0b2818]/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#0b2818]/90 text-white backdrop-blur-xs border border-white/20">
                      {item.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white">
                        <IconComponent className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-black drop-shadow-sm">{item.title}</span>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/95 text-[#0b2818]">
                      ✓ {item.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-xs font-black text-[#164228]">
                      {item.subtitle}
                    </p>

                    <p className="text-xs text-[#5a3e2b] leading-relaxed">
                      {item.description}
                    </p>

                    {/* Bullet perks */}
                    <div className="space-y-1.5 pt-1">
                      {item.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-center space-x-2 text-[11px] text-[#4a2e19]">
                          <Check className="w-3.5 h-3.5 text-[#164228] shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>

                    <div className="p-3 bg-[#faf8f5] rounded-2xl border border-[#ebdccb] text-[11px] text-[#54331c]">
                      <strong className="block text-[#1a120b] mb-0.5">Ejemplo en la plataforma:</strong>
                      <span>{item.example}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#f0e8dc] flex items-center justify-between text-xs text-[#8a6e57]">
                    <span>100% en la nube</span>
                    <button
                      onClick={() => loginAs('admin')}
                      className="text-[#164228] font-black hover:underline flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Ver en la demo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom CTA Bar */}
        <div className="bg-[#f0eae0] rounded-3xl border border-[#d8c7b3] p-6 sm:p-8 max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h3 className="text-lg font-black text-[#1a120b]">
              ¿Quieres ver cómo funciona en tu computador o celular?
            </h3>
            <p className="text-xs text-[#5a3e2b]">
              Prueba la demo interactiva con un solo clic, sin descargas ni registros previos.
            </p>
          </div>
          <button
            onClick={() => setCurrentView('login')}
            className="px-6 py-3.5 rounded-2xl bg-[#0b2818] hover:bg-[#133e26] text-white font-black text-xs transition shadow-md flex items-center justify-center space-x-2 cursor-pointer self-center sm:self-auto shrink-0"
          >
            <span>Acceder a la Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
