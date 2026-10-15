import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import {
  User,
  Heart,
  Hammer,
  Utensils,
  CreditCard,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  Download,
  PhoneCall,
  MessageCircle,
  Eye
} from 'lucide-react';

export const OwnerPortalView: React.FC = () => {
  const {
    horses,
    stalls,
    invoices,
    payInvoice,
    groomTasks
  } = useEquestrian();

  // Owners list to select from
  const owners = [
    { name: 'Victoria Larraín', horseName: 'Don Corleone Z' },
    { name: 'Gonzalo Echeverría', horseName: 'Kallisto Royal' },
    { name: 'Camila Rossi', horseName: 'Zeus del Olimpo' },
    { name: 'Elena De La Mata', horseName: 'Princesa Gitana' },
  ];

  const [selectedOwnerName, setSelectedOwnerName] = useState<string>('Victoria Larraín');
  const [paymentSuccess, setPaymentSuccess] = useState<string>('');

  const currentOwner = owners.find(o => o.name === selectedOwnerName) || owners[0];
  const horse = horses.find(h => h.name === currentOwner.horseName);
  const stall = horse ? stalls.find(s => s.id === horse.stallId) : null;
  const invoice = invoices.find(inv => inv.ownerName === selectedOwnerName);

  const horseTasks = horse ? groomTasks.filter(t => t.horseName === horse.name) : [];

  const handlePay = () => {
    if (!invoice) return;
    payInvoice(invoice.id, 'Tarjeta VIP Propietario (Stripe)');
    setPaymentSuccess('¡Pago procesado con éxito! Recibo digital enviado a tu correo.');
    setTimeout(() => setPaymentSuccess(''), 6000);
  };

  if (!horse) return null;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Simulation Banner */}
      <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-900 p-4 rounded-2xl border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
          <span className="font-bold text-white">Modo Vista Propietario VIP:</span>
          <span className="text-slate-300">Así es como tu cliente visualiza el cuidado de su caballo y paga su cuota.</span>
        </div>

        {/* Owner Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-slate-400">Ver como:</span>
          <select
            value={selectedOwnerName}
            onChange={(e) => setSelectedOwnerName(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-white font-medium focus:outline-none focus:border-amber-500"
          >
            {owners.map(o => (
              <option key={o.name} value={o.name}>{o.name} ({o.horseName})</option>
            ))}
          </select>
        </div>
      </div>

      {paymentSuccess && (
        <div className="p-4 rounded-xl bg-emerald-950/70 border border-emerald-500 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-fade-in shadow-xl">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
          <span>{paymentSuccess}</span>
        </div>
      )}

      {/* Horse Hero Card */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
        <div className="relative h-64 sm:h-72 bg-slate-950">
          <img
            src={horse.photoUrl}
            alt={horse.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

          <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
            <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-300 font-bold text-xs border border-slate-700">
              Pensionado VIP · {stall ? stall.code : 'Sin Box'}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md text-emerald-300 font-bold text-xs border border-emerald-500/30">
              ● Estado Salud Óptimo
            </span>
          </div>

          <div className="absolute bottom-4 left-6 right-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-md">
              {horse.name}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-0.5">
              {horse.breed} · {horse.color} · Disciplina: <strong>{horse.discipline}</strong> · Nacido en {horse.birthYear}
            </p>
          </div>
        </div>

        {/* Live Care Summary Grid */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-800 bg-slate-900/90 text-xs">
          
          {/* Farrier Card */}
          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between text-amber-400 font-bold">
              <span className="flex items-center space-x-1.5">
                <Hammer className="w-4 h-4" />
                <span>Ciclo de Herrador</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">{horse.farrier.status}</span>
            </div>
            <p className="text-slate-200">
              {horse.farrier.daysRemaining > 0 
                ? `Próximo herrado en ${horse.farrier.daysRemaining} días`
                : `Herrado vencido hace ${Math.abs(horse.farrier.daysRemaining)} días`}
            </p>
            <p className="text-[11px] text-slate-400">
              {horse.farrier.shoeingType} · Herrador: {horse.farrier.farrierName}
            </p>
          </div>

          {/* Diet Card */}
          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between text-amber-400 font-bold">
              <span className="flex items-center space-x-1.5">
                <Utensils className="w-4 h-4" />
                <span>Dieta de Hoy</span>
              </span>
              <span className="text-[10px] text-emerald-400">✓ Servida</span>
            </div>
            <p className="text-slate-200 line-clamp-1">{horse.diet.morning}</p>
            <p className="text-[11px] text-slate-400">
              Noche: {horse.diet.night.split('+')[0]}
            </p>
          </div>

          {/* Veterinarian Card */}
          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between text-amber-400 font-bold">
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Sanidad & Vacunas</span>
              </span>
              <span className="text-[10px] text-emerald-400">SENASA OK</span>
            </div>
            <p className="text-slate-200">
              {horse.healthRecords[0] ? horse.healthRecords[0].type : 'Libreta Sanitaria al día'}
            </p>
            <p className="text-[11px] text-slate-400">
              {horse.healthRecords[0] ? horse.healthRecords[0].description : 'Sin novedades médicas'}
            </p>
          </div>

        </div>
      </div>

      {/* Monthly Statement & Direct Payment */}
      {invoice && (
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 space-y-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Estado de Cuenta del Mes</span>
              <h3 className="text-lg font-bold text-white mt-0.5">Liquidación de Cuadra: {invoice.month}</h3>
              <p className="text-xs text-slate-400">Vencimiento: {invoice.dueDate}</p>
            </div>

            <div className="flex items-center space-x-3">
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Total Liquidación</span>
                <span className="text-2xl font-extrabold text-emerald-400">${invoice.totalAmount} USD</span>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                invoice.status === 'Pagado'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}>
                {invoice.status}
              </span>
            </div>
          </div>

          {/* Breakdown items */}
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-800/40 flex justify-between items-center text-slate-300">
              <span>Cuota Base de Box ({stall ? stall.type : 'Box'})</span>
              <strong className="text-white">${invoice.baseBoardingFee} USD</strong>
            </div>

            {invoice.extraCharges.map(charge => (
              <div key={charge.id} className="p-3 rounded-xl bg-slate-800/40 flex justify-between items-center text-slate-300">
                <div className="flex items-center space-x-2">
                  <span>{charge.concept}</span>
                  <span className="text-[10px] text-slate-500">({charge.date})</span>
                </div>
                <strong className="text-amber-400">+${charge.amount} USD</strong>
              </div>
            ))}
          </div>

          {/* Payment CTA */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-400 flex items-center space-x-2">
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>¿Tienes dudas sobre algún gasto extra? Escríbenos a Administración.</span>
            </div>

            <div className="flex items-center space-x-3">
              {invoice.status === 'Pendiente' ? (
                <button
                  onClick={handlePay}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center space-x-2 shadow-lg shadow-emerald-900/30"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Pagar Ahora (${invoice.totalAmount} USD)</span>
                </button>
              ) : (
                <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Pagado el {invoice.paidAt}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Groom Log Today */}
      {horseTasks.length > 0 && (
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 space-y-3">
          <h3 className="text-sm font-bold text-white">Actividades Registradas de Hoy por los Mozos</h3>
          <div className="space-y-2 text-xs">
            {horseTasks.map(task => (
              <div key={task.id} className="p-3 rounded-xl bg-slate-800/40 flex items-center justify-between text-slate-300">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-amber-400 font-semibold">{task.time}</span>
                  <span>{task.description}</span>
                </div>
                <span className={`text-[10px] font-bold ${task.completed ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {task.completed ? '✓ Realizado' : 'Programado'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
