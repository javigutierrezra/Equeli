import React from 'react';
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
  ShieldCheck
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const { setCurrentView } = useEqueli();

  const coreFeatures = [
    {
      id: 'clases-asistencia',
      icon: Calendar,
      title: 'Clases y Asistencia',
      subtitle: 'Programación de clases y registro de presencia',
      description: 'Crea turnos individuales o tandas grupales, asigna caballo, pista y profesor, y registra la asistencia de cada jinete en pista con control de sesiones.',
      example: 'Al confirmar una asistencia, el sistema descuenta automáticamente la sesión del bono del alumno una sola vez.',
      status: 'Implementado y operativo',
      image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
      tag: 'Salto & Doma'
    },
    {
      id: 'alumnos-paquetes',
      icon: Users,
      title: 'Alumnos y Paquetes',
      subtitle: 'Historial administrativo y clases disponibles',
      description: 'Ficha individual con datos de contacto, tutor responsable, paquetes activos, sesiones compradas, utilizadas y disponibles actualizadas al instante.',
      example: 'Acceso inmediato a la fecha de última clase, próxima clase agendada y estado del bono sin planillas paralelas.',
      status: 'Implementado y operativo',
      image: 'https://images.unsplash.com/photo-1509205477838-a534e43a849f?auto=format&fit=crop&w=800&q=80',
      tag: 'Jinetes & Tutores'
    },
    {
      id: 'pagos-deudas',
      icon: CreditCard,
      title: 'Pagos y Deudas',
      subtitle: 'Cobros, abonos parciales y saldos pendientes',
      description: 'Libro de movimientos contables para asentar pagos en efectivo, transferencias o tarjetas. Diferencia nítidamente el dinero cobrado del saldo por cobrar.',
      example: 'Identifica deudores con estado de cuenta al día, pendiente o vencido y fecha límite de pago.',
      status: 'Implementado y operativo',
      image: 'https://images.unsplash.com/photo-1566251037378-5e04e3bec343?auto=format&fit=crop&w=800&q=80',
      tag: 'Caja & Pensiones'
    },
    {
      id: 'calendario-profesor',
      icon: CalendarDays,
      title: 'Calendario del Profesor',
      subtitle: 'Organización mensual y reagendamiento seguro',
      description: 'Vista mensual y diaria para instructores. Consulta turnos agendados y huecos libres según la jornada configurada, con detección de choques de pista o caballos.',
      example: 'Reagenda una clase a un horario compatible conservando el historial y sin descontar sesiones extra.',
      status: 'Implementado y operativo',
      image: 'https://images.unsplash.com/photo-1598974357801-cbca100e65d3?auto=format&fit=crop&w=800&q=80',
      tag: 'Agenda & Pistas'
    },
    {
      id: 'recordatorios-whatsapp',
      icon: MessageSquare,
      title: 'Recordatorios por WhatsApp',
      subtitle: 'Mensajes de cobro y avisos preparados',
      description: 'Genera textos listos para enviar por WhatsApp a apoderados y alumnos con el monto exacto adeudado o la confirmación de una clase reagendada.',
      example: 'Un clic abre WhatsApp con el mensaje estructurado y el número del apoderado ya cargado.',
      status: 'Implementado y operativo',
      image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800&q=80',
      tag: 'WhatsApp Directo'
    },
    {
      id: 'informes-administrativos',
      icon: BarChart3,
      title: 'Informes Administrativos',
      subtitle: 'Ingresos cobrados, deudas y actividad del centro',
      description: 'Panel de control con métricas esenciales para la toma de decisiones: total recaudado, saldo pendiente de cobro, volumen de clases y ocupación de cuadras.',
      example: 'Información consolidada para revisar el rendimiento financiero y operativo de tu centro ecuestre.',
      status: 'Implementado y operativo',
      image: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
      tag: 'Analítica Ecuestre'
    }
  ];

  return (
    <section id="funcionalidades" className="py-20 bg-[#faf8f5] border-t border-[#e8ded3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#164228]" />
            <span>Módulos del Sistema Ecuestre</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#2c1a0e] tracking-tight">
            Funcionalidades integradas para tu centro ecuestre
          </h2>
          <p className="text-[#5a3e2b] text-sm sm:text-base leading-relaxed">
            Cada parte de Equeli está conectada con las demás: los cambios en clases actualizan los bonos de los alumnos, y los pagos se reflejan directamente en los informes.
          </p>
        </div>

        {/* Feature Cards Grid (6 functional blocks with real equestrian photography) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {coreFeatures.map(item => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-[#e8ded3] hover:border-[#164228]/50 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                {/* Photo header on card */}
                <div className="relative h-44 overflow-hidden bg-[#164228]/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#164228]/90 text-white backdrop-blur-xs border border-white/20">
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
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-[#164228]">
                      ✓ {item.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <p className="text-xs font-black text-[#164228]">
                      {item.subtitle}
                    </p>

                    <p className="text-xs text-[#5a3e2b] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="p-3 bg-[#faf8f5] rounded-2xl border border-[#ebdccb] text-[11px] text-[#54331c]">
                      <strong className="block text-[#2c1a0e] mb-0.5">Ejemplo en la plataforma:</strong>
                      <span>{item.example}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#f0e8dc] flex items-center justify-between text-xs text-[#7a5c43]">
                    <span>Operación continua</span>
                    <button
                      onClick={() => setCurrentView('login')}
                      className="text-[#164228] font-black hover:underline flex items-center space-x-1"
                    >
                      <span>Ver en demo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
