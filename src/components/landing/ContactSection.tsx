import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Copy,
  Send,
  MessageSquare,
  Check,
  Clock,
  Sparkles
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { submitContact } = useEqueli();

  // Contact info constants
  const PHONE_DISPLAY = '+56 9 6844 9779';
  const PHONE_CLEAN = '56968449779';
  const EMAIL_DISPLAY = 'equeli.app@gmail.com';
  const LOCATION_DISPLAY = 'Santiago de Chile';

  // State for copy feedback
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form states
  const [fullName, setFullName] = useState('');
  const [clubName, setClubName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stallsEstimate, setStallsEstimate] = useState('10 - 25 caballos');
  const [planInterest, setPlanInterest] = useState('Equeli Esencial ($15.000 CLP/mes · hasta 30 alumnos activos)');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [formError, setFormError] = useState('');

  const copyToClipboard = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleOpenWhatsApp = () => {
    const defaultMsg = encodeURIComponent('Hola, me comunico desde la web de Equeli para solicitar información sobre la plataforma para mi centro ecuestre.');
    window.open(`https://wa.me/${PHONE_CLEAN}?text=${defaultMsg}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError('Por favor ingresa tu nombre y apellido.');
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setFormError('Por favor indica un correo electrónico o un teléfono de contacto.');
      return;
    }

    setFormError('');

    submitContact({
      fullName: fullName.trim(),
      clubName: clubName.trim() || 'Centro Ecuestre en Chile',
      email: email.trim() || 'no-email@equeli.cl',
      phone: phone.trim() || PHONE_DISPLAY,
      stallsEstimate,
      message: `[Interés: ${planInterest}] ${message.trim() || 'Consulta enviada desde la web de Equeli Chile.'}`
    });

    setIsSent(true);
  };

  return (
    <section id="contacto" className="py-16 sm:py-24 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-black px-3.5 py-1 rounded-full bg-[#ede5d8] text-[#54331c] border border-[#d8c7b3] uppercase tracking-wider inline-flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#164228]" />
            <span>Atención Personalizada en Chile</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#1a120b] tracking-tight">
            Conversemos sobre tu centro ecuestre
          </h2>
          <p className="text-[#5a3e2b] text-base leading-relaxed">
            Escríbenos directamente por WhatsApp, envíanos un correo o completa el formulario para recibir asesoría sobre la puesta en marcha de Equeli en tu club.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Direct Verified Contact Cards (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#d8c7b3] p-7 sm:p-9 space-y-6 shadow-md">
            <div>
              <h3 className="text-xl font-black text-[#1a120b]">
                Canales de Atención Directa
              </h3>
              <p className="text-xs text-[#5a3e2b] mt-1 leading-relaxed">
                Asesoría para propietarios, directores y administradores ecuestres en todo Chile.
              </p>
            </div>

            <div className="space-y-4 text-xs text-[#5a3e2b]">
              
              {/* WhatsApp & Phone */}
              <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#e8ded3] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#e8f5e9] border border-[#c8e6c9] flex items-center justify-center text-[#164228] shadow-2xs">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-[#1a120b] block text-[11px]">WhatsApp & Teléfono</span>
                      <strong className="text-sm font-mono text-[#164228]">{PHONE_DISPLAY}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-2 border-t border-[#f0e8dc]">
                  <button
                    onClick={handleOpenWhatsApp}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition shadow-2xs cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Abrir en WhatsApp</span>
                  </button>

                  <button
                    onClick={() => copyToClipboard(PHONE_DISPLAY, 'phone')}
                    className="py-2 px-3 rounded-xl bg-white border border-[#d8c7b3] text-[#54331c] hover:bg-[#ede5d8] font-bold text-xs flex items-center space-x-1 transition cursor-pointer"
                    title="Copiar número"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#164228]" />
                        <span className="text-[#164228]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#e8ded3] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#ede5d8] border border-[#d8c7b3] flex items-center justify-center text-[#54331c] shadow-2xs">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-[#1a120b] block text-[11px]">Correo Electrónico</span>
                      <strong className="text-sm font-mono text-[#54331c]">{EMAIL_DISPLAY}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-2 border-t border-[#f0e8dc]">
                  <a
                    href={`mailto:${EMAIL_DISPLAY}?subject=Consulta%20sobre%20Equeli%20Chile`}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#0b2818] hover:bg-[#133e26] text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition text-center shadow-2xs"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Redactar correo</span>
                  </a>

                  <button
                    onClick={() => copyToClipboard(EMAIL_DISPLAY, 'email')}
                    className="py-2 px-3 rounded-xl bg-white border border-[#d8c7b3] text-[#54331c] hover:bg-[#ede5d8] font-bold text-xs flex items-center space-x-1 transition cursor-pointer"
                    title="Copiar correo"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#164228]" />
                        <span className="text-[#164228]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#e8ded3] flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#f0eae0] border border-[#d8c7b3] flex items-center justify-center text-[#0b2818] shrink-0 shadow-2xs">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-[#1a120b] block text-[11px]">Ubicación & Soporte</span>
                  <span className="text-xs text-[#5a3e2b]">{LOCATION_DISPLAY} · Atención a todo Chile</span>
                </div>
              </div>

            </div>

            <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#ebdccb] text-xs text-[#54331c] flex items-start space-x-3">
              <Clock className="w-4 h-4 text-[#164228] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#1a120b] mb-0.5">Horario habitual de respuesta:</strong>
                <p className="text-[11px] text-[#7a5c43] leading-relaxed">
                  Lunes a sábado de 08:30 a 19:30 hrs. Mensajes recibidos en domingo se responden a primera hora del lunes.
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#d8c7b3] p-7 sm:p-9 shadow-md">
            {isSent ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#e8f5e9] border border-[#c8e6c9] flex items-center justify-center mx-auto text-[#164228] shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-black text-[#1a120b]">¡Consulta Registrada!</h3>
                <p className="text-xs text-[#5a3e2b] max-w-md mx-auto leading-relaxed">
                  Muchas gracias por contactarnos, {fullName}. Hemos recibido los antecedentes de tu centro y nos comunicaremos contigo a la brevedad.
                </p>
                
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-sm mx-auto">
                  <button
                    onClick={() => {
                      const msg = encodeURIComponent(`Hola, acabo de enviar una consulta en la web de Equeli a nombre de ${fullName} (${clubName || 'Centro Ecuestre'}). Me gustaría coordinar más detalles.`);
                      window.open(`https://wa.me/${PHONE_CLEAN}?text=${msg}`, '_blank');
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Continuar por WhatsApp</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setFullName('');
                      setClubName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-[#faf8f5] border border-[#d8c7b3] text-[#54331c] text-xs font-bold cursor-pointer hover:bg-[#ede5d8]"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-xl font-black text-[#1a120b]">
                    Formulario de Consulta
                  </h3>
                  <p className="text-xs text-[#5a3e2b] mt-0.5">
                    Completa tus datos y te responderemos con información personalizada sobre Equeli.
                  </p>
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1a120b] mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Rodrigo Vial"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#e6ddd2] rounded-xl px-3.5 py-2.5 text-xs text-[#1a120b] focus:outline-none focus:border-[#0b2818]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1a120b] mb-1">Nombre de tu Centro Ecuestre</label>
                    <input
                      type="text"
                      placeholder="Ej. Club Ecuestre Chicureo"
                      value={clubName}
                      onChange={e => setClubName(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#e6ddd2] rounded-xl px-3.5 py-2.5 text-xs text-[#1a120b] focus:outline-none focus:border-[#0b2818]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1a120b] mb-1">Correo Electrónico</label>
                    <input
                      type="email"
                      placeholder="contacto@centroecuestre.cl"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#e6ddd2] rounded-xl px-3.5 py-2.5 text-xs text-[#1a120b] focus:outline-none focus:border-[#0b2818]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1a120b] mb-1">Teléfono o WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="+56 9 1234 5678"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#e6ddd2] rounded-xl px-3.5 py-2.5 text-xs text-[#1a120b] focus:outline-none focus:border-[#0b2818]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1a120b] mb-1">Plan de Interés</label>
                    <select
                      value={planInterest}
                      onChange={e => setPlanInterest(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#e6ddd2] rounded-xl px-3.5 py-2.5 text-xs text-[#1a120b] focus:outline-none focus:border-[#0b2818]"
                    >
                      <option value="Equeli Esencial ($15.000 CLP/mes · hasta 30 alumnos activos)">
                        Equeli Esencial ($15.000 CLP · hasta 30 alumnos)
                      </option>
                      <option value="Equeli Plus ($30.000 CLP/mes · hasta 100 alumnos activos)">
                        Equeli Plus ($30.000 CLP · hasta 100 alumnos)
                      </option>
                      <option value="Plan a Medida (+100 alumnos activos)">
                        Plan a Medida (+100 alumnos activos)
                      </option>
                      <option value="Deseo asesoría general">
                        Deseo asesoría para elegir mi plan
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1a120b] mb-1">Tamaño Estimado del Centro</label>
                    <select
                      value={stallsEstimate}
                      onChange={e => setStallsEstimate(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#e6ddd2] rounded-xl px-3.5 py-2.5 text-xs text-[#1a120b] focus:outline-none focus:border-[#0b2818]"
                    >
                      <option value="Menos de 10 caballos">Hasta 10 caballos (Escuela inicial)</option>
                      <option value="10 - 25 caballos">10 a 25 caballos (Centro mediano)</option>
                      <option value="25 - 50 caballos">25 a 50 caballos (Club consolidado)</option>
                      <option value="Más de 50 caballos">Más de 50 caballos (Haras o complejo)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1a120b] mb-1">¿Qué necesitas organizar principalmente?</label>
                  <textarea
                    rows={3}
                    placeholder="Cuéntanos sobre tus clases, cobro de mensualidades, profesores o dudas sobre el sistema..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    className="w-full bg-[#faf8f5] border border-[#e6ddd2] rounded-xl p-3 text-xs text-[#1a120b] focus:outline-none focus:border-[#0b2818] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#0b2818] hover:bg-[#133e26] text-white font-black text-xs shadow-md shadow-[#0b2818]/20 transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Consulta</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
