import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { ArrowRight, MessageCircle, Calendar, CreditCard, Shield, Monitor, Smartphone } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <MarketingLayout>
      {/* Hero minimalista y editorial */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-serif-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#252020] leading-[1.08]">
              Tu mundo ecuestre, conectado.
            </h1>

            <p className="text-base sm:text-lg text-[#252020]/75 leading-relaxed max-w-lg">
              Conversa, organiza tus clases, gestiona tus pagos y conecta con tu centro ecuestre desde un solo lugar.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-sm font-semibold transition"
              >
                Probar demo gratis <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/funcionalidades"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white border border-[#E9E0D5] hover:border-[#650D1B]/40 text-[#252020] text-sm font-semibold transition"
              >
                Conoce Equeli
              </Link>
            </div>
          </div>

          {/* Presentación visual en computador y celular */}
          <div className="lg:col-span-6">
            <div className="relative bg-white border border-[#E9E0D5] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between text-xs text-[#252020]/70 border-b border-[#E9E0D5] pb-3">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#650D1B]">
                  <Monitor className="w-4 h-4" /> Web &amp; Escritorio
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Smartphone className="w-4 h-4 text-[#650D1B]" /> Celular (PWA)
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 items-stretch">
                {/* Vista escritorio */}
                <div className="bg-[#FAF8F4] border border-[#E9E0D5] rounded-2xl p-4 space-y-3">
                  <div className="text-xs font-bold text-[#650D1B]">Agenda · Hoy</div>
                  <div className="space-y-2 text-xs">
                    <div className="bg-white border border-[#E9E0D5] rounded-xl p-2.5">
                      <div className="font-bold">10:30 · Tomás Valdivia</div>
                      <div className="text-[#252020]/65">Iniciación · Canela</div>
                    </div>
                    <div className="bg-white border border-[#E9E0D5] rounded-xl p-2.5">
                      <div className="font-bold">17:00 · Camila Rojas</div>
                      <div className="text-[#252020]/65">Salto · Relámpago</div>
                    </div>
                  </div>
                </div>

                {/* Vista celular */}
                <div className="bg-[#400810] text-[#FFF5DF] rounded-2xl p-4 flex flex-col justify-between space-y-3">
                  <div className="text-[11px] uppercase tracking-wider text-[#FFF5DF]/70 font-semibold">
                    Chat conectado
                  </div>
                  <div className="bg-[#FFF5DF] text-[#252020] rounded-xl p-3 space-y-1.5 text-xs">
                    <div className="font-bold text-[#650D1B]">Propuesta de clase</div>
                    <div>Sábado 11:00 · Pista Principal</div>
                    <div className="inline-block px-2.5 py-1 rounded-lg bg-[#650D1B] text-[#FFF5DF] text-[10px] font-bold">
                      Confirmar horario
                    </div>
                  </div>
                  <div className="text-[11px] text-[#FFF5DF]/75">
                    Sincronización automática en ambos calendarios
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resumen breve de 4 funcionalidades */}
      <section className="py-14 px-4 sm:px-6 border-t border-[#E9E0D5] bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MessageCircle, title: 'Comunicación', desc: 'Chats directos con tarjetas interactivas para coordinar clases y avisos.' },
              { icon: Calendar, title: 'Calendario', desc: 'Agenda diaria, semanal y mensual compartida sin conflictos de horarios.' },
              { icon: CreditCard, title: 'Pagos', desc: 'Mensualidades claras en CLP, datos bancarios y control de comprobantes.' },
              { icon: Shield, title: 'Gestión', desc: 'Alumnos, planes, asistencias, recuperaciones y caballos en un solo espacio.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-2.5">
                  <Icon className="w-5 h-5 text-[#650D1B]" />
                  <h2 className="font-serif-heading text-xl font-bold text-[#252020]">{item.title}</h2>
                  <p className="text-sm text-[#252020]/70 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
