import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { EqueliLogo } from '../components/common/EqueliLogo';
import { CheckCircle2, Users, User, Plus, Trash2, AlertCircle } from 'lucide-react';

interface InvitationPreview {
  valid: boolean;
  reason?: string;
  club_id?: string;
  club_name?: string;
  club_location?: string;
  role?: string;
}

export const JoinClubPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const { user, profile, refreshMemberships } = useAuth();
  const navigate = useNavigate();

  const [preview, setPreview] = useState<InvitationPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isGuardian, setIsGuardian] = useState(false);
  const [studentName, setStudentName] = useState(profile?.full_name || '');
  const [minors, setMinors] = useState<string[]>(['']);

  useEffect(() => {
    if (!token) return;
    supabase
      .rpc('get_invitation_preview', { p_token: token })
      .then(({ data, error: err }) => {
        if (err) setPreview({ valid: false, reason: err.message });
        else setPreview(data as InvitationPreview);
        setLoading(false);
      });
  }, [token]);

  useEffect(() => {
    if (profile?.full_name && !studentName) setStudentName(profile.full_name);
  }, [profile, studentName]);

  const handleAccept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate(`/login?redirect=/join/${token}`);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const cleanedMinors = isGuardian ? minors.map((m) => m.trim()).filter(Boolean) : [];
      if (isGuardian && cleanedMinors.length === 0) {
        setError('Ingresa al menos el nombre de un alumno menor a cargo.');
        setSubmitting(false);
        return;
      }

      const { error: rpcErr } = await supabase.rpc('accept_club_invitation', {
        p_token: token,
        p_student_name: isGuardian ? null : studentName.trim(),
        p_is_guardian: isGuardian,
        p_minor_names: isGuardian ? cleanedMinors : null,
      });

      if (rpcErr) throw rpcErr;
      await refreshMemberships();
      navigate('/app', { replace: true });
    } catch (err: any) {
      setError(err.message || 'No se pudo completar la vinculación');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center p-4 text-sm text-[#7a5c43]">
        Verificando invitación...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white border border-[#E9E0D5] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <EqueliLogo size="sm" />

        {!preview?.valid ? (
          <div className="space-y-4">
            <div className="flex items-start gap-2 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">Invitación no disponible</div>
                <div className="text-xs mt-1">{preview?.reason || 'El enlace expiró o ya no es válido.'}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full py-3 rounded-2xl bg-[#252020] text-white text-sm font-bold"
            >
              Ir al inicio
            </button>
          </div>
        ) : (
          <form onSubmit={handleAccept} className="space-y-5">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#650D1B] bg-[#650D1B]/10 px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Invitación válida
              </span>
              <h1 className="text-xl font-extrabold text-[#252020] mt-2">
                Únete a {preview.club_name}
              </h1>
              {preview.club_location && (
                <p className="text-xs text-[#7a5c43] mt-0.5">{preview.club_location}</p>
              )}
            </div>

            {!user ? (
              <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E9E0D5] space-y-3">
                <p className="text-xs text-[#5a3e2b]">
                  Para quedar vinculado a este centro ecuestre, primero ingresa o crea tu cuenta en Equeli.
                </p>
                <button
                  type="button"
                  onClick={() => navigate(`/login?redirect=/join/${token}`)}
                  className="w-full py-3 rounded-2xl bg-[#650D1B] text-white font-bold text-sm"
                >
                  Ingresar o Crear Cuenta
                </button>
              </div>
            ) : (
              <>
                {preview.role === 'student' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setIsGuardian(false)}
                        className={`p-3 rounded-2xl border text-left transition ${
                          !isGuardian ? 'border-[#650D1B] bg-[#650D1B]/5' : 'border-[#E9E0D5]'
                        }`}
                      >
                        <User className="w-4 h-4 text-[#650D1B] mb-1" />
                        <div className="text-xs font-bold text-[#252020]">Soy Alumno</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsGuardian(true)}
                        className={`p-3 rounded-2xl border text-left transition ${
                          isGuardian ? 'border-[#650D1B] bg-[#650D1B]/5' : 'border-[#E9E0D5]'
                        }`}
                      >
                        <Users className="w-4 h-4 text-[#650D1B] mb-1" />
                        <div className="text-xs font-bold text-[#252020]">Soy Apoderado</div>
                      </button>
                    </div>

                    {!isGuardian ? (
                      <label className="block space-y-1">
                        <span className="text-xs font-bold text-[#252020]">Tu nombre como alumno</span>
                        <input
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm"
                        />
                      </label>
                    ) : (
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-[#252020] block">
                          Alumnos menores a tu cargo
                        </span>
                        {minors.map((name, idx) => (
                          <div key={idx} className="flex gap-2">
                            <input
                              type="text"
                              required
                              value={name}
                              onChange={(e) => {
                                const next = [...minors];
                                next[idx] = e.target.value;
                                setMinors(next);
                              }}
                              placeholder={`Nombre alumno ${idx + 1}`}
                              className="flex-1 px-4 py-2.5 rounded-2xl border border-[#E9E0D5] bg-[#FAF8F4] text-sm"
                            />
                            {minors.length > 1 && (
                              <button
                                type="button"
                                onClick={() => setMinors(minors.filter((_, i) => i !== idx))}
                                className="p-2.5 rounded-2xl border border-[#E9E0D5] text-rose-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => setMinors([...minors, ''])}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#650D1B]"
                        >
                          <Plus className="w-3.5 h-3.5" /> Agregar otro alumno
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {error && (
                  <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-2xl bg-[#650D1B] hover:bg-[#400810] text-white font-bold text-sm disabled:opacity-60"
                >
                  {submitting ? 'Vinculando...' : 'Unirme al Centro Ecuestre'}
                </button>
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
