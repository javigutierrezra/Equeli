import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { useStudents, useClubPlans } from '../../hooks/useEqueliData';
import { HorsesModule } from '../horses/HorsesModule';
import { PaymentsModule } from '../payments/PaymentsModule';
import { formatCLP } from '../../lib/format';
import { Link2, Copy, Check, Plus, Users, Shield, Package, CreditCard, Settings, Download } from 'lucide-react';

export const ManagementModule: React.FC = () => {
  const { activeClub, user, refreshMemberships } = useAuth();
  const qc = useQueryClient();

  const { data: students = [] } = useStudents();
  const { data: plans = [] } = useClubPlans();

  const [section, setSection] = useState<'students' | 'horses' | 'plans' | 'payments' | 'settings'>('students');
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [copiedInvite, setCopiedInvite] = useState(false);

  // Nuevo plan
  const [planName, setPlanName] = useState('');
  const [planSessions, setPlanSessions] = useState('4');
  const [planPrice, setPlanPrice] = useState('120000');

  // Asignar plan a alumno
  const [assignStudentId, setAssignStudentId] = useState('');
  const [assignPlanId, setAssignPlanId] = useState('');

  // Datos bancarios
  const [bankName, setBankName] = useState(activeClub?.bank_details?.bank_name || '');
  const [accountNumber, setAccountNumber] = useState(activeClub?.bank_details?.account_number || '');
  const [holderName, setHolderName] = useState(activeClub?.bank_details?.holder_name || '');
  const [holderRut, setHolderRut] = useState(activeClub?.bank_details?.holder_rut || '');
  const [savedMsg, setSavedMsg] = useState(false);

  const handleGenerateInvite = async () => {
    if (!activeClub || !user) return;
    const { data, error } = await supabase
      .from('club_invitations')
      .insert({ club_id: activeClub.id, role: 'student', created_by: user.id })
      .select('token')
      .single();
    if (!error && data) {
      const url = `${window.location.origin}/join/${data.token}`;
      setInviteUrl(url);
      navigator.clipboard.writeText(url);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2500);
    }
  };

  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClub || !planName.trim()) return;
    await supabase.from('club_plans').insert({
      club_id: activeClub.id,
      name: planName.trim(),
      sessions_count: Number(planSessions) || 4,
      price_clp: Number(planPrice) || 0,
      validity_days: 30,
    });
    qc.invalidateQueries({ queryKey: ['club_plans', activeClub.id] });
    setPlanName('');
  };

  const handleAssignPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClub || !assignStudentId || !assignPlanId) return;
    const plan = plans.find((p) => p.id === assignPlanId);
    if (!plan) return;

    const expires = new Date();
    expires.setDate(expires.getDate() + plan.validity_days);

    const { data: sub } = await supabase
      .from('student_subscriptions')
      .insert({
        club_id: activeClub.id,
        student_id: assignStudentId,
        plan_id: plan.id,
        plan_name: plan.name,
        sessions_total: plan.sessions_count,
        price_clp: plan.price_clp,
        expires_at: expires.toISOString().slice(0, 10),
        status: 'active',
      })
      .select('id')
      .single();

    if (sub) {
      await supabase.from('payments').insert({
        club_id: activeClub.id,
        student_id: assignStudentId,
        subscription_id: sub.id,
        concept: plan.name,
        amount_clp: plan.price_clp,
        due_date: new Date().toISOString().slice(0, 10),
        status: 'pending',
      });
    }

    qc.invalidateQueries({ queryKey: ['student_subscriptions'] });
    qc.invalidateQueries({ queryKey: ['payments', activeClub.id] });
  };

  const handleSaveBank = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClub) return;
    await supabase
      .from('clubs')
      .update({
        bank_details: {
          ...activeClub.bank_details,
          bank_name: bankName,
          account_number: accountNumber,
          holder_name: holderName,
          holder_rut: holderRut,
        },
      })
      .eq('id', activeClub.id);
    await refreshMemberships();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  };

  const handleExportClubData = async () => {
    if (!activeClub) return;
    const exportObj = {
      club: activeClub,
      students,
      plans,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `equeli-respaldo-${activeClub.slug}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: 'students', label: 'Alumnos', icon: Users },
    { id: 'horses', label: 'Caballos', icon: Shield },
    { id: 'plans', label: 'Planes', icon: Package },
    { id: 'payments', label: 'Pagos', icon: CreditCard },
    { id: 'settings', label: 'Centro', icon: Settings },
  ] as const;

  return (
    <div className="space-y-4">
      {/* Sub-navegación horizontal */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold shrink-0 transition ${
                section === t.id
                  ? 'bg-[#650D1B] text-white'
                  : 'bg-white border border-[#E9E0D5] text-[#7a5c43]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {section === 'students' && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-extrabold text-sm text-[#252020]">Invitar Alumnos o Apoderados</div>
                <div className="text-xs text-[#7a5c43]">
                  Comparte este enlace por WhatsApp para que se vinculen a tu centro.
                </div>
              </div>
              <button
                type="button"
                onClick={handleGenerateInvite}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#650D1B] text-white text-xs font-bold shrink-0"
              >
                <Link2 className="w-3.5 h-3.5" />
                Generar Enlace
              </button>
            </div>
            {inviteUrl && (
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E0D5] text-xs">
                <span className="truncate font-mono text-[#252020]">{inviteUrl}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(inviteUrl);
                    setCopiedInvite(true);
                    setTimeout(() => setCopiedInvite(false), 2000);
                  }}
                  className="inline-flex items-center gap-1 font-bold text-[#650D1B] shrink-0"
                >
                  {copiedInvite ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedInvite ? 'Copiado' : 'Copiar'}
                </button>
              </div>
            )}
          </div>

          <div className="bg-white border border-[#E9E0D5] rounded-3xl divide-y divide-[#E9E0D5]">
            {students.length === 0 ? (
              <div className="p-6 text-center text-sm text-[#7a5c43]">
                Aún no hay alumnos vinculados. Genera un enlace de invitación arriba.
              </div>
            ) : (
              students.map((s) => (
                <div key={s.id} className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#252020]">{s.full_name}</div>
                    <div className="text-xs text-[#7a5c43]">
                      {s.level} {s.guardian_user_id ? '· Con apoderado' : ''}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold">
                    Activo
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {section === 'horses' && <HorsesModule />}
      {section === 'payments' && <PaymentsModule />}

      {section === 'plans' && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {plans.map((p) => (
              <div key={p.id} className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-1">
                <div className="font-extrabold text-sm text-[#252020]">{p.name}</div>
                <div className="text-lg font-extrabold text-[#650D1B]">{formatCLP(p.price_clp)}</div>
                <div className="text-xs text-[#7a5c43]">
                  {p.sessions_count} clases · Vigencia {p.validity_days} días
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleCreatePlan} className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-3">
            <div className="font-extrabold text-sm text-[#252020]">Crear nuevo plan</div>
            <div className="grid sm:grid-cols-3 gap-2">
              <input
                type="text"
                required
                value={planName}
                onChange={(e) => setPlanName(e.target.value)}
                placeholder="Ej: Pack 6 Clases"
                className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
              <input
                type="number"
                required
                value={planSessions}
                onChange={(e) => setPlanSessions(e.target.value)}
                placeholder="Clases"
                className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
              <input
                type="number"
                required
                value={planPrice}
                onChange={(e) => setPlanPrice(e.target.value)}
                placeholder="Precio CLP"
                className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
            </div>
            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#650D1B] text-white text-xs font-bold">
              <Plus className="w-4 h-4" /> Guardar Plan
            </button>
          </form>

          {students.length > 0 && plans.length > 0 && (
            <form onSubmit={handleAssignPlan} className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-3">
              <div className="font-extrabold text-sm text-[#252020]">Asignar plan a un alumno</div>
              <div className="grid sm:grid-cols-2 gap-2">
                <select
                  required
                  value={assignStudentId}
                  onChange={(e) => setAssignStudentId(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                >
                  <option value="">Selecciona alumno</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.full_name}</option>
                  ))}
                </select>
                <select
                  required
                  value={assignPlanId}
                  onChange={(e) => setAssignPlanId(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                >
                  <option value="">Selecciona plan</option>
                  {plans.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({formatCLP(p.price_clp)})</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="px-4 py-2 rounded-2xl bg-[#252020] text-white text-xs font-bold">
                Activar plan y generar mensualidad
              </button>
            </form>
          )}
        </div>
      )}

      {section === 'settings' && (
        <div className="space-y-4">
          <form onSubmit={handleSaveBank} className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-3">
            <div className="font-extrabold text-sm text-[#252020]">Datos Bancarios del Centro (para transferencias)</div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                placeholder="Banco (ej: Banco de Chile)"
                className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Número de cuenta"
                className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
              <input
                type="text"
                value={holderName}
                onChange={(e) => setHolderName(e.target.value)}
                placeholder="Nombre titular"
                className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
              <input
                type="text"
                value={holderRut}
                onChange={(e) => setHolderRut(e.target.value)}
                placeholder="RUT titular"
                className="px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
            </div>
            <div className="flex items-center gap-3">
              <button type="submit" className="px-4 py-2.5 rounded-2xl bg-[#650D1B] text-white text-xs font-bold">
                Guardar datos bancarios
              </button>
              {savedMsg && <span className="text-xs font-bold text-emerald-700">Guardado</span>}
            </div>
          </form>

          <div className="bg-white border border-[#E9E0D5] rounded-3xl p-4 flex items-center justify-between">
            <div>
              <div className="font-extrabold text-sm text-[#252020]">Respaldo y Exportación</div>
              <div className="text-xs text-[#7a5c43]">
                Plan actual: <span className="font-bold uppercase">{activeClub?.subscription_plan}</span> ({activeClub?.subscription_status})
              </div>
            </div>
            <button
              type="button"
              onClick={handleExportClubData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border border-[#E9E0D5] text-xs font-bold text-[#252020]"
            >
              <Download className="w-4 h-4" /> Exportar JSON
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
