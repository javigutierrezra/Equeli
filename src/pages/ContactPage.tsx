import React, { useState } from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { Mail, Instagram, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [club, setClub] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <MarketingLayout>
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#650D1B]">Contacto</span>
            <h1 className="font-serif-heading text-4xl font-bold text-[#252020]">
              Conversemos sobre tu centro ecuestre
            </h1>
            <p className="text-sm text-[#252020]/75 leading-relaxed">
              Si quieres sumarte al programa piloto, resolver dudas sobre Equeli o coordinar una demostración guiada, escríbenos.
            </p>

            <div className="space-y-3 pt-2 text-sm">
              <a href="mailto:contacto@equeli.cl" className="flex items-center gap-2.5 font-semibold text-[#650D1B] hover:underline">
                <Mail className="w-4 h-4" /> contacto@equeli.cl
              </a>
              <a
                href="https://instagram.com/equeli.app"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 font-semibold text-[#650D1B] hover:underline"
              >
                <Instagram className="w-4 h-4" /> @equeli.app
              </a>
            </div>
          </div>

          <div className="md:col-span-7 bg-white border border-[#E9E0D5] rounded-3xl p-7">
            {sent ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#650D1B] mx-auto" />
                <h2 className="font-serif-heading text-2xl font-bold text-[#252020]">Mensaje recibido</h2>
                <p className="text-sm text-[#252020]/75">
                  Gracias por escribirnos, {name}. Te responderemos a {email} a la brevedad.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#252020]">Nombre</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#252020]">Centro ecuestre o escuela</span>
                  <input
                    type="text"
                    value={club}
                    onChange={(e) => setClub(e.target.value)}
                    placeholder="Opcional si eres profesor independiente"
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#252020]">Correo electrónico</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.cl"
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#252020]">Mensaje</span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntanos cuántos alumnos o profesores participan en tu escuela..."
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-sm font-semibold transition"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
