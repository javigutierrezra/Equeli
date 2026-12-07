import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const TeachersPage: React.FC = () => {
  return (
    <MarketingLayout>
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">
              Para profesores y centros ecuestres
            </span>
            <h1 className="font-serif-heading text-4xl sm:text-5xl font-bold text-[#252020]">
              Menos administración. Más tiempo en pista.
            </h1>
            <p className="text-base text-[#252020]/75 leading-relaxed">
              Tanto si eres profesor independiente como si administras un centro ecuestre, Equeli ordena tus horarios, alumnos, caballos y mensualidades desde tu celular.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/demo?role=teacher"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-sm font-semibold transition"
              >
                Explorar demo como profesor <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/registro"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white border border-[#E9E0D5] text-[#252020] text-sm font-semibold transition"
              >
                Comenzar prueba gratuita
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E9E0D5] rounded-3xl p-7 space-y-4">
            <h2 className="font-serif-heading text-2xl font-bold text-[#252020]">
              Qué puedes hacer diariamente
            </h2>
            <ul className="space-y-3 text-sm text-[#252020]/80">
              {[
                'Organizar todas tus clases desde una agenda diaria, semanal o mensual.',
                'Enviar propuestas de horario desde el chat que actualizan el calendario al confirmarse.',
                'Registrar asistencias en segundos con descuento automático de clases.',
                'Gestionar solicitudes y créditos de recuperación sin llevar cuentas manuales.',
                'Revisar comprobantes de transferencia en CLP y controlar mensualidades pendientes.',
                'Administrar caballos, límites de carga diaria y bloqueos temporales en un módulo privado.',
                'Invitar alumnos y apoderados mediante un enlace directo sin formularios complejos.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#650D1B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
