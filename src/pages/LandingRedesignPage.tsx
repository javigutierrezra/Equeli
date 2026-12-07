import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EqueliLogo } from '../components/common/EqueliLogo';
import { COMMERCIAL_PLANS, IVA_DISCLOSURE, PILOT_TRIAL_DAYS } from '../config/pricingPlans';
import { formatCLP } from '../lib/format';
import {
  Menu,
  X,
  MessageCircle,
  Calendar,
  CreditCard,
  Shield,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Smartphone,
  Monitor,
  Clock,
  RefreshCw,
  Users,
  Sparkles,
} from 'lucide-react';

const FAQS = [
  {
    q: '¿Qué es Equeli?',
    a: 'Equeli es una plataforma digital que conecta a profesores, alumnos y centros ecuestres, integrando mensajería, calendario de clases, control de planes, recuperaciones, pagos y gestión de caballos en un solo lugar.',
  },
  {
    q: '¿Necesito descargar una aplicación?',
    a: 'No es obligatorio. Equeli funciona directamente desde el navegador de tu celular o computador y puede instalarse como aplicación web (PWA) en la pantalla de inicio sin pasar por tiendas de aplicaciones.',
  },
  {
    q: '¿Puedo utilizar Equeli si soy profesor independiente?',
    a: 'Sí. Un profesor independiente puede crear su propio espacio ecuestre sin necesidad de contar con otros trabajadores ni un gran club.',
  },
  {
    q: '¿Los alumnos deben pagar?',
    a: 'No. Los alumnos y apoderados utilizan Equeli gratuitamente. La suscripción está pensada para profesores independientes y centros ecuestres.',
  },
  {
    q: '¿Puedo probarlo sin registrarme?',
    a: 'Sí. Contamos con una demostración pública gratuita donde puedes explorar como profesor y como alumno sin ingresar correo, contraseña ni tarjeta.',
  },
  {
    q: '¿Cómo se gestionan los pagos?',
    a: 'Los alumnos consultan el valor de su mensualidad en pesos chilenos (CLP), copian los datos bancarios del centro y suben su comprobante de transferencia. El profesor o administrador revisa y aprueba el pago.',
  },
  {
    q: '¿Puedo utilizarlo desde mi celular?',
    a: 'Sí. Toda la aplicación está diseñada con enfoque mobile-first y navegación inferior para que profesores y alumnos la usen diariamente desde el celular.',
  },
  {
    q: '¿Equeli reemplaza WhatsApp?',
    a: 'Equeli centraliza las conversaciones de clases, horarios y pagos con tarjetas interactivas conectadas al calendario. Además, mantiene enlaces opcionales a WhatsApp para centros que prefieran una transición gradual.',
  },
  {
    q: '¿Mis datos están protegidos?',
    a: 'Sí. Cada centro ecuestre opera en un espacio privado aislado mediante control de acceso por usuario y políticas de seguridad en base de datos, con almacenamiento privado para comprobantes y conversaciones.',
  },
];

