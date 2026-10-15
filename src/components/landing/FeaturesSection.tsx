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
      status: 'Implementado y operativo'
    },
    {
      id: 'alumnos-paquetes',
      icon: Users,
      title: 'Alumnos y Paquetes',
      subtitle: 'Historial administrativo y clases disponibles',
      description: 'Ficha individual con datos de contacto, tutor responsable, paquetes activos, sesiones compradas, utilizadas y disponibles actualizadas al instante.',
      example: 'Acceso inmediato a la fecha de última clase, próxima clase agendada y estado del bono sin planillas paralelas.',
      status: 'Implementado y operativo'
    },
    {
      id: 'pagos-deudas',
      icon: CreditCard,
      title: 'Pagos y Deudas',
      subtitle: 'Cobros, abonos parciales y saldos pendientes',
      description: 'Libro de movimientos contables para asentar pagos en efectivo, transferencias o tarjetas. Diferencia nítidamente el dinero cobrado del saldo por cobrar.',
      example: 'Identifica deudores con estado de cuenta al día, pendiente o vencido y fecha límite de pago.',
      status: 'Implementado y operativo'
    },
    {
      id: 'calendario-profesor',
      icon: CalendarDays,
      title: 'Calendario del Profesor',
      subtitle: 'Organización mensual y reagendamiento seguro',
      description: 'Vista mensual y diaria para instructores. Consulta turnos agendados y huecos libres según la jornada configurada, con detección de choques de pista o caballos.',
      example: 'Reagenda una clase a un horario compatible conservando el historial y sin descontar sesiones extra.',
      status: 'Implementado y operativo'
    },
    {
      id: 'recordatorios-whatsapp',
      icon: MessageSquare,
      title: 'Recordatorios por WhatsApp',
      subtitle: 'Mensajes de cobro y avisos preparados',
      description: 'Genera textos listos para enviar por WhatsApp a apoderados y alumnos con el monto exacto adeudado o la confirmación de una clase reagendada.',
      example: 'Un clic abre WhatsApp con el mensaje estructurado y el número del apoderado ya cargado.',
      status: 'Implementado y operativo'
    },
    {
      id: 'informes-administrativos',
      icon: BarChart3,
      title: 'Informes Administrativos',
      subtitle: 'Ingresos cobrados, deudas y actividad del centro',
      description: 'Panel de control con métricas esenciales para la toma de decisiones: total recaudado, saldo pendiente de cobro, volumen de clases y ocupación de cuadras.',
      example: 'Información consolidada para revisar el rendimiento financiero y operativo de tu centro ecuestre.',
      status: 'Implementado y operativo'
    }
  ];

  return (
    <section id="funcionalidades" className="py-20 bg-[#faf8f5] border-t border-[#e8ded3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#164228]" />
            <span>Módulos del Sistema</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#2c1a0e] tracking-tight">
            Funcionalidades integradas para tu centro ecuestre
          </h2>
          <p className="text-[#5a3e2b] text-sm sm:text-base leading-relaxed">
            Cada parte de Equeli está conectada con las demás: los cambios en clases actualizan los bonos de los alumnos, y los pagos se reflejan directamente en los informes.
          </p>
        </div>

        {/* Feature Cards Grid (6 functional blocks) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map(item => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-[#e8ded3] hover:border-[#164228]/40 p-6 space-y-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#f4eee6] border border-[#d8c7b3] flex items-center justify-center text-[#164228]">
                      <IconComponent className="w-6 h-6 text-[#164228]" />
                    </div>
                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-[#e8f5e9] text-[#164228] border border-[#c8e6c9]">
                      ✓ {item.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-[#2c1a0e]">
                      {item.title}
                    </h3>
                    <p className="text-xs font-bold text-[#164228] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-[#5a3e2b] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="p-3 bg-[#faf8f5] rounded-xl border border-[#ebdccb] text-[11px] text-[#54331c]">
                    <strong className="block text-[#2c1a0e] mb-0.5">Ejemplo en la plataforma:</strong>
                    <span>{item.example}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#f0e8dc] flex items-center justify-between text-xs text-[#7a5c43]">
                  <span>Operación continua</span>
                  <button
                    onClick={() => setCurrentView('login')}
                    className="text-[#164228] font-bold hover:underline flex items-center space-x-1"
                  >
                    <span>Ver en demo</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
