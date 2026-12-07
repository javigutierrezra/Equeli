import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EqueliLogo } from '../components/common/EqueliLogo';
import { ArrowLeft, Mail, Lock, User, Phone, CheckCircle2, AlertCircle } from 'lucide-react';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialMode = 'login' }) => {
  const { signIn, signUp, resetPassword } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/app';

  const [mode, setMode] = useState<'login' | 'register' | 'reset'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      if (mode === 'login') {
        const res = await signIn(email, password);
        if (res.error) setError(res.error);
        else navigate(redirectTo, { replace: true });
      } else if (mode === 'register') {
        if (!fullName.trim()) {
          setError('Ingresa tu nombre completo');
          setSubmitting(false);
          return;
        }
        const res = await signUp(email, password, fullName.trim(), phone.trim());
        if (res.error) setError(res.error);
        else {
          setSuccessMsg('Cuenta creada. Si tu correo requiere confirmación, revísalo o intenta ingresar.');
          navigate(redirectTo, { replace: true });
        }
      } else {
        const res = await resetPassword(email);
        if (res.error) setError(res.error);
        else setSuccessMsg('Te enviamos un enlace para restablecer tu contraseña.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-center px-4 py-8">
      <div className="max-w-md w-full mx-auto bg-white border border-[#E9E0D5] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a5c43] hover:text-[#252020]"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver
          </button>
          <EqueliLogo size="sm" />
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-[#252020]">
            {mode === 'login' && 'Ingresa a Equeli'}
            {mode === 'register' && 'Crea tu cuenta'}
            {mode === 'reset' && 'Recuperar contraseña'}
          </h1>
          <p className="text-sm text-[#7a5c43] mt-1">
            {mode === 'login' && 'Tu escuela ecuestre, chats, agenda y pagos en un solo lugar.'}
            {mode === 'register' && 'Regístrate para crear tu centro o unirte con una invitación.'}
            {mode === 'reset' && 'Ingresa tu correo y te enviaremos instrucciones.'}
          </p>
        </div>

        {/* Acceso a la demo sin registro */}
        <div className="p-3.5 rounded-2xl bg-[#FFF5DF] border border-[#E9E0D5] flex items-center justify-between gap-2 text-xs">
          <span className="text-[#252020] font-medium">¿Solo quieres conocer Equeli?</span>
          <Link to="/demo" className="font-bold text-[#650D1B] hover:underline shrink-0">
            Probar demo gratis →
          </Link>
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-start gap-2 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#252020]">Nombre completo</span>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8a6e57] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej: Camila Rojas"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#650D1B]"
                  />
                </div>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#252020]">Teléfono (WhatsApp)</span>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#8a6e57] absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+56 9 1234 5678"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#650D1B]"
                  />
                </div>
              </label>
            </>
          )}

          <label className="block space-y-1">
            <span className="text-xs font-bold text-[#252020]">Correo electrónico</span>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#8a6e57] absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.cl"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#650D1B]"
              />
            </div>
          </label>

          {mode !== 'reset' && (
            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#252020]">Contraseña</span>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8a6e57] absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#650D1B]"
                />
              </div>
            </label>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-white font-bold text-sm transition disabled:opacity-60"
          >
            {submitting
              ? 'Procesando...'
              : mode === 'login'
              ? 'Ingresar'
              : mode === 'register'
              ? 'Crear cuenta'
              : 'Enviar enlace'}
          </button>
        </form>

        <div className="pt-2 border-t border-[#E9E0D5] flex flex-wrap items-center justify-between gap-2 text-xs text-[#7a5c43]">
          {mode === 'login' ? (
            <>
              <button type="button" onClick={() => setMode('register')} className="font-bold text-[#650D1B] hover:underline">
                ¿No tienes cuenta? Regístrate
              </button>
              <button type="button" onClick={() => setMode('reset')} className="hover:underline">
                Olvidé mi contraseña
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setMode('login')} className="font-bold text-[#650D1B] hover:underline">
              Ya tengo cuenta · Ingresar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
