import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { EqueliLogo } from '../components/common/EqueliLogo';
import { Building2, UserCheck, Link2, ArrowRight, LogOut } from 'lucide-react';

export const OnboardingClubPage: React.FC = () => {
  const { refreshMemberships, signOut, profile } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'create' | 'join'>('create');
  const [clubName, setClubName] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [isIndependent, setIsIndependent] = useState(true);
  const [inviteToken, setInviteToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreateClub = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clubName.trim()) return;
    setError(null);
    setLoading(true);
    try {
      const { error: rpcError } = await supabase.rpc('create_club_with_owner', {
        p_name: clubName.trim(),
        p_location: location.trim(),
        p_phone: phone.trim(),
        p_is_independent: isIndependent,
      });
      if (rpcError) throw rpcError;
      await refreshMemberships();
      navigate('/app', { replace: true });
    } catch (err: any) {
      setError(err.message || 'No se pudo crear el centro ecuestre');
    } finally {
      setLoading(false);
    }
  };

  const handleGoToInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inviteToken.trim().split('/').pop() || '';
    if (!cleaned) return;
    navigate(`/join/${cleaned}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-center px-4 py-8">
      <div className="max-w-lg w-full mx-auto bg-white border border-[#E9E0D5] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <EqueliLogo size="sm" />
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a5c43] hover:text-[#252020]"
          >
            <LogOut className="w-3.5 h-3.5" />
            Salir
          </button>
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-[#252020]">
            Hola, {profile?.full_name || 'bienvenido'}
          </h1>
          <p className="text-sm text-[#7a5c43] mt-1">
            Crea tu propia escuela o únete al centro ecuestre donde tomas clases.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#FAF8F4] border border-[#E9E0D5]">
          <button
            type="button"
            onClick={() => setTab('create')}
            className={`py-2.5 rounded-xl text-xs font-bold transition ${
              tab === 'create' ? 'bg-[#650D1B] text-white shadow-xs' : 'text-[#7a5c43]'
            }`}
          >
            Crear mi Escuela
          </button>
          <button
            type="button"
            onClick={() => setTab('join')}
            className={`py-2.5 rounded-xl text-xs font-bold transition ${
              tab === 'join' ? 'bg-[#650D1B] text-white shadow-xs' : 'text-[#7a5c43]'
            }`}
          >
            Tengo una Invitación
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            {error}
          </div>
        )}

        {tab === 'create' ? (
          <form onSubmit={handleCreateClub} className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsIndependent(true)}
                className={`p-3 rounded-2xl border text-left transition space-y-1 ${
                  isIndependent
                    ? 'border-[#650D1B] bg-[#650D1B]/5 text-[#252020]'
                    : 'border-[#E9E0D5] text-[#7a5c43]'
                }`}
              >
                <UserCheck className="w-4 h-4 text-[#650D1B]" />
                <div className="text-xs font-bold">Profesor Independiente</div>
                <div className="text-[11px] opacity-80">Sin otros trabajadores</div>
              </button>
              <button
                type="button"
                onClick={() => setIsIndependent(false)}
                className={`p-3 rounded-2xl border text-left transition space-y-1 ${
                  !isIndependent
                    ? 'border-[#650D1B] bg-[#650D1B]/5 text-[#252020]'
                    : 'border-[#E9E0D5] text-[#7a5c43]'
                }`}
              >
                <Building2 className="w-4 h-4 text-[#650D1B]" />
                <div className="text-xs font-bold">Centro Ecuestre</div>
                <div className="text-[11px] opacity-80">Varios profesores y pistas</div>
              </button>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#252020]">
                {isIndependent ? 'Nombre de tu escuela o marca' : 'Nombre del centro ecuestre'}
              </span>
              <input
                type="text"
                required
                value={clubName}
                onChange={(e) => setClubName(e.target.value)}
                placeholder={isIndependent ? 'Ej: Clases de Equitación Sofía' : 'Ej: Club Ecuestre Los Robles'}
                className="w-full px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#650D1B]"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#252020]">Comuna / Ciudad</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ej: Chicureo, Colina"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#650D1B]"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#252020]">Teléfono de contacto</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+56 9 1234 5678"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#650D1B]"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition disabled:opacity-60"
            >
              <span>{loading ? 'Creando espacio...' : 'Crear mi espacio en Equeli'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleGoToInvite} className="space-y-4">
            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#252020]">Enlace o código de invitación</span>
              <div className="relative">
                <Link2 className="w-4 h-4 text-[#8a6e57] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={inviteToken}
                  onChange={(e) => setInviteToken(e.target.value)}
                  placeholder="Pega el enlace o código enviado por tu profesor"
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#650D1B]"
                />
              </div>
            </label>
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-white font-bold text-sm inline-flex items-center justify-center gap-2"
            >
              <span>Continuar con la invitación</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
