import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { MessageCircle, Calendar, CreditCard, Shield, RefreshCw, ArrowRight } from 'lucide-react';

const MODULES = [
  {
    icon: MessageCircle,
    title: 'Mensajería conectada',
    desc: 'Conversaciones individuales entre profesores, alumnos y apoderados. Envía propuestas de horario, confirmaciones, solicitudes de pago y avisos de recuperación como tarjetas interactivas dentro del chat.',
  },
  {
    icon: Calendar,
    title: 'Calendario inteligente',
    desc: 'Vistas diaria, semanal y mensual sincronizadas entre profesores y alumnos. Agenda clases individuales o recurrentes con validación de disponibilidad para evitar conflictos.',
  },
  {
    icon: RefreshCw,
    title: 'Planes, asistencias y recuperaciones',
    desc: 'Configura planes de 4, 8 o 12 clases, clases individuales o de prueba. Al registrar asistencia se descuenta automáticamente una sesión sin duplicados, y las faltas justificadas generan créditos de recuperación.',
  },
  {
    icon: CreditCard,
    title: 'Pagos y mensualidades en CLP',
    desc: 'Los alumnos consultan su mensualidad, fecha de vencimiento y datos bancarios del centro para subir su comprobante de transferencia. El profesor revisa, aprueba o registra pagos parciales.',
  },
  {
    icon: Shield,
    title: 'Gestión privada de caballos',
    desc: 'Módulo exclusivo para profesores y administradores con edad, nivel recomendado, estado, límites de carga diaria y bloqueos temporales.',
  },
];

export const FeaturesPage: React.FC = () => {
  return (
    <MarketingLayout>
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-14">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">
              Funcionalidades
            </span>
            <h1 className="font-serif-heading text-4xl sm:text-5xl font-bold text-[#252020]">
              Cada herramienta pensada para la rutina ecuestre
            </h1>
            <p className="text-base text-[#252020]/75 leading-relaxed">
              Equeli reúne en una sola aplicación móvil y web todo lo que hoy se coordina entre chats, planillas y agendas personales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} className="bg-white border border-[#E9E0D5] rounded-3xl p-7 space-y-3">
                  <Icon className="w-6 h-6 text-[#650D1B]" />
                  <h2 className="font-serif-heading text-2xl font-bold text-[#252020]">{m.title}</h2>
                  <p className="text-sm text-[#252020]/75 leading-relaxed">{m.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-[#FFF5DF] border border-[#E9E0D5] rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-serif-heading text-2xl font-bold text-[#252020]">
                Explora cada módulo en vivo
              </div>
              <p className="text-sm text-[#252020]/75">
                Prueba el chat, el calendario y los pagos sin registro.
              </p>
            </div>
            <Link
              to="/demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-sm font-semibold shrink-0 transition"
            >
              Probar demo gratis <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
