import React, { useState } from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: '¿Qué es Equeli?',
    a: 'Equeli es una plataforma digital que conecta a profesores, alumnos y centros ecuestres, integrando mensajería, calendario de clases, planes, recuperaciones, pagos en CLP y gestión de caballos.',
  },
  {
    q: '¿Necesito descargar una aplicación?',
    a: 'No es obligatorio. Funciona desde el navegador de tu celular o computador y puede instalarse como Progressive Web App (PWA) en tu pantalla de inicio.',
  },
  {
    q: '¿Puedo utilizar Equeli si soy profesor independiente?',
    a: 'Sí. El plan Individual permite que un profesor independiente cree su propio espacio ecuestre sin necesidad de otros trabajadores.',
  },
  {
    q: '¿Los alumnos deben pagar?',
    a: 'No. Los alumnos y apoderados utilizan Equeli gratuitamente.',
  },
  {
    q: '¿Puedo probarlo sin registrarme?',
    a: 'Sí. En /demo puedes explorar toda la aplicación como profesor y como alumno sin ingresar correo, contraseña ni tarjeta.',
  },
  {
    q: '¿Cómo se gestionan los pagos?',
    a: 'Los alumnos consultan su mensualidad en pesos chilenos (CLP), copian los datos bancarios del centro y suben su comprobante de transferencia para que el profesor o administrador lo apruebe.',
  },
  {
    q: '¿Equeli reemplaza WhatsApp?',
    a: 'Equeli centraliza las conversaciones operativas de clases y pagos con tarjetas interactivas conectadas al calendario, manteniendo enlaces opcionales a WhatsApp.',
  },
  {
    q: '¿Mis datos están protegidos?',
    a: 'Cada centro ecuestre opera en un espacio privado aislado mediante control de acceso por usuario y políticas de seguridad en base de datos, con almacenamiento privado para comprobantes y conversaciones.',
  },
];

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <MarketingLayout>
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">
              Preguntas frecuentes
            </span>
            <h1 className="font-serif-heading text-4xl font-bold text-[#252020]">
              Resolvemos tus dudas
            </h1>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="bg-white border border-[#E9E0D5] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm text-[#252020]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#650D1B] transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#252020]/75 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
