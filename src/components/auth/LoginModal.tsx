import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { EqueliLogo } from '../common/EqueliLogo';
import { ShieldCheck, GraduationCap, ArrowRight, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';

export const LoginModal: React.FC = () => {
  const { loginAs, setCurrentView, teachers, students } = useEqueli();

  const [selectedRole, setSelectedRole] = useState<'admin' | 'teacher' | 'student'>('admin');
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(teachers[0]?.id || 't-1');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || 's-1');
  const [emailInput, setEmailInput] = useState('admin@equeli.com');
  const [passwordInput, setPasswordInput] = useState('••••••••••••');

  const handleRoleSelect = (role: 'admin' | 'teacher' | 'student') => {
    setSelectedRole(role);
    if (role === 'admin') {
      setEmailInput('admin@equeli.com');
    } else if (role === 'teacher') {
      setEmailInput('profesor.santiago@equeli.com');
    } else {
      setEmailInput('alumno.camila@equeli.com');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === 'admin') {
      loginAs('admin');
    } else if (selectedRole === 'teacher') {
      loginAs('teacher', selectedTeacherId);
    } else {
      loginAs('student', selectedStudentId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1a0e]/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-[#e8ded3] rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 shadow-2xl my-8">
        
        {/* Header & Back Button */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentView('landing')}
            className="flex items-center space-x-1.5 text-xs font-bold text-[#6b4e38] hover:text-[#2c1a0e] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la Web</span>
          </button>
          
          <div className="flex items-center space-x-1 text-xs font-black text-[#1e5631] bg-[#e8f5e9] px-2.5 py-1 rounded-full border border-[#c8e6c9]">
            <Sparkles className="w-3 h-3" />
            <span>Demo sin Clave</span>
          </div>
        </div>

        {/* Modal Title */}
        <div className="text-center space-y-1">
          <EqueliLogo size="lg" className="justify-center mx-auto" />
          <h2 className="text-2xl font-black text-[#2c1a0e] pt-2">Acceso al Sistema</h2>
          <p className="text-xs text-[#5a3e2b]">
            Selecciona un perfil para explorar la plataforma con 1 clic:
          </p>
        </div>

        {/* Role Toggle Switch */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleRoleSelect('admin')}
            className={`p-2.5 sm:p-3 rounded-2xl border text-left transition flex flex-col justify-between space-y-1.5 ${
              selectedRole === 'admin'
                ? 'bg-[#e8f5e9] border-[#1e5631] text-[#1e5631] shadow-xs'
                : 'bg-[#faf7f2] border-[#e6ddd2] text-[#5a3e2b] hover:border-[#1e5631]/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <ShieldCheck className="w-4 h-4" />
              {selectedRole === 'admin' && <CheckCircle2 className="w-3.5 h-3.5 text-[#1e5631]" />}
            </div>
            <div>
              <span className="font-black text-xs block text-[#2c1a0e]">Admin</span>
              <span className="text-[9px] text-[#6b4e38] block leading-tight">Dirección</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleRoleSelect('teacher')}
            className={`p-2.5 sm:p-3 rounded-2xl border text-left transition flex flex-col justify-between space-y-1.5 ${
              selectedRole === 'teacher'
                ? 'bg-[#ede3d5] border-[#54331c] text-[#54331c] shadow-xs'
                : 'bg-[#faf7f2] border-[#e6ddd2] text-[#5a3e2b] hover:border-[#54331c]/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <GraduationCap className="w-4 h-4" />
              {selectedRole === 'teacher' && <CheckCircle2 className="w-3.5 h-3.5 text-[#54331c]" />}
            </div>
            <div>
              <span className="font-black text-xs block text-[#2c1a0e]">Profesor</span>
              <span className="text-[9px] text-[#6b4e38] block leading-tight">Instructor</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleRoleSelect('student')}
            className={`p-2.5 sm:p-3 rounded-2xl border text-left transition flex flex-col justify-between space-y-1.5 ${
              selectedRole === 'student'
                ? 'bg-[#e0f2fe] border-[#0284c7] text-[#0369a1] shadow-xs'
                : 'bg-[#faf7f2] border-[#e6ddd2] text-[#5a3e2b] hover:border-[#0284c7]/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-base leading-none">🏇</span>
              {selectedRole === 'student' && <CheckCircle2 className="w-3.5 h-3.5 text-[#0284c7]" />}
            </div>
            <div>
              <span className="font-black text-xs block text-[#2c1a0e]">Alumno</span>
              <span className="text-[9px] text-[#6b4e38] block leading-tight">Jinete / Tutor</span>
            </div>
          </button>
        </div>

        {/* Teacher selector if teacher role is chosen */}
        {selectedRole === 'teacher' && (
          <div className="p-3 bg-[#faf7f2] border border-[#e6ddd2] rounded-2xl space-y-1.5 animate-fade-in">
            <label className="text-[11px] font-bold text-[#2c1a0e] block">
              Seleccionar Instructor de la Plantilla:
            </label>
            <select
              value={selectedTeacherId}
              onChange={e => setSelectedTeacherId(e.target.value)}
              className="w-full bg-white border border-[#e6ddd2] rounded-xl px-3 py-2 text-xs text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            >
              {teachers.map(t => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.specialty})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Student selector if student role is chosen */}
        {selectedRole === 'student' && (
          <div className="p-3 bg-[#f0f9ff] border border-[#bae6fd] rounded-2xl space-y-1.5 animate-fade-in">
            <label className="text-[11px] font-bold text-[#0c4a6e] block">
              Seleccionar Jinete / Alumno para la Vista:
            </label>
            <select
              value={selectedStudentId}
              onChange={e => setSelectedStudentId(e.target.value)}
              className="w-full bg-white border border-[#bae6fd] rounded-xl px-3 py-2 text-xs text-[#2c1a0e] focus:outline-none focus:border-[#0284c7]"
            >
              {students.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} (Nivel {s.level} · {s.activePlan})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Credentials form for realism */}
        <form onSubmit={handleLoginSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-[#2c1a0e] mb-1">Email Registrado</label>
            <input
              type="email"
              value={emailInput}
              onChange={e => setEmailInput(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-xs text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#2c1a0e] mb-1">Contraseña</label>
            <input
              type="password"
              value={passwordInput}
              onChange={e => setPasswordInput(e.target.value)}
              className="w-full bg-[#faf7f2] border border-[#e6ddd2] rounded-xl px-3 py-2 text-xs text-[#2c1a0e] focus:outline-none focus:border-[#1e5631]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs shadow-md shadow-[#1e5631]/20 transition flex items-center justify-center space-x-2 active:scale-95 mt-2"
          >
            <span>
              Ingresar como {selectedRole === 'admin' ? 'Administrador' : selectedRole === 'teacher' ? 'Profesor' : 'Alumno / Jinete'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[11px] text-center text-[#7a5c43]">
          Modo Demo de Evaluación · Puedes alternar de rol en cualquier momento desde la barra lateral.
        </p>

      </div>
    </div>
  );
};
