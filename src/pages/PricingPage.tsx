import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { COMMERCIAL_PLANS, IVA_DISCLOSURE, PILOT_TRIAL_DAYS } from '../config/pricingPlans';
import { formatCLP } from '../lib/format';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const PricingPage: React.FC = () => {
  return (
    <MarketingLayout>
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">
              Planes y precios en CLP
            </span>
            <h1 className="font-serif-heading text-4xl sm:text-5xl font-bold text-[#252020]">
              Planes pensados para cada etapa de tu escuela
            </h1>
            <p className="text-base text-[#252020]/75 leading-relaxed">
              Los alumnos y apoderados utilizan Equeli <strong>gratuitamente</strong>. Todos los planes para profesores y centros ecuestres incluyen{' '}
              <strong>{PILOT_TRIAL_DAYS} días de prueba gratuita</strong>, sin tarjeta de crédito y sin renovación automática durante el periodo piloto.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {COMMERCIAL_PLANS.map((plan) => {
              const isHighlighted = Boolean(plan.highlighted);
              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-7 flex flex-col justify-between space-y-6 border ${
                    isHighlighted
                      ? 'bg-[#FFF5DF] border-[#650D1B] shadow-sm'
                      : 'bg-white border-[#E9E0D5]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-serif-heading text-2xl font-bold text-[#252020]">
                          {plan.name}
                        </h2>
                        {isHighlighted && (
                          <span className="px-2.5 py-1 rounded-full bg-[#650D1B] text-[#FFF5DF] text-[10px] font-bold uppercase tracking-wider">
                            Recomendado
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#252020]/75 leading-relaxed">{plan.subtitle}</p>
                    </div>

                    <div className="pt-3 border-t border-[#E9E0D5]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-serif-heading text-4xl font-bold text-[#650D1B]">
                          {formatCLP(plan.priceCLP)}
                        </span>
                        <span className="text-xs font-semibold text-[#252020]/70">CLP / mes</span>
                      </div>
                      <div className="text-[11px] font-semibold text-[#650D1B] mt-1">
                        {PILOT_TRIAL_DAYS} días de prueba gratuita · Sin tarjeta
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E9E0D5] text-xs font-semibold text-[#252020] space-y-1">
                      <div>• {plan.limits.students}</div>
                      <div>• {plan.limits.teachers}</div>
                      <div>• {plan.limits.horses}</div>
                    </div>

                    <ul className="space-y-2 text-xs text-[#252020]/85">
                      {plan.includedFeatures.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#650D1B] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.upcomingFeatures && plan.upcomingFeatures.length > 0 && (
                      <div className="pt-2 border-t border-[#E9E0D5] space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#650D1B]">
                          Próximamente
                        </div>
                        <ul className="space-y-1 text-[11px] text-[#252020]/70">
                          {plan.upcomingFeatures.map((u) => (
                            <li key={u}>• {u}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 pt-2">
                    <Link
                      to="/registro"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-xs font-bold transition"
                    >
                      Comenzar prueba gratuita <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/demo"
                      className="w-full inline-flex items-center justify-center py-2.5 rounded-2xl bg-white border border-[#E9E0D5] hover:border-[#650D1B]/40 text-[#252020] text-xs font-semibold transition"
                    >
                      Probar demo gratis
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E9E0D5] text-xs text-[#252020]/75 leading-relaxed">
            <strong>Nota sobre precios e IVA:</strong> {IVA_DISCLOSURE}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