export const LandingRedesignPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#252020] flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur border-b border-[#E9E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#inicio" className="shrink-0">
            <EqueliLogo size="sm" />
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#252020]/80">
            <a href="#inicio" className="hover:text-[#650D1B] transition">Inicio</a>
            <a href="#funcionalidades" className="hover:text-[#650D1B] transition">Funcionalidades</a>
            <a href="#para-profesores" className="hover:text-[#650D1B] transition">Para profesores</a>
            <a href="#para-alumnos" className="hover:text-[#650D1B] transition">Para alumnos</a>
            <a href="#planes" className="hover:text-[#650D1B] transition">Planes</a>
            <a href="#faq" className="hover:text-[#650D1B] transition">Preguntas frecuentes</a>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[#252020] hover:bg-[#E9E0D5]/50 transition"
            >
              Iniciar sesión
            </Link>
            <Link
              to="/demo"
              className="px-4 py-2.5 rounded-xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-sm font-semibold transition shadow-xs"
            >
              Probar demo
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl border border-[#E9E0D5] text-[#252020]"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E9E0D5] bg-[#FAF8F4] px-4 py-4 space-y-3 text-sm font-medium">
            <div className="grid gap-2">
              <a href="#inicio" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Inicio</a>
              <a href="#funcionalidades" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Funcionalidades</a>
              <a href="#para-profesores" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Para profesores</a>
              <a href="#para-alumnos" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Para alumnos</a>
              <a href="#planes" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Planes</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Preguntas frecuentes</a>
            </div>
            <div className="pt-3 border-t border-[#E9E0D5] grid grid-cols-2 gap-2">
              <Link
                to="/login"
                className="py-2.5 rounded-xl border border-[#E9E0D5] text-center font-semibold"
              >
                Iniciar sesión
              </Link>
              <Link
                to="/demo"
                className="py-2.5 rounded-xl bg-[#650D1B] text-[#FFF5DF] text-center font-semibold"
              >
                Probar demo
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Principal */}
      <section id="inicio" className="pt-14 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF5DF] border border-[#E9E0D5] text-xs font-semibold text-[#650D1B]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Plataforma para centros ecuestres y profesores</span>
            </div>

            <h1 className="font-serif-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#252020] leading-[1.08]">
              Tu mundo ecuestre, conectado.
            </h1>

            <p className="text-base sm:text-lg text-[#252020]/75 leading-relaxed max-w-xl">
              La plataforma que conecta a profesores, alumnos y centros ecuestres. Organiza tus clases, conversaciones, mensualidades y pagos desde un solo lugar.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                to="/demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] font-semibold text-sm transition shadow-sm"
              >
                <span>Probar demo gratis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white border border-[#E9E0D5] hover:border-[#650D1B]/40 text-[#252020] font-semibold text-sm transition"
              >
                Descubre cómo funciona
              </a>
            </div>

            <p className="text-xs text-[#252020]/60 font-medium">
              Sin registro. Sin tarjeta de crédito. Explora Equeli libremente.
            </p>
          </div>

          {/* Presentación visual desktop + móvil */}
          <div className="lg:col-span-6">
            <div className="relative bg-white border border-[#E9E0D5] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#E9E0D5] pb-3">
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-[#650D1B]" />
                  <span className="text-xs font-bold text-[#252020]">Vista Centro Ecuestre</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#650D1B] bg-[#FFF5DF] px-2.5 py-1 rounded-full">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Sincronizado con el celular</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Tarjeta Chat interactivo */}
                <div className="bg-[#FAF8F4] border border-[#E9E0D5] rounded-2xl p-3.5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#650D1B]">
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat con tarjeta de clase</span>
                  </div>
                  <div className="bg-white border border-[#E9E0D5] rounded-xl p-2.5 text-xs space-y-1.5">
                    <div className="font-bold text-[#252020]">Propuesta · Jueves 17:00</div>
                    <div className="text-[#252020]/70">Salto · Pista Principal · Caballo: Relámpago</div>
                    <div className="inline-block px-2.5 py-1 rounded-lg bg-[#650D1B] text-[#FFF5DF] text-[11px] font-semibold">
                      Aceptar y agendar
                    </div>
                  </div>
                </div>

                {/* Tarjeta Agenda y Pagos */}
                <div className="space-y-3">
                  <div className="bg-[#FAF8F4] border border-[#E9E0D5] rounded-2xl p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#650D1B]">
                      <Calendar className="w-4 h-4" />
                      <span>Agenda del día</span>
                    </div>
                    <div className="text-xs font-semibold text-[#252020]">17:00 · Camila Rojas (Salto)</div>
                    <div className="text-[11px] text-[#252020]/65">Sin conflictos de pista ni caballo</div>
                  </div>
                  <div className="bg-[#FFF5DF] border border-[#E9E0D5] rounded-2xl p-3.5 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#650D1B]">
                      <CreditCard className="w-4 h-4" />
                      <span>Mensualidades (CLP)</span>
                    </div>
                    <div className="text-xs font-semibold text-[#252020]">Comprobante verificado · Plan 8 clases</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección del Problema */}
      <section className="py-16 px-4 sm:px-6 bg-white border-y border-[#E9E0D5]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#252020]">
              Menos administración. Más tiempo para montar.
            </h2>
            <p className="text-[#252020]/75 text-base">
              Equeli centraliza en un solo espacio lo que hoy se resuelve entre chats dispersos, planillas y agendas personales.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: MessageCircle, title: 'Conversaciones difíciles de encontrar', desc: 'Acuerdos de horarios perdidos entre decenas de mensajes diarios en WhatsApp.' },
              { icon: Clock, title: 'Clases que necesitan reprogramarse', desc: 'Cambios de última hora que requieren confirmar pista, profesor y disponibilidad.' },
              { icon: CreditCard, title: 'Mensualidades pendientes', desc: 'Transferencias sin identificar, comprobantes sueltos y recordatorios manuales.' },
              { icon: Users, title: 'Dudas sobre clases restantes', desc: 'Alumnos preguntando constantemente cuántas clases les quedan del mes.' },
              { icon: RefreshCw, title: 'Recuperaciones olvidadas', desc: 'Clases justificadas que no quedan registradas ni con fecha de vencimiento clara.' },
              { icon: Shield, title: 'Horarios y caballos complejos', desc: 'Asignaciones simultáneas o sobrecarga diaria difícil de controlar a mano.' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E9E0D5] space-y-2">
                  <Icon className="w-5 h-5 text-[#650D1B]" />
                  <h3 className="font-bold text-sm text-[#252020]">{item.title}</h3>
                  <p className="text-xs text-[#252020]/70 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sección Funcionalidades */}
      <section id="funcionalidades" className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">Funcionalidades</span>
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#252020]">
              Todo conectado en cuatro pilares
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: MessageCircle,
                title: 'Conversa',
                desc: 'Comunícate con profesores y alumnos, comparte avisos y confirma clases.',
                preview: 'Tarjetas interactivas de propuesta de horario, recuperación y pago dentro del chat.',
              },
              {
                icon: Calendar,
                title: 'Organiza',
                desc: 'Gestiona horarios, reservas, asistencias y recuperaciones.',
                preview: 'Calendario diario, semanal y mensual con validación de profesor y caballo.',
              },
              {
                icon: CreditCard,
                title: 'Paga',
                desc: 'Consulta mensualidades, registra transferencias y controla pagos pendientes.',
                preview: 'Datos bancarios copiables en 1 toque, subida de comprobantes y verificación en CLP.',
              },
              {
                icon: Shield,
                title: 'Gestiona',
                desc: 'Administra alumnos, profesores, caballos y planes de clases.',
                preview: 'Módulo privado de caballos con carga diaria, planes flexibles y enlaces de invitación.',
              },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-white border border-[#E9E0D5] rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#FFF5DF] border border-[#E9E0D5] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#650D1B]" />
                    </div>
                    <h3 className="font-serif-heading text-2xl font-bold text-[#252020]">{f.title}</h3>
                  </div>
                  <p className="text-sm text-[#252020]/80">{f.desc}</p>
                  <div className="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E9E0D5] text-xs font-medium text-[#252020]/75">
                    {f.preview}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Para Profesores y Para Alumnos */}
      <section className="py-16 px-4 sm:px-6 bg-white border-y border-[#E9E0D5]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div id="para-profesores" className="bg-[#FAF8F4] border border-[#E9E0D5] rounded-3xl p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">Para profesores y centros</span>
              <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#252020]">
                Control diario desde tu celular
              </h3>
              <ul className="space-y-2.5 text-sm text-[#252020]/80">
                {[
                  'Organizar todas las clases desde una agenda.',
                  'Reducir tareas administrativas.',
                  'Controlar mensualidades.',
                  'Registrar asistencias.',
                  'Gestionar recuperaciones.',
                  'Administrar caballos.',
                  'Mantener informados a los alumnos.',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#650D1B] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/demo?role=teacher"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-sm font-semibold transition"
            >
              Explorar demo como profesor <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div id="para-alumnos" className="bg-[#FFF5DF]/50 border border-[#E9E0D5] rounded-3xl p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">Para alumnos y apoderados</span>
              <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#252020]">
                Claridad total sin preguntar por chat
              </h3>
              <ul className="space-y-2.5 text-sm text-[#252020]/80">
                {[
                  'Consultar próximas clases.',
                  'Saber cuántas clases quedan disponibles.',
                  'Solicitar recuperaciones.',
                  'Consultar mensualidades.',
                  'Enviar comprobantes de pago.',
                  'Comunicarse con su profesor.',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#650D1B] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/demo?role=student"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#252020] hover:opacity-90 text-[#FAF8F4] text-sm font-semibold transition"
            >
              Explorar demo como alumno <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">Cómo funciona</span>
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#252020]">
              En marcha en tres pasos simples
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: '01', title: 'El profesor crea su espacio ecuestre', desc: 'Configura el nombre de tu escuela o perfil independiente, tus horarios y tus planes.' },
              { n: '02', title: 'Invita a sus alumnos mediante un enlace', desc: 'Comparte un enlace privado para que alumnos y apoderados se vinculen en segundos.' },
              { n: '03', title: 'Todos comienzan a organizar', desc: 'Clases, conversaciones, recuperaciones y pagos sincronizados desde el primer día.' },
            ].map((s) => (
              <div key={s.n} className="bg-white border border-[#E9E0D5] rounded-3xl p-6 space-y-3">
                <span className="font-serif-heading text-3xl font-bold text-[#650D1B]">{s.n}</span>
                <h3 className="font-bold text-base text-[#252020]">{s.title}</h3>
                <p className="text-sm text-[#252020]/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planes y Precios */}
      <section id="planes" className="py-16 px-4 sm:px-6 bg-white border-y border-[#E9E0D5]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">
              Planes y precios en CLP
            </span>
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#252020]">
              Planes claros para profesores y centros ecuestres
            </h2>
            <p className="text-sm sm:text-base text-[#252020]/75 leading-relaxed">
              Los alumnos y apoderados utilizan Equeli <strong>gratuitamente</strong>. Comienza con{' '}
              <strong>{PILOT_TRIAL_DAYS} días de prueba gratuita</strong> para profesores y centros ecuestres, sin tarjeta de crédito y sin renovación automática durante el periodo piloto.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/registro"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-xs font-bold transition"
              >
                Comenzar prueba gratuita <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/demo"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#FAF8F4] border border-[#E9E0D5] hover:border-[#650D1B]/40 text-[#252020] text-xs font-bold transition"
              >
                Probar demo gratis
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {COMMERCIAL_PLANS.map((plan) => {
              const isHighlighted = Boolean(plan.highlighted);
              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6 border transition ${
                    isHighlighted
                      ? 'bg-[#FFF5DF] border-[#650D1B] shadow-sm'
                      : 'bg-[#FAF8F4] border-[#E9E0D5]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif-heading text-2xl font-bold text-[#252020]">
                          {plan.name}
                        </h3>
                        {isHighlighted && (
                          <span className="px-2.5 py-1 rounded-full bg-[#650D1B] text-[#FFF5DF] text-[10px] font-bold uppercase tracking-wider">
                            Recomendado
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#252020]/75 leading-relaxed">{plan.subtitle}</p>
                    </div>

                    <div className="pt-2 border-t border-[#E9E0D5]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#650D1B]">
                          {formatCLP(plan.priceCLP)}
                        </span>
                        <span className="text-xs font-semibold text-[#252020]/70">CLP / mes</span>
                      </div>
                      <div className="text-[11px] font-semibold text-[#650D1B] mt-1">
                        {PILOT_TRIAL_DAYS} días de prueba gratuita · Sin tarjeta
                      </div>
                    </div>

                    {/* Límites */}
                    <div className="grid grid-cols-1 gap-1.5 p-3.5 rounded-2xl bg-white border border-[#E9E0D5] text-xs font-semibold text-[#252020]">
                      <div>• {plan.limits.students}</div>
                      <div>• {plan.limits.teachers}</div>
                      <div>• {plan.limits.horses}</div>
                    </div>

                    {/* Funcionalidades incluidas */}
                    <div className="space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#252020]/60">
                        Incluye
                      </div>
                      <ul className="space-y-2 text-xs text-[#252020]/85">
                        {plan.includedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#650D1B] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Funcionalidades futuras */}
                    {plan.upcomingFeatures && plan.upcomingFeatures.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-[#E9E0D5]">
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
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold transition ${
                        isHighlighted
                          ? 'bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF]'
                          : 'bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF]'
                      }`}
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

          <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E9E0D5] text-xs text-[#252020]/75 leading-relaxed">
            <strong>Nota sobre precios e IVA:</strong> {IVA_DISCLOSURE}
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="faq" className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">Preguntas frecuentes</span>
            <h2 className="font-serif-heading text-3xl font-bold text-[#252020]">Resolvemos tus dudas</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white border border-[#E9E0D5] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm text-[#252020]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#650D1B] transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && <div className="px-5 pb-4 text-sm text-[#252020]/75 leading-relaxed">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#400810] text-[#FFF5DF] py-12 px-4 sm:px-6 mt-auto">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <EqueliLogo size="sm" textColor="text-[#FFF5DF]" />
            <p className="text-xs text-[#FFF5DF]/80 leading-relaxed">
              Tu mundo ecuestre, conectado. Plataforma de comunicación, agenda, planes y pagos para centros ecuestres.
            </p>
          </div>
          <div className="space-y-2 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#FFF5DF]/70">Producto</div>
            <div className="grid gap-1.5">
              <a href="#funcionalidades" className="hover:underline">Funcionalidades</a>
              <Link to="/demo" className="hover:underline">Demo interactiva</Link>
              <Link to="/login" className="hover:underline">Iniciar sesión</Link>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#FFF5DF]/70">Contacto</div>
            <div className="grid gap-1.5">
              <a href="mailto:contacto@equeli.cl" className="hover:underline">contacto@equeli.cl</a>
              <a
                href="https://instagram.com/equeli.app"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Instagram @equeli.app
              </a>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#FFF5DF]/70">Legal</div>
            <div className="grid gap-1.5">
              <button type="button" onClick={() => setLegalModal('privacy')} className="text-left hover:underline">
                Política de privacidad
              </button>
              <button type="button" onClick={() => setLegalModal('terms')} className="text-left hover:underline">
                Términos y condiciones
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4 border border-[#E9E0D5]">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-heading text-xl font-bold text-[#252020]">
                {legalModal === 'privacy' ? 'Política de Privacidad' : 'Términos y Condiciones'}
              </h3>
              <button type="button" onClick={() => setLegalModal(null)}>
                <X className="w-5 h-5 text-[#252020]" />
              </button>
            </div>
            <p className="text-sm text-[#252020]/80 leading-relaxed">
              {legalModal === 'privacy'
                ? 'Equeli resguarda la información de cada centro ecuestre en espacios privados aislados. Los comprobantes y conversaciones se almacenan con acceso restringido únicamente a los usuarios autorizados de cada centro.'
                : 'Equeli es una plataforma de gestión y comunicación para centros ecuestres y profesores. Los alumnos acceden gratuitamente mediante invitación de su centro.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
