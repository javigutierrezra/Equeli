import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { usePayments, useStudents } from '../../hooks/useEqueliData';
import { formatCLP, PAYMENT_STATUS_LABELS } from '../../lib/format';
import { Upload, CheckCircle2, XCircle, Copy, Download, Plus, Building2, X } from 'lucide-react';

export const PaymentsModule: React.FC = () => {
  const { activeClub, isStaff, user } = useAuth();
  const qc = useQueryClient();

  const { data: payments = [], isLoading } = usePayments();
  const { data: students = [] } = useStudents();

  const [copiedBank, setCopiedBank] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [showNewPayment, setShowNewPayment] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [concept, setConcept] = useState('Mensualidad Mes Actual');
  const [amountCLP, setAmountCLP] = useState('120000');
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().slice(0, 10));

  const bank = activeClub?.bank_details;

  const handleCopyBank = () => {
    if (!bank) return;
    const text = `${bank.bank_name}\n${bank.account_type}: ${bank.account_number}\nTitular: ${bank.holder_name} (${bank.holder_rut})\nEmail: ${bank.notification_email}`;
    navigator.clipboard.writeText(text);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2000);
  };

  const handleUploadReceipt = async (paymentId: string, file: File) => {
    if (!activeClub || !user) return;
    setUploadingId(paymentId);
    try {
      const ext = file.name.split('.').pop() || 'jpg';
      const path = `${activeClub.id}/${paymentId}_${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage.from('receipts').upload(path, file, { upsert: true });
      if (upErr) throw upErr;

      await supabase
        .from('payments')
        .update({ receipt_path: path, status: 'in_review', submitted_by: user.id })
        .eq('id', paymentId);

      qc.invalidateQueries({ queryKey: ['payments', activeClub.id] });
    } finally {
      setUploadingId(null);
    }
  };

  const handleReview = async (paymentId: string, approved: boolean) => {
    await supabase.rpc('review_payment_receipt', {
      p_payment_id: paymentId,
      p_approved: approved,
    });
    qc.invalidateQueries({ queryKey: ['payments', activeClub?.id] });
  };

  const handleCreateCharge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClub || !studentId) return;
    await supabase.from('payments').insert({
      club_id: activeClub.id,
      student_id: studentId,
      concept,
      amount_clp: Number(amountCLP) || 0,
      due_date: dueDate,
      status: 'pending',
      method: 'transfer',
    });
    qc.invalidateQueries({ queryKey: ['payments', activeClub.id] });
    setShowNewPayment(false);
  };

  const handleExportCSV = () => {
    const rows = [
      ['Alumno', 'Concepto', 'Monto CLP', 'Pagado CLP', 'Vencimiento', 'Estado'],
      ...payments.map((p) => [
        p.student?.full_name || '',
        p.concept,
        String(p.amount_clp),
        String(p.paid_amount_clp),
        p.due_date,
        p.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `equeli-pagos-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalApprovedMonth = payments
    .filter((p) => p.status === 'approved' || p.status === 'partial')
    .reduce((acc, p) => acc + (p.paid_amount_clp || p.amount_clp), 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-extrabold text-[#252020]">Pagos (CLP)</h2>
        {isStaff && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white border border-[#E9E0D5] text-xs font-bold text-[#252020]"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar
            </button>
            <button
              type="button"
              onClick={() => {
                if (!studentId && students[0]) setStudentId(students[0].id);
                setShowNewPayment(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#650D1B] text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              Nuevo Cobro
            </button>
          </div>
        )}
      </div>

      {isStaff && (
        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-[#7a5c43]">Ingresos aprobados</div>
            <div className="text-2xl font-extrabold text-[#650D1B]">{formatCLP(totalApprovedMonth)}</div>
          </div>
          <div className="text-right text-xs text-[#7a5c43]">
            <div>Pendientes: {payments.filter((p) => p.status === 'pending').length}</div>
            <div>Por revisar: {payments.filter((p) => p.status === 'in_review').length}</div>
          </div>
        </div>
      )}

      {/* Datos bancarios del centro para transferencia */}
      {bank && (bank.bank_name || bank.account_number) && (
        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-[#252020]">
              <Building2 className="w-4 h-4 text-[#650D1B]" />
              Datos para transferencia
            </div>
            <button
              type="button"
              onClick={handleCopyBank}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#650D1B]"
            >
              <Copy className="w-3.5 h-3.5" />
              {copiedBank ? 'Copiado' : 'Copiar datos'}
            </button>
          </div>
          <div className="text-xs text-[#5a3e2b] space-y-0.5">
            <div>{bank.bank_name} · {bank.account_type}</div>
            <div className="font-mono font-bold text-[#252020]">{bank.account_number}</div>
            <div>{bank.holder_name} · RUT {bank.holder_rut}</div>
          </div>
        </div>
      )}

      {/* Listado de pagos */}
      {isLoading ? (
        <div className="p-8 text-center text-sm text-[#7a5c43]">Cargando pagos...</div>
      ) : payments.length === 0 ? (
        <div className="bg-white border border-[#E9E0D5] rounded-3xl p-8 text-center text-sm text-[#7a5c43]">
          No hay registros de pagos aún.
        </div>
      ) : (
        <div className="space-y-3">
          {payments.map((pay) => {
            const st = PAYMENT_STATUS_LABELS[pay.status] || PAYMENT_STATUS_LABELS.pending;
            return (
              <div key={pay.id} className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    {isStaff && pay.student?.full_name && (
                      <div className="text-xs font-bold text-[#650D1B]">{pay.student.full_name}</div>
                    )}
                    <div className="font-bold text-sm text-[#252020]">{pay.concept}</div>
                    <div className="text-xs text-[#7a5c43]">Vence: {pay.due_date}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-extrabold text-base text-[#252020]">{formatCLP(pay.amount_clp)}</div>
                    <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${st.color}`}>
                      {st.label}
                    </span>
                  </div>
                </div>

                {/* Acciones alumno: subir comprobante */}
                {!isStaff && (pay.status === 'pending' || pay.status === 'rejected') && (
                  <label className="flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl bg-[#650D1B] text-white text-xs font-bold cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>{uploadingId === pay.id ? 'Subiendo...' : 'Subir comprobante de transferencia'}</span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleUploadReceipt(pay.id, file);
                      }}
                    />
                  </label>
                )}

                {/* Acciones profesor/admin: aprobar o rechazar */}
                {isStaff && (pay.status === 'in_review' || pay.status === 'pending') && (
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E9E0D5]">
                    <button
                      type="button"
                      onClick={() => handleReview(pay.id, false)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Rechazar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReview(pay.id, true)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#650D1B] text-white text-xs font-bold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Aprobar Pago
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {showNewPayment && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateCharge}
            className="bg-white rounded-3xl p-5 w-full max-w-md space-y-3.5 border border-[#E9E0D5]"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#252020]">Registrar Cobro / Mensualidad</h3>
              <button type="button" onClick={() => setShowNewPayment(false)}>
                <X className="w-5 h-5 text-[#7a5c43]" />
              </button>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-bold">Alumno</span>
              <select
                required
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E9E0D5] text-sm"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>{s.full_name}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-bold">Concepto</span>
              <input
                type="text"
                required
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold">Monto (CLP)</span>
                <input
                  type="number"
                  required
                  value={amountCLP}
                  onChange={(e) => setAmountCLP(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold">Vencimiento</span>
                <input
                  type="date"
                  required
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D5] text-sm"
                />
              </label>
            </div>
            <button type="submit" className="w-full py-3 rounded-2xl bg-[#650D1B] text-white font-bold text-sm">
              Crear cobro
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
