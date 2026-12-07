import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { EqueliLogo } from '../components/common/EqueliLogo';
import { Menu, X } from 'lucide-react';

interface MarketingLayoutProps {
  children: React.ReactNode;
}

const NAV_LINKS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/funcionalidades', label: 'Funcionalidades' },
  { to: '/profesores', label: 'Profesores' },
  { to: '/alumnos', label: 'Alumnos' },
  { to: '/precios', label: 'Precios' },
  { to: '/contacto', label: 'Contacto' },
];

export const MarketingLayout: React.FC<MarketingLayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#252020] flex flex-col">
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur border-b border-[#E9E0D5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <EqueliLogo size="sm" />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `transition ${
                    isActive
                      ? 'text-[#650D1B] font-semibold'
                      : 'text-[#252020]/75 hover:text-[#650D1B]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              className="hidden lg:inline-flex px-3.5 py-2 rounded-xl text-sm font-semibold text-[#252020] hover:bg-[#E9E0D5]/50 transition"
            >
              Iniciar sesión
            </Link>
            <Link
              to="/demo"
              className="px-4 py-2 rounded-xl bg-[#650D1B] hover:bg-[#400810] text-[#FFF5DF] text-xs sm:text-sm font-semibold transition"
            >
              Probar demo gratis
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl border border-[#E9E0D5] text-[#252020]"
              aria-label="Abrir menú"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E9E0D5] bg-[#FAF8F4] px-4 py-4 space-y-2 text-sm">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-xl ${
                    isActive ? 'bg-[#FFF5DF] text-[#650D1B] font-semibold' : 'text-[#252020]/80'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-[#E9E0D5] flex gap-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-[#E9E0D5] text-center font-semibold"
              >
                Iniciar sesión
              </Link>
              <Link
                to="/demo"
                onClick={() => setMobileOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#650D1B] text-[#FFF5DF] text-center font-semibold"
              >
                Probar demo gratis
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#E9E0D5] bg-[#400810] text-[#FFF5DF] py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <EqueliLogo size="sm" textColor="text-[#FFF5DF]" />
            <p className="text-xs text-[#FFF5DF]/75 max-w-xs">
              Tu mundo ecuestre, conectado.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#FFF5DF]/85">
            <Link to="/funcionalidades" className="hover:underline">Funcionalidades</Link>
            <Link to="/precios" className="hover:underline">Precios</Link>
            <Link to="/preguntas-frecuentes" className="hover:underline">Preguntas frecuentes</Link>
            <Link to="/contacto" className="hover:underline">Contacto</Link>
            <a href="https://instagram.com/equeli.app" target="_blank" rel="noreferrer" className="hover:underline">
              @equeli.app
            </a>
            <button type="button" onClick={() => setLegalModal('privacy')} className="hover:underline">
              Privacidad
            </button>
            <button type="button" onClick={() => setLegalModal('terms')} className="hover:underline">
              Términos
            </button>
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
                ? 'Equeli resguarda la información de cada centro ecuestre en espacios privados aislados. Los comprobantes y conversaciones tienen acceso restringido únicamente a los usuarios autorizados de cada centro.'
                : 'Equeli es una plataforma de gestión y comunicación para centros ecuestres y profesores. Los alumnos y apoderados acceden gratuitamente mediante invitación de su centro.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
