import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Shield,
  Clock,
  Sparkles,
  Phone,
  Code
} from 'lucide-react';

export const AdminWhatsAppReminders: React.FC = () => {
  const {
    students,
    invoices,
    sessionPackages,
    whatsappLogs,
    logWhatsAppReminder,
    clubSettings
  } = useEqueli();

  const [period, setPeriod] = useState('Octubre 2026');
  const [activeTab, setActiveTab] = useState<'reminders' | 'logs' | 'apiDocs'>('reminders');
  const [excludedStudentIds, setExcludedStudentIds] = useState<string[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [customizedMessages, setCustomizedMessages] = useState<Record<string, string>>({});
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  const symbol = clubSettings.rules?.currencySymbol || '€';
  const bankInstructions = clubSettings.rules?.bankPaymentInstructions || 'Transferencia a la cuenta del club';

  // Compute debtors for this period
  // A student has debt if:
  // 1. student.financialBalanceDue > 0
  // OR 2. has pending invoices
  // OR 3. has pending session packages with balanceDue > 0
  const debtors = students.map(student => {
    const pendingInvs = invoices.filter(
      i => (i.studentId === student.id || (Boolean(i.recipientName) && i.recipientName.includes(student.name))) && i.status === 'Pendiente'
    );
    const pendingPkgs = sessionPackages.filter(
      p => p.studentId === student.id && p.balanceDue > 0
    );

    const invDebt = pendingInvs.reduce((sum, i) => sum + i.amount, 0);
    const pkgDebt = pendingPkgs.reduce((sum, p) => sum + p.balanceDue, 0);

    const totalDebt = Math.max(student.financialBalanceDue || 0, invDebt, pkgDebt);

    const concepts: string[] = [];
    pendingPkgs.forEach(p => concepts.push(`${p.packageName} (${symbol}${p.balanceDue})`));
    pendingInvs.forEach(i => {
      if (!concepts.some(c => c.includes(i.concept))) {
        concepts.push(`${i.concept} (${symbol}${i.amount})`);
      }
    });

    if (concepts.length === 0 && totalDebt > 0) {
      concepts.push(`Cuota mensual / abono de clases (${symbol}${totalDebt})`);
    }

    // Default message template
    const defaultMsg = `Hola ${student.guardianName || student.name}. Te compartimos un recordatorio del saldo pendiente de tus clases de equitación en ${clubSettings.clubName} correspondientes a ${period}.

📌 Monto adeudado: ${symbol}${totalDebt}
📋 Concepto: ${concepts.join(', ')}

🏦 Datos bancarios para transferir:
${bankInstructions}

Si ya realizaste el pago, puedes enviarnos el comprobante por este medio para actualizar nuestros registros. ¡Muchas gracias y te esperamos en la pista!`;

    const reminderSent = whatsappLogs.find(
      l => l.studentId === student.id && l.period === period && l.status === 'EnviadoWhatsApp'
    );

    return {
      student,
      totalDebt,
      concepts,
      defaultMsg,
      reminderSent
    };
  }).filter(d => d.totalDebt > 0);

  const activeDebtors = debtors.filter(d => !excludedStudentIds.includes(d.student.id));

  const currentDebtor = debtors.find(d => d.student.id === selectedStudentId) || activeDebtors[0];

  const getMessageForStudent = (debtor: typeof debtors[0]) => {
    return customizedMessages[debtor.student.id] !== undefined
      ? customizedMessages[debtor.student.id]
      : debtor.defaultMsg;
  };

  const handleOpenWhatsApp = (debtor: typeof debtors[0]) => {
    const rawPhone = debtor.student.guardianPhone.replace(/[^0-9]/g, '');
    const msg = getMessageForStudent(debtor);
    const encoded = encodeURIComponent(msg);
    const url = `https://wa.me/${rawPhone}?text=${encoded}`;
    window.open(url, '_blank');

    setFeedbackMsg(`Se abrió WhatsApp Web para contactar a ${debtor.student.guardianName}. Revisa el chat y presiona "Marcar como Enviado" una vez entregado.`);
    setTimeout(() => setFeedbackMsg(''), 7000);
  };

  const handleMarkAsSent = (debtor: typeof debtors[0]) => {
    logWhatsAppReminder({
      studentId: debtor.student.id,
      studentName: debtor.student.name,
      phone: debtor.student.guardianPhone,
      period,
      amountDue: debtor.totalDebt,
      concepts: debtor.concepts,
      messageBody: getMessageForStudent(debtor),
      status: 'EnviadoWhatsApp',
      channel: 'ManualWhatsApp'
    });

    setFeedbackMsg(`Recordatorio de ${debtor.student.name} registrado en la bitácora mensual de envíos.`);
    setTimeout(() => setFeedbackMsg(''), 6000);
  };

  const toggleExcludeStudent = (studentId: string) => {
    if (excludedStudentIds.includes(studentId)) {
      setExcludedStudentIds(prev => prev.filter(id => id !== studentId));
    } else {
      setExcludedStudentIds(prev => [...prev, studentId]);
    }
  };

  const totalOutstanding = activeDebtors.reduce((sum, d) => sum + d.totalDebt, 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#e8ded3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#25D366]/15 text-[#1e5631] border border-[#25D366]/30 flex items-center space-x-1">
              <MessageSquare className="w-3 h-3 text-[#25D366]" />
              <span>Cierre de Mes & Cobranza</span>
            </span>
            <span className="text-xs text-[#7a5c43] font-medium">Fase 4 SaaS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2c1a0e] mt-1">
            Recordatorios de Pago por WhatsApp
          </h2>
          <p className="text-xs text-[#7a5c43] mt-0.5">
            Automatiza la detección de deudores, genera mensajes personalizados con instrucciones bancarias y previene envíos duplicados.
          </p>
        </div>

        {/* Period Picker */}
        <div className="flex items-center space-x-2 bg-[#faf7f2] border border-[#e8ded3] p-2 rounded-2xl">
          <span className="text-xs font-bold text-[#7a5c43] pl-2">Período de Corte:</span>
          <select
            value={period}
            onChange={e => setPeriod(e.target.value)}
            className="bg-white border border-[#e8ded3] rounded-xl px-3 py-1.5 text-xs font-black text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
          >
            <option value="Septiembre 2026">Septiembre 2026</option>
            <option value="Octubre 2026">Octubre 2026 (Actual)</option>
            <option value="Noviembre 2026">Noviembre 2026</option>
          </select>
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-4 rounded-2xl bg-[#e8f5e9] border border-[#c8e6c9] text-[#1e5631] text-xs font-bold flex items-center space-x-2 animate-fade-in shadow-xs">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-[#e8ded3] space-x-4 text-xs font-black">
        <button
          onClick={() => setActiveTab('reminders')}
          className={`pb-3 transition flex items-center space-x-1.5 border-b-2 ${
            activeTab === 'reminders'
              ? 'border-[#1e5631] text-[#1e5631]'
              : 'border-transparent text-[#7a5c43] hover:text-[#2c1a0e]'
          }`}
        >
          <Send className="w-4 h-4" />
          <span>Generador de Recordatorios ({activeDebtors.length} con deuda)</span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`pb-3 transition flex items-center space-x-1.5 border-b-2 ${
            activeTab === 'logs'
              ? 'border-[#1e5631] text-[#1e5631]'
              : 'border-transparent text-[#7a5c43] hover:text-[#2c1a0e]'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Bitácora de Envíos Realizados ({whatsappLogs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('apiDocs')}
          className={`pb-3 transition flex items-center space-x-1.5 border-b-2 ${
            activeTab === 'apiDocs'
              ? 'border-[#1e5631] text-[#1e5631]'
              : 'border-transparent text-[#7a5c43] hover:text-[#2c1a0e]'
          }`}
        >
          <Code className="w-4 h-4" />
          <span>Integración API WhatsApp Business (Avanzada)</span>
        </button>
      </div>

      {/* Tab 1: Reminders Workbench */}
      {activeTab === 'reminders' && (
        <div className="space-y-6">
          
          {/* Summary KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-5 rounded-3xl bg-white border border-[#e8ded3] shadow-xs space-y-1">
              <span className="text-[10px] font-bold text-[#8a6e57] uppercase">Total Deuda a Cobrar ({period})</span>
              <div className="text-2xl sm:text-3xl font-black text-red-700">{symbol}{totalOutstanding}</div>
              <span className="text-[11px] text-[#7a5c43]">{activeDebtors.length} alumnos pendientes</span>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-[#e8ded3] shadow-xs space-y-1">
              <span className="text-[10px] font-bold text-[#8a6e57] uppercase">Recordatorios Enviados</span>
              <div className="text-2xl sm:text-3xl font-black text-[#1e5631]">
                {debtors.filter(d => d.reminderSent).length} de {debtors.length}
              </div>
              <span className="text-[11px] text-[#7a5c43]">contactados este mes</span>
            </div>

            <div className="p-5 rounded-3xl bg-[#faf7f2] border border-[#ebdccb] shadow-xs space-y-1">
              <span className="text-[10px] font-bold text-[#8a6e57] uppercase">Política de Privacidad</span>
              <div className="text-xs text-[#5a3e2b] font-medium leading-relaxed mt-1">
                <Shield className="w-3.5 h-3.5 text-[#1e5631] inline mr-1" />
                Los mensajes no divulgan información sensible ni números de tarjeta. Exclusivamente canal formal tutor-club.
              </div>
            </div>
          </div>

          {activeDebtors.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white border border-[#e8ded3] text-center space-y-2">
              <span className="text-3xl">🎉</span>
              <h3 className="text-base font-black text-[#2c1a0e]">¡Sin deudas pendientes en {period}!</h3>
              <p className="text-xs text-[#7a5c43]">Todos los alumnos están al día con sus cuotas y paquetes de sesiones.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column (5 cols): Debtors List */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-[#e8ded3] p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#f0e8dc] pb-3">
                  <span className="text-xs font-black text-[#2c1a0e] uppercase">Alumnos con Saldo ({activeDebtors.length})</span>
                  <span className="text-[11px] text-[#7a5c43]">Selecciona para editar</span>
                </div>

                <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
                  {debtors.map(debtor => {
                    const isSelected = currentDebtor?.student.id === debtor.student.id;
                    const isExcluded = excludedStudentIds.includes(debtor.student.id);

                    return (
                      <div
                        key={debtor.student.id}
                        className={`p-3.5 rounded-2xl border transition flex items-center justify-between ${
                          isExcluded
                            ? 'opacity-40 bg-gray-50 border-gray-200'
                            : isSelected
                            ? 'bg-[#e8f5e9]/70 border-[#1e5631] shadow-xs'
                            : 'bg-[#faf7f2] border-[#e8ded3] hover:border-[#1e5631]/40'
                        }`}
                      >
                        <div
                          onClick={() => setSelectedStudentId(debtor.student.id)}
                          className="cursor-pointer min-w-0 pr-2 flex-1"
                        >
                          <div className="flex items-center space-x-1.5">
                            <strong className="text-xs font-black text-[#2c1a0e] truncate block">
                              {debtor.student.name}
                            </strong>
                            {debtor.reminderSent && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#1e5631] text-white font-bold shrink-0">
                                Enviado
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-[#7a5c43] block truncate">
                            Tutor: {debtor.student.guardianName} ({debtor.student.guardianPhone})
                          </span>
                          <span className="text-[10px] text-red-700 font-bold block mt-0.5">
                            Deuda: {symbol}{debtor.totalDebt}
                          </span>
                        </div>

                        <div className="flex items-center space-x-1.5">
                          <button
                            type="button"
                            onClick={() => toggleExcludeStudent(debtor.student.id)}
                            className="text-[10px] font-bold text-[#8a6e57] hover:text-[#2c1a0e] p-1"
                            title={isExcluded ? 'Reincorporar a campaña' : 'Omitir de este período'}
                          >
                            {isExcluded ? 'Restaurar' : 'Omitir'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column (7 cols): Message Editor & WhatsApp Dispatcher */}
              {currentDebtor && (
                <div className="lg:col-span-7 bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-4 shadow-sm">
                  <div className="flex items-start justify-between border-b border-[#f0e8dc] pb-3">
                    <div>
                      <span className="text-[10px] font-black uppercase text-[#1e5631]">
                        Borrador de Notificación Personalizada
                      </span>
                      <h3 className="text-base font-black text-[#2c1a0e] mt-0.5">
                        {currentDebtor.student.name} · Tutor: {currentDebtor.student.guardianName}
                      </h3>
                      <p className="text-xs text-[#7a5c43] flex items-center space-x-1 mt-0.5">
                        <Phone className="w-3 h-3 text-[#1e5631]" />
                        <span>{currentDebtor.student.guardianPhone}</span>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-[#7a5c43] block">Monto a Reclamar:</span>
                      <strong className="text-lg font-black text-red-700">
                        {symbol}{currentDebtor.totalDebt}
                      </strong>
                    </div>
                  </div>

                  {/* Concepts Breakdown */}
                  <div className="p-3 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] text-xs space-y-1">
                    <span className="text-[10px] font-bold text-[#8a6e57] uppercase block">Desglose de Conceptos:</span>
                    <ul className="list-disc list-inside text-[#5a3e2b] text-[11px] space-y-0.5">
                      {currentDebtor.concepts.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Message Body Editor */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-bold text-[#2c1a0e] flex items-center space-x-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#1e5631]" />
                        <span>Texto del Mensaje (Editable antes de enviar):</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setCustomizedMessages(prev => {
                            const copy = { ...prev };
                            delete copy[currentDebtor.student.id];
                            return copy;
                          });
                        }}
                        className="text-[10px] text-[#1e5631] font-bold hover:underline"
                      >
                        Restaurar plantilla
                      </button>
                    </div>

                    <textarea
                      rows={9}
                      value={getMessageForStudent(currentDebtor)}
                      onChange={e => {
                        const val = e.target.value;
                        setCustomizedMessages(prev => ({ ...prev, [currentDebtor.student.id]: val }));
                      }}
                      className="w-full bg-[#fcfaf7] border border-[#e6ddd2] rounded-2xl p-3.5 text-xs text-[#2c1a0e] leading-relaxed font-mono focus:outline-none focus:border-[#1e5631]"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#f0e8dc]">
                    <div className="text-[11px] text-[#7a5c43]">
                      {currentDebtor.reminderSent ? (
                        <span className="text-[#1e5631] font-bold">
                          ✓ Enviado el {currentDebtor.reminderSent.sentAt}
                        </span>
                      ) : (
                        <span>Pendiente de envío</span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => handleOpenWhatsApp(currentDebtor)}
                        className="px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs transition shadow-md shadow-[#25D366]/20 flex items-center space-x-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Abrir WhatsApp con Mensaje</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleMarkAsSent(currentDebtor)}
                        className="px-4 py-2.5 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition shadow-xs flex items-center space-x-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Marcar como Enviado</span>
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

        </div>
      )}

      {/* Tab 2: Logs */}
      {activeTab === 'logs' && (
        <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-black text-[#2c1a0e]">Bitácora de Recordatorios WhatsApp</h3>
              <p className="text-xs text-[#7a5c43]">Historial auditable para evitar recordatorios repetitivos o fuera de fecha.</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-xl bg-[#ede3d5] text-[#54331c]">
              {whatsappLogs.length} registros
            </span>
          </div>

          <div className="overflow-x-auto border border-[#e8ded3] rounded-2xl">
            <table className="w-full text-left text-xs divide-y divide-[#f0e8dc]">
              <thead className="bg-[#fbf9f4] text-[#7a5c43] font-bold text-[10px] uppercase">
                <tr>
                  <th className="p-3">Fecha & Hora</th>
                  <th className="p-3">Destinatario</th>
                  <th className="p-3">Teléfono</th>
                  <th className="p-3">Período</th>
                  <th className="p-3 text-right">Monto Informado</th>
                  <th className="p-3 text-center">Canal</th>
                  <th className="p-3 text-center">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0e8dc]">
                {whatsappLogs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-4 text-center text-xs text-[#7a5c43]">
                      No hay registros de recordatorios enviados aún.
                    </td>
                  </tr>
                ) : (
                  whatsappLogs.map(log => (
                    <tr key={log.id} className="hover:bg-[#faf7f2]/80 transition">
                      <td className="p-3 font-mono text-[11px] text-[#5a3e2b] whitespace-nowrap">
                        {log.sentAt}
                      </td>
                      <td className="p-3 font-bold text-[#2c1a0e]">
                        {log.studentName}
                      </td>
                      <td className="p-3 font-mono text-[11px] text-[#7a5c43]">
                        {log.phone}
                      </td>
                      <td className="p-3 text-[#5a3e2b]">
                        {log.period}
                      </td>
                      <td className="p-3 text-right font-black text-red-700">
                        {symbol}{log.amountDue}
                      </td>
                      <td className="p-3 text-center">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#fdf0d5] text-[#8a5300] font-bold">
                          {log.channel === 'ManualWhatsApp' ? 'WhatsApp Web' : 'API Oficial'}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#e8f5e9] text-[#1e5631] font-bold">
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: WhatsApp Business API Architectural Blueprint */}
      {activeTab === 'apiDocs' && (
        <div className="bg-white rounded-3xl border border-[#e8ded3] p-6 space-y-5 shadow-sm text-xs">
          <div>
            <h3 className="text-base font-black text-[#2c1a0e] flex items-center space-x-2">
              <Code className="w-5 h-5 text-[#1e5631]" />
              <span>Arquitectura de Integración: WhatsApp Business API (Meta Cloud API)</span>
            </h3>
            <p className="text-xs text-[#7a5c43] mt-0.5">
              Especificación técnica para evolucionar desde el enlace manual wa.me hacia el envío programático masivo con verificación de entrega y lectura.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-2">
              <span className="font-bold text-[#2c1a0e] block">1. Plantillas Aprobadas (HSM)</span>
              <p className="text-[#5a3e2b] text-[11px] leading-relaxed">
                Meta exige que los mensajes iniciados por la empresa utilicen plantillas de categoría <em>UTILITY</em> (utilidad). Esto garantiza tasas de apertura de más del 90% y previene bloqueos por spam.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-2">
              <span className="font-bold text-[#2c1a0e] block">2. Webhooks de Trazabilidad</span>
              <p className="text-[#5a3e2b] text-[11px] leading-relaxed">
                Endpoints seguros (HTTPS POST) para recibir eventos en tiempo real: <code>sent</code> (enviado), <code>delivered</code> (recibido por el teléfono) y <code>read</code> (leído con doble tilde azul).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#faf7f2] border border-[#e8ded3] space-y-2">
              <span className="font-bold text-[#2c1a0e] block">3. Costos & Límites</span>
              <p className="text-[#5a3e2b] text-[11px] leading-relaxed">
                Meta factura por conversación de 24 horas (aprox. USD 0.03 a 0.05 por conversación de cobranza según país). Cada centro ecuestre conecta su propio WABA (WhatsApp Business Account ID).
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#2c1a0e] text-[#f7f4ee] font-mono text-[11px] space-y-2 overflow-x-auto">
            <div className="text-[#a8907d]">// Ejemplo de Payload JSON para Meta Graph API v20.0</div>
            <pre className="text-emerald-400">
{`POST https://graph.facebook.com/v20.0/{PHONE_NUMBER_ID}/messages
Headers: {
  "Authorization": "Bearer {SYSTEM_USER_ACCESS_TOKEN}",
  "Content-Type": "application/json"
}
Body: {
  "messaging_product": "whatsapp",
  "to": "+5491177665544",
  "type": "template",
  "template": {
    "name": "equeli_recordatorio_cuota",
    "language": { "code": "es" },
    "components": [
      {
        "type": "body",
        "parameters": [
          { "type": "text", "text": "Esteban Benítez" },
          { "type": "text", "text": "Octubre 2026" },
          { "type": "text", "text": "320" },
          { "type": "text", "text": "EQUELI.HERRADURA.BSAS" }
        ]
      }
    ]
  }
}`}
            </pre>
          </div>

        </div>
      )}

    </div>
  );
};
