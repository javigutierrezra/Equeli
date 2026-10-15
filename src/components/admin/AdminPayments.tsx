import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { CreditCard, Plus, Download, MessageSquare, ArrowRight } from 'lucide-react';

interface AdminPaymentsProps {
  onOpenNewPayment: () => void;
}

export const AdminPayments: React.FC<AdminPaymentsProps> = ({ onOpenNewPayment }) => {
  const { invoices, payInvoice, setActiveAdminTab, sessionPackages, clubSettings } = useEqueli();

  const [statusFilter, setStatusFilter] = useState<'all' | 'Pagado' | 'Pendiente'>('all');
  const [payingInvoiceId, setPayingInvoiceId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('Transferencia Bancaria');

  const symbol = clubSettings.rules?.currencySymbol || '€';

  const filteredInvoices = invoices.filter(inv => {
    if (statusFilter !== 'all' && inv.status !== statusFilter) return false;
    return true;
  });

  const totalBilled = invoices.reduce((sum, i) => sum + i.amount, 0);
  const totalPaid = invoices.filter(i => i.status === 'Pagado').reduce((sum, i) => sum + i.amount, 0);
  const totalPendingInvoices = invoices.filter(i => i.status === 'Pendiente').reduce((sum, i) => sum + i.amount, 0);
  const totalPendingPackages = sessionPackages.reduce((sum, p) => sum + p.balanceDue, 0);
  const globalPending = Math.max(totalPendingInvoices, totalPendingPackages);

  const handleConfirmPayment = (id: string) => {
    payInvoice(id, paymentMethod);
    setPayingInvoiceId(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]">
              Fase 3 & 4 SaaS
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Facturación & Control de Cobranzas</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] mt-1 flex items-center space-x-2">
            <span>💳 Facturación, Recibos & Cobros Recurrentes</span>
          </h2>
          <p className="text-xs text-[#7a5c43] mt-0.5">
            Liquidaciones de pensiones de boxes, bonos de clases ecuestres y emisión de recibos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveAdminTab('whatsapp')}
            className="px-4 py-2.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs transition shadow-md shadow-[#25D366]/20 flex items-center space-x-1.5"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Cobranza por WhatsApp</span>
          </button>

          <button
            onClick={onOpenNewPayment}
            className="px-5 py-2.5 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-1.5 self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Generar Factura</span>
          </button>
        </div>
      </div>

      {/* WhatsApp Banner Callout */}
      <div className="bg-[#fcfaf7] border border-[#ebdccb] rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-2xl shrink-0">
            💬
          </div>
          <div>
            <h3 className="text-sm font-black text-[#2c1a0e]">¿Cierre de mes y cobro de cuotas?</h3>
            <p className="text-xs text-[#7a5c43] mt-0.5">
              Utiliza el módulo de recordatorios para identificar alumnos con saldo pendiente y generar mensajes personalizados con los datos bancarios del centro.
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveAdminTab('whatsapp')}
          className="px-4 py-2 rounded-xl bg-white border border-[#e8ded3] hover:border-[#1e5631] text-[#1e5631] font-black text-xs transition flex items-center space-x-1 shrink-0 self-start sm:self-auto"
        >
          <span>Ir a Recordatorios WhatsApp</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-[#e8ded3] space-y-1 shadow-xs">
          <span className="text-[#8a6e57] font-bold uppercase text-[10px]">Total Facturado Este Mes</span>
          <div className="text-2xl sm:text-3xl font-black text-[#2c1a0e]">{symbol}{totalBilled.toLocaleString()}</div>
          <p className="text-[11px] text-[#7a5c43]">{invoices.length} recibos generados</p>
        </div>

        <div className="bg-[#e8f5e9] p-5 rounded-3xl border border-[#c8e6c9] space-y-1 shadow-xs">
          <span className="text-[#1e5631] font-black uppercase text-[10px]">Cobrado / Conciliado</span>
          <div className="text-2xl sm:text-3xl font-black text-[#1e5631]">{symbol}{totalPaid.toLocaleString()}</div>
          <p className="text-[11px] text-[#1e5631]">{invoices.filter(i => i.status === 'Pagado').length} pagos confirmados</p>
        </div>

        <div className="bg-[#fdf0d5] p-5 rounded-3xl border border-[#fae2b1] space-y-1 shadow-xs">
          <span className="text-[#8a5300] font-black uppercase text-[10px]">Pendiente de Cobro</span>
          <div className="text-2xl sm:text-3xl font-black text-[#8a5300]">{symbol}{globalPending.toLocaleString()}</div>
          <p className="text-[11px] text-[#8a5300]">Incluye pensiones y bonos pendientes</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-2 text-xs">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3 py-1.5 rounded-xl font-black transition ${
            statusFilter === 'all'
              ? 'bg-[#1e5631] text-white shadow-xs'
              : 'bg-white text-[#5a3e2b] border border-[#e8ded3] hover:bg-[#ede5d8]'
          }`}
        >
          Todas las Facturas ({invoices.length})
        </button>
        <button
          onClick={() => setStatusFilter('Pendiente')}
          className={`px-3 py-1.5 rounded-xl font-black transition ${
            statusFilter === 'Pendiente'
              ? 'bg-[#8a5300] text-white shadow-xs'
              : 'bg-white text-[#5a3e2b] border border-[#e8ded3] hover:bg-[#ede5d8]'
          }`}
        >
          Pendientes ({invoices.filter(i => i.status === 'Pendiente').length})
        </button>
        <button
          onClick={() => setStatusFilter('Pagado')}
          className={`px-3 py-1.5 rounded-xl font-black transition ${
            statusFilter === 'Pagado'
              ? 'bg-[#1e5631] text-white shadow-xs'
              : 'bg-white text-[#5a3e2b] border border-[#e8ded3] hover:bg-[#ede5d8]'
          }`}
        >
          Pagadas ({invoices.filter(i => i.status === 'Pagado').length})
        </button>
      </div>

      {/* Invoices List */}
      <div className="space-y-3">
        {filteredInvoices.map(inv => (
          <div
            key={inv.id}
            className="p-5 rounded-3xl border border-[#e8ded3] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition shadow-xs hover:border-[#1e5631]/40"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] flex items-center justify-center text-xl flex-shrink-0">
                📄
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-black text-[#2c1a0e] text-base">{inv.recipientName}</h3>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                    inv.status === 'Pagado'
                      ? 'bg-[#e8f5e9] text-[#1e5631] border border-[#c8e6c9]'
                      : 'bg-[#fdf0d5] text-[#8a5300] border border-[#fae2b1]'
                  }`}>
                    {inv.status}
                  </span>
                </div>
                <p className="text-xs text-[#5a3e2b] mt-0.5 font-medium">{inv.concept}</p>
                <div className="flex items-center space-x-2 text-[11px] text-[#7a5c43] mt-1">
                  <span>Rubro: {inv.category}</span>
                  <span>·</span>
                  <span>Vencimiento: {inv.dueDate}</span>
                  {inv.paymentMethod && <span>· Método: {inv.paymentMethod}</span>}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 self-end sm:self-center">
              <div className="text-right">
                <span className="text-[11px] text-[#7a5c43] block font-medium">Monto Total</span>
                <strong className="text-xl font-black text-[#1e5631]">{symbol}{inv.amount}</strong>
              </div>

              {inv.status === 'Pendiente' ? (
                <button
                  onClick={() => setPayingInvoiceId(inv.id)}
                  className="px-4 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-xs flex items-center space-x-1"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Cobrar</span>
                </button>
              ) : (
                <button
                  onClick={() => window.print()}
                  className="p-2.5 rounded-xl bg-[#faf7f2] hover:bg-[#ede5d8] text-[#5a3e2b] border border-[#e8ded3] transition"
                  title="Descargar Recibo"
                >
                  <Download className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Payment Confirmation Modal */}
      {payingInvoiceId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm">
          <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-base font-black text-[#2c1a0e] flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-[#1e5631]" />
              <span>Confirmar Cobro de Liquidación</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[#2c1a0e] block mb-1 font-bold">Método de Pago</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl p-3 text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                >
                  <option value="Transferencia Bancaria">Transferencia Bancaria Directa</option>
                  <option value="Tarjeta de Crédito (Stripe)">Tarjeta de Crédito en Línea (Stripe)</option>
                  <option value="Efectivo en Administración">Efectivo en Administración</option>
                  <option value="Bizum / Débito">Bizum / Débito Inmediato</option>
                </select>
              </div>

              <div className="p-3 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-semibold">
                ✓ Se registrará en el libro mayor contable y actualizará el saldo deudor del alumno.
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-[#f0e8dc]">
                <button
                  onClick={() => setPayingInvoiceId(null)}
                  className="px-4 py-2 text-[#7a5c43] hover:text-[#2c1a0e] font-bold"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleConfirmPayment(payingInvoiceId)}
                  className="px-5 py-2.5 bg-[#1e5631] hover:bg-[#164324] text-white font-black rounded-xl transition shadow-sm"
                >
                  Confirmar Cobro
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
