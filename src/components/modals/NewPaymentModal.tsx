import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { X, CreditCard, CheckCircle2 } from 'lucide-react';

interface NewPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewPaymentModal: React.FC<NewPaymentModalProps> = ({ isOpen, onClose }) => {
  const { addInvoice, students, horses, clubSettings } = useEqueli();

  const [concept, setConcept] = useState('Cuota Mensual Equitación');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [category, setCategory] = useState<'Clases Equitación' | 'Pensión de Box' | 'Herrador / Veterinario' | 'Servicios Extra'>('Clases Equitación');
  const [amount, setAmount] = useState(25000);
  const [status, setStatus] = useState<'Pagado' | 'Pendiente'>('Pendiente');
  const [paymentMethod, setPaymentMethod] = useState('Transferencia Bancaria');

  if (!isOpen) return null;

  const today = new Date().toISOString().split('T')[0];

  const handleQuickSelectStudent = (studentName: string) => {
    const student = students.find(s => s.name === studentName);
    if (student) {
      setRecipientName(student.guardianName || student.name);
      setRecipientEmail(student.email);
      setAmount(student.monthlyFee);
      setCategory('Clases Equitación');
      setConcept(`Cuota Mensual - ${student.activePlan}`);
    }
  };

  const handleQuickSelectOwner = (horseName: string) => {
    const horse = horses.find(h => h.name === horseName);
    if (horse && horse.ownerName) {
      setRecipientName(horse.ownerName);
      setRecipientEmail('propietario@email.com');
      setAmount(horse.monthlyBoardingFee);
      setCategory('Pensión de Box');
      setConcept(`Pensión Mensual Box (${horse.name})`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || amount <= 0) return;

    addInvoice({
      concept,
      recipientName,
      recipientEmail: recipientEmail || 'facturacion@cliente.com',
      category,
      amount: Number(amount),
      date: today,
      dueDate: today,
      status,
      paymentMethod: status === 'Pagado' ? paymentMethod : undefined,
      paidAt: status === 'Pagado' ? today : undefined
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-5 shadow-2xl my-8">
        
        <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
          <h3 className="text-lg font-black text-[#2c1a0e] flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-[#1e5631]" />
            <span>Emitir Nueva Factura / Recibo de Cobro</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#8a6e57] hover:text-[#2c1a0e] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick select shortcuts */}
        <div className="bg-[#faf7f2] p-3 rounded-2xl border border-[#e8ded3] space-y-2">
          <span className="text-[11px] font-black text-[#7a481f] uppercase tracking-wider block">Autocompletar destinatario:</span>
          <div className="flex flex-wrap gap-2 text-xs">
            {students.slice(0, 3).map(s => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleQuickSelectStudent(s.name)}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#ede5d8] text-[#54331c] border border-[#e8ded3] font-bold transition"
              >
                👤 {s.name}
              </button>
            ))}
            {horses.filter(h => h.ownerType === 'Pensionista Privado').slice(0, 2).map(h => (
              <button
                key={h.id}
                type="button"
                onClick={() => handleQuickSelectOwner(h.name)}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#ede5d8] text-[#8a5300] border border-[#e8ded3] font-bold transition"
              >
                🐎 Pensión {h.name}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Titular / Cliente *</label>
              <input
                type="text"
                required
                placeholder="Nombre del cliente o apoderado"
                value={recipientName}
                onChange={e => setRecipientName(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Email para Envío</label>
              <input
                type="email"
                placeholder="cliente@ejemplo.com"
                value={recipientEmail}
                onChange={e => setRecipientEmail(e.target.value)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Categoría</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                <option value="Clases Equitación">Clases Equitación</option>
                <option value="Pensión de Box">Pensión de Box</option>
                <option value="Herrador / Veterinario">Herrador / Veterinario</option>
                <option value="Servicios Extra">Servicios Extra (Guadarnés, Taquillas)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Importe Total ({clubSettings.rules?.currencySymbol || '$'})</label>
              <input
                type="number"
                min={100}
                value={amount}
                onChange={e => setAmount(Number(e.target.value))}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Concepto Detallado</label>
            <input
              type="text"
              required
              placeholder="Ej. Cuota Mensual Plan Intensivo Noviembre"
              value={concept}
              onChange={e => setConcept(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Estado de Cobro</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as any)}
                className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
              >
                <option value="Pendiente">Pendiente de Cobro</option>
                <option value="Pagado">Cobrado / Pagado Inmediato</option>
              </select>
            </div>

            {status === 'Pagado' && (
              <div>
                <label className="block text-xs font-bold text-[#2c1a0e] mb-1">Medio de Pago</label>
                <select
                  value={paymentMethod}
                  onChange={e => setPaymentMethod(e.target.value)}
                  className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-sm text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
                >
                  <option value="Transferencia Bancaria">Transferencia Bancaria</option>
                  <option value="Webpay / Débito / Tarjeta">Webpay / Débito / Tarjeta</option>
                  <option value="Efectivo">Efectivo en Recepción</option>
                  <option value="Cheque">Cheque</option>
                </select>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#f0e8dc]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] text-xs font-bold transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-md shadow-[#1e5631]/20 flex items-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Emitir Factura</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
