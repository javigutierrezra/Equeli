import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const StudentsPage: React.FC = () => {
  return (
    <MarketingLayout>
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">
              Para alumnos y apoderados
            </span>
            <h1 className="font-serif-heading text-4xl sm:text-5xl font-bold text-[#252020]">
              Toda tu información ecuestre, clara y a mano.
            </h1>
            <p className="text-base text-[#252020]/75 leading-relaxed">
              Consulta cuándo es tu próxima clase, cuántas sesiones te quedan disponibles y el estado de tu mensualidad sin depender de mensajes sueltos. Los alumnos y apoderados usan Equeli gratis.
            </p>

            <div className="pt-2">
              <Link
                to="/demo?role=student"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-sm font-semibold transition"
              >
                Explorar demo como alumno <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FFF5DF]/60 border border-[#E9E0D5] rounded-3xl p-7 space-y-4">
            <h2 className="font-serif-heading text-2xl font-bold text-[#252020]">
              Tu experiencia en Equeli
            </h2>
            <ul className="space-y-3 text-sm text-[#252020]/80">
              {[
                'Ver tu próxima clase, pista y profesor asignado al abrir la app.',
                'Saber exactamente cuántas clases disponibles y recuperaciones tienes.',
                'Aceptar o rechazar propuestas de horario con un toque desde el chat.',
                'Solicitar recuperaciones y consultar tu historial de clases.',
                'Consultar tu mensualidad en CLP, copiar los datos bancarios y subir tu comprobante.',
                'Gestionar las clases y pagos de uno o varios menores si eres apoderado.',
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
