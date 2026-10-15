import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import { ExtraCharge, OwnerInvoice } from '../types/equestrian';
import {
  DollarSign,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Plus,
  Receipt,
  Download,
  Calendar,
  FileText,
  User,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const BillingCenter: React.FC = () => {
  const {
    invoices,
    horses,
    addExtraCharge,
    payInvoice
  } = useEquestrian();

  const [expandedInvoiceId, setExpandedInvoiceId] = useState<string | null>('inv-101');
  const [showAddChargeModal, setShowAddChargeModal] = useState<string | null>(null);

  // New charge form
  const [chargeConcept, setChargeConcept] = useState<string>('');
  const [chargeCategory, setChargeCategory] = useState<ExtraCharge['category']>('Servicios');
  const [chargeAmount, setChargeAmount] = useState<number>(50);

  // Payment simulator modal
  const [payingInvoiceId, setPayingInvoiceId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>('Tarjeta de Crédito (Stripe)');

  const totalBilled = invoices.reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalPaid = invoices.filter(inv => inv.status === 'Pagado').reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalPending = invoices.filter(inv => inv.status === 'Pendiente').reduce((acc, inv) => acc + inv.totalAmount, 0);
  
  const totalExtrasCaptured = invoices.reduce((acc, inv) => {
    return acc + inv.extraCharges.reduce((sum, c) => sum + c.amount, 0);
  }, 0);

  const handleAddChargeSubmit = (e: React.FormEvent, invoiceId: string) => {
    e.preventDefault();
    if (!chargeConcept || chargeAmount <= 0) return;

    const inv = invoices.find(i => i.id === invoiceId);
    if (!inv) return;

    const today = new Date().toISOString().split('T')[0];
    addExtraCharge(invoiceId, {
      horseId: inv.horseName,
      date: today,
      concept: chargeConcept,
      category: chargeCategory,
      amount: Number(chargeAmount)
    });

    setShowAddChargeModal(null);
    setChargeConcept('');
    setChargeAmount(50);
  };

  const handleConfirmPayment = (invoiceId: string) => {
    payInvoice(invoiceId, paymentMethod);
    setPayingInvoiceId(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <DollarSign className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Centro de Facturación & Cobranza Recurrente</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Liquidaciones automáticas de boxes con captura de consumos extras en tiempo real: herrajes, visitas veterinarias, suplementos y clases.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-slate-800 border border-slate-700 px-3.5 py-2 rounded-xl text-center">
            <span className="text-slate-400 text-[10px] block uppercase font-bold">Total Facturado</span>
            <span className="text-lg font-extrabold text-white">${totalBilled.toLocaleString()} <span className="text-xs font-normal text-slate-400">USD</span></span>
          </div>
          <div className="bg-amber-950/40 border border-amber-800/40 px-3.5 py-2 rounded-xl text-center">
            <span className="text-amber-400 text-[10px] block uppercase font-bold">Pendiente de Cobro</span>
            <span className="text-lg font-extrabold text-amber-300">${totalPending.toLocaleString()} <span className="text-xs font-normal text-slate-400">USD</span></span>
          </div>
          <div className="bg-emerald-950/40 border border-emerald-800/40 px-3.5 py-2 rounded-xl text-center">
            <span className="text-emerald-400 text-[10px] block uppercase font-bold">Extras Recuperados</span>
            <span className="text-lg font-extrabold text-emerald-300">+${totalExtrasCaptured.toLocaleString()} <span className="text-xs font-normal text-slate-400">USD</span></span>
          </div>
        </div>
      </div>

      {/* Invoices List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2">
          <Receipt className="w-4 h-4 text-emerald-400" />
          <span>Liquidaciones Mensuales a Propietarios ({invoices.length})</span>
        </h3>

        <div className="space-y-3">
          {invoices.map(invoice => {
            const isExpanded = expandedInvoiceId === invoice.id;

            return (
              <div
                key={invoice.id}
                className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-lg transition"
              >
                {/* Invoice Bar */}
                <div 
                  onClick={() => setExpandedInvoiceId(isExpanded ? null : invoice.id)}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 font-bold text-sm border border-slate-700">
                      📄
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-white text-base">{invoice.ownerName}</h4>
                        <span className="text-xs font-medium text-slate-400">({invoice.horseName})</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                          invoice.status === 'Pagado'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}>
                          {invoice.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Periodo: <strong>{invoice.month}</strong> · Vence: {invoice.dueDate} · {invoice.ownerEmail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className="text-[11px] text-slate-400 block">Total a Pagar</span>
                      <span className="text-lg font-extrabold text-emerald-400">${invoice.totalAmount} USD</span>
                    </div>

                    <div className="text-slate-400">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Details Breakdown */}
                {isExpanded && (
                  <div className="p-5 border-t border-slate-800 bg-slate-950/40 space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-300 uppercase tracking-wider">Desglose Detallado de Rubros</span>
                      <button
                        onClick={() => setShowAddChargeModal(invoice.id)}
                        className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 font-semibold flex items-center space-x-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Añadir Cargo Extra</span>
                      </button>
                    </div>

                    {/* Table Breakdown */}
                    <div className="bg-slate-900 rounded-xl border border-slate-800 divide-y divide-slate-800 text-xs">
                      {/* Base Fee */}
                      <div className="p-3 flex justify-between items-center">
                        <div>
                          <strong className="text-white">Pensión Base del Box</strong>
                          <p className="text-[11px] text-slate-400">Alojamiento mensual, cama de viruta limpia y alimentación básica</p>
                        </div>
                        <span className="font-bold text-white">${invoice.baseBoardingFee} USD</span>
                      </div>

                      {/* Extra Charges */}
                      {invoice.extraCharges.map(charge => (
                        <div key={charge.id} className="p-3 flex justify-between items-center">
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-slate-200">{charge.concept}</span>
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">{charge.category}</span>
                            </div>
                            <span className="text-[10px] text-slate-500">{charge.date}</span>
                          </div>
                          <span className="font-bold text-amber-400">+${charge.amount} USD</span>
                        </div>
                      ))}

                      {/* Total Bar */}
                      <div className="p-3.5 bg-slate-850 flex justify-between items-center text-sm font-bold">
                        <span className="text-white">Total Liquidación del Mes:</span>
                        <span className="text-emerald-400 text-base">${invoice.totalAmount} USD</span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="text-xs text-slate-400">
                        {invoice.status === 'Pagado' ? (
                          <span className="text-emerald-400 font-semibold flex items-center space-x-1">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Cobro confirmado ({invoice.paymentMethod}) el {invoice.paidAt}</span>
                          </span>
                        ) : (
                          <span>Estado: Pendiente de cobro al propietario</span>
                        )}
                      </div>

                      <div className="flex items-center space-x-2">
                        {invoice.status === 'Pendiente' && (
                          <button
                            onClick={() => setPayingInvoiceId(invoice.id)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center space-x-1.5 shadow-md"
                          >
                            <CreditCard className="w-4 h-4" />
                            <span>Registrar Pago / Cobrar</span>
                          </button>
                        )}
                        <button
                          onClick={() => window.print()}
                          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center space-x-1.5 transition"
                        >
                          <Download className="w-3.5 h-3.5 text-slate-400" />
                          <span>Descargar Estado de Cuenta</span>
                        </button>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: Add Extra Charge */}
      {showAddChargeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Plus className="w-5 h-5 text-amber-400" />
              <span>Añadir Cargo Extra a Factura</span>
            </h3>

            <form onSubmit={(e) => handleAddChargeSubmit(e, showAddChargeModal)} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1 font-medium">Concepto del Servicio / Gasto</label>
                <input
                  type="text"
                  placeholder="ej. Sesión de Cuerda y Monta, Suplemento Vitamínico..."
                  value={chargeConcept}
                  onChange={(e) => setChargeConcept(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Categoría</label>
                  <select
                    value={chargeCategory}
                    onChange={(e) => setChargeCategory(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                  >
                    <option value="Herraje">Herraje</option>
                    <option value="Veterinario">Veterinario</option>
                    <option value="Entrenamiento">Entrenamiento / Cuerda</option>
                    <option value="Nutrición">Nutrición / Suplementos</option>
                    <option value="Servicios">Servicios de Cuadra</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-300 block mb-1 font-medium">Monto ($ USD)</label>
                  <input
                    type="number"
                    value={chargeAmount}
                    onChange={(e) => setChargeAmount(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddChargeModal(null)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition"
                >
                  Añadir a la Cuenta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Payment Simulator */}
      {payingInvoiceId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-emerald-400" />
              <span>Simulador de Pasarela de Pago</span>
            </h3>
            <p className="text-xs text-slate-300">
              Registrar el cobro para la factura seleccionada y emitir comprobante fiscal.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1 font-medium">Método de Cobro</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                >
                  <option value="Tarjeta de Crédito (Stripe)">Tarjeta de Crédito / Débito (Stripe)</option>
                  <option value="Transferencia Bancaria">Transferencia Bancaria Comprobada</option>
                  <option value="Efectivo en Administración">Efectivo en Administración</option>
                </select>
              </div>

              <div className="p-3 bg-emerald-950/20 border border-emerald-800/40 rounded-xl text-emerald-300 text-xs">
                ✓ Se enviará automáticamente el recibo en PDF al correo del cliente.
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPayingInvoiceId(null)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmPayment(payingInvoiceId)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition"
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
