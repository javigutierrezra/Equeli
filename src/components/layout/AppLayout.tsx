import React, { useState } from 'react';
import { useEqueli } from '../../context/EqueliContext';
import { EqueliLogo } from '../common/EqueliLogo';
import {
  LayoutDashboard,
  Calendar,
  CreditCard,
  Settings,
  Home,
  RotateCcw,
  ArrowRightLeft,
  MessageSquare,
  Clock,
  Menu,
  X,
  BarChart3,
  User,
  Ticket
} from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const {
    userRole,
    setUserRole,
    activeAdminTab,
    setActiveAdminTab,
    activeTeacherTab,
    setActiveTeacherTab,
    logoutToLanding,
    resetDemoData,
    clubSettings,
    activeTeacher,
    activeStudent,
    teachers,
    horses,
    students,
    invoices
  } = useEqueli();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const symbol = clubSettings.rules?.currencySymbol || '$';
  const expiredFarriers = horses.filter(h => h.farrierStatus === 'Vencido').length;
  const debtorsCount = students.filter(s => (s.financialBalanceDue || 0) > 0).length;
  const pendingInvoicesSum = invoices
    .filter(i => i.status === 'Pendiente')
    .reduce((sum, i) => sum + i.amount, 0);

  const handleAdminNav = (tab: any) => {
    setActiveAdminTab(tab);
    setMobileDrawerOpen(false);
  };

  const handleTeacherNav = (tab: any) => {
    setActiveTeacherTab(tab);
    setMobileDrawerOpen(false);
  };

  const navContent = (
    <>
      {/* Brand & Club */}
      <div className="p-5 border-b border-[#e8ded3] space-y-3">
        <div className="flex items-center justify-between">
          <EqueliLogo
            size="sm"
            subtext="Equestrian OS"
            onClick={logoutToLanding}
          />
          {/* Mobile close button */}
          <button
            onClick={() => setMobileDrawerOpen(false)}
            className="md:hidden p-2 rounded-xl text-[#7a5c43] hover:text-[#2c1a0e] hover:bg-[#ede5d8] transition"
            aria-label="Cerrar menú"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Club Pill */}
        <div className="p-2.5 rounded-xl bg-white border border-[#e8ded3] text-xs">
          <span className="text-[10px] font-bold text-[#8a6e57] block uppercase">Centro Activo:</span>
          <span className="font-extrabold text-[#2c1a0e] text-xs truncate block">{clubSettings.clubName}</span>
        </div>
      </div>

      {/* User Profile & Role Switcher */}
      <div className="p-4 border-b border-[#e8ded3] space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#8a6e57] uppercase tracking-wider">Perfil Activo:</span>
        </div>

        {/* 3-Way Role Selector */}
        <div className="grid grid-cols-3 gap-1 bg-[#ede5d8]/60 p-1 rounded-xl text-[10px] font-bold">
          <button
            onClick={() => setUserRole('admin')}
            className={`py-1.5 px-1 rounded-lg text-center transition ${
              userRole === 'admin'
                ? 'bg-[#1e5631] text-white shadow-xs font-black'
                : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-white/60'
            }`}
          >
            👑 Admin
          </button>
          <button
            onClick={() => setUserRole('teacher')}
            className={`py-1.5 px-1 rounded-lg text-center transition ${
              userRole === 'teacher'
                ? 'bg-[#54331c] text-white shadow-xs font-black'
                : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-white/60'
            }`}
          >
            🎓 Profe
          </button>
          <button
            onClick={() => setUserRole('student')}
            className={`py-1.5 px-1 rounded-lg text-center transition ${
              userRole === 'student'
                ? 'bg-[#0369a1] text-white shadow-xs font-black'
                : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-white/60'
            }`}
          >
            🏇 Alumno
          </button>
        </div>

        {/* Profile Card */}
        <div className={`p-2.5 rounded-2xl border flex items-center space-x-2.5 ${
          userRole === 'admin'
            ? 'bg-[#e8f5e9] border-[#c8e6c9] text-[#1e5631]'
            : userRole === 'teacher'
            ? 'bg-[#ede3d5] border-[#d8c7b3] text-[#54331c]'
            : 'bg-[#e0f2fe] border-[#bae6fd] text-[#0369a1]'
        }`}>
          <span className="text-lg">
            {userRole === 'admin' ? '👑' : userRole === 'teacher' ? '🎓' : '🏇'}
          </span>
          <div className="min-w-0">
            <span className="text-xs font-black block text-[#2c1a0e] truncate">
              {userRole === 'admin'
                ? 'Administrador Club'
                : userRole === 'teacher'
                ? (activeTeacher?.name || 'Profesor')
                : (activeStudent?.name || 'Alumno / Jinete')}
            </span>
            <span className="text-[10px] text-[#5a3e2b] block truncate">
              {userRole === 'admin'
                ? 'Dirección & Finanzas'
                : userRole === 'teacher'
                ? (activeTeacher?.specialty || 'Instructor')
                : `Nivel ${activeStudent?.level || 'Iniciación'} · ${teachers.find(t => t.id === activeStudent?.assignedTeacherId)?.name || 'Instructor'}`}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links according to role */}
      <nav className="p-3 space-y-1 text-xs font-bold flex-1 overflow-y-auto">
        {userRole === 'admin' ? (
          <>
            <button
              onClick={() => handleAdminNav('dashboard')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'dashboard'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Dashboard General</span>
            </button>

            <button
              onClick={() => handleAdminNav('horses')}
              className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'horses'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-base shrink-0">🐎</span>
                <span>Caballos & Boxes</span>
              </div>
              {expiredFarriers > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-red-600 text-white font-bold">
                  {expiredFarriers}
                </span>
              )}
            </button>

            <button
              onClick={() => handleAdminNav('students')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'students'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <span className="text-base shrink-0">👨‍🎓</span>
              <span>Alumnos & Jinetes</span>
            </button>

            <button
              onClick={() => handleAdminNav('teachers')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'teachers'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <span className="text-base shrink-0">👩‍🏫</span>
              <span>Profesores</span>
            </button>

            <button
              onClick={() => handleAdminNav('lessons')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'lessons'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Clases & Calendario</span>
            </button>

            <button
              onClick={() => handleAdminNav('payments')}
              className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'payments'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <div className="flex items-center space-x-3">
                <CreditCard className="w-4 h-4 shrink-0" />
                <span>Pagos & Facturas</span>
              </div>
              {pendingInvoicesSum > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#fdf0d5] text-[#8a5300] font-bold border border-[#fae2b1]">
                  {symbol}{pendingInvoicesSum}
                </span>
              )}
            </button>

            <button
              onClick={() => handleAdminNav('reports')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'reports'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span>Informes & Métricas</span>
            </button>

            <button
              onClick={() => handleAdminNav('whatsapp')}
              className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'whatsapp'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Recordatorios WhatsApp</span>
              </div>
              {debtorsCount > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-red-100 text-red-700 font-bold border border-red-200">
                  {debtorsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => handleAdminNav('settings')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeAdminTab === 'settings'
                  ? 'bg-[#1e5631] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>Configuración Club</span>
            </button>
          </>
        ) : userRole === 'teacher' ? (
          /* Teacher Navigation */
          <>
            <button
              onClick={() => handleTeacherNav('dashboard')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTeacherTab === 'dashboard'
                  ? 'bg-[#54331c] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Mi Dashboard</span>
            </button>

            <button
              onClick={() => handleTeacherNav('calendar')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTeacherTab === 'calendar'
                  ? 'bg-[#54331c] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Calendario & Reagendar</span>
            </button>

            <button
              onClick={() => handleTeacherNav('lessons')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTeacherTab === 'lessons'
                  ? 'bg-[#54331c] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>Mis Clases de Hoy</span>
            </button>

            <button
              onClick={() => handleTeacherNav('students')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTeacherTab === 'students'
                  ? 'bg-[#54331c] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <span className="text-base shrink-0">👨‍🎓</span>
              <span>Mis Alumnos Asignados</span>
            </button>

            <button
              onClick={() => handleTeacherNav('horses')}
              className={`w-full min-h-[44px] flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTeacherTab === 'horses'
                  ? 'bg-[#54331c] text-white shadow-sm font-black'
                  : 'text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8]/70'
              }`}
            >
              <span className="text-base shrink-0">🐎</span>
              <span>Caballos de Tanda</span>
            </button>
          </>
        ) : (
          /* Student / Rider Navigation */
          <div className="space-y-3 pt-1">
            <div className="p-3.5 bg-[#e0f2fe]/70 border border-[#bae6fd] rounded-2xl text-xs space-y-2.5 shadow-2xs">
              <div className="flex items-center space-x-2 text-[#0369a1] font-black">
                <Ticket className="w-4 h-4" />
                <span>Bono de Clases</span>
              </div>
              <div className="flex justify-between items-center text-[#0c4a6e]">
                <span>Clases Disponibles:</span>
                <span className="text-sm font-black bg-white px-2 py-0.5 rounded-lg border border-[#bae6fd]">
                  {activeStudent?.sessionBalance || 0}
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] text-[#0c4a6e]">
                <span>Estado Financiero:</span>
                <span className={`font-black px-2 py-0.5 rounded text-[10px] ${
                  (activeStudent?.financialBalanceDue || 0) === 0
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {(activeStudent?.financialBalanceDue || 0) === 0 ? 'Al día' : `Deuda: ${symbol}${activeStudent?.financialBalanceDue}`}
                </span>
              </div>
            </div>

            <div className="p-3 bg-white border border-[#e8ded3] rounded-2xl text-xs space-y-1">
              <span className="text-[10px] font-bold text-[#8a6e57] uppercase tracking-wider block">Profesor Guía:</span>
              <span className="font-extrabold text-[#2c1a0e] block">{teachers.find(t => t.id === activeStudent?.assignedTeacherId)?.name || 'Instructor'}</span>
              <span className="text-[11px] text-[#7a5c43] block">Plan: {activeStudent?.activePlan || 'Plan Semanal'}</span>
            </div>

            <div className="p-3 bg-[#fbf9f4] border border-[#e8ded3] rounded-xl text-[11px] text-[#6b4e38] leading-relaxed">
              🏇 Este portal permite al alumno o apoderado verificar asistencia, saldo de bono y clases futuras de forma transparente.
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-[#e8ded3] space-y-2 text-xs">
        <button
          onClick={logoutToLanding}
          className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-white hover:bg-[#ede5d8] text-[#5a3e2b] font-bold border border-[#e8ded3] flex items-center justify-center space-x-2 transition"
        >
          <Home className="w-4 h-4 text-[#1e5631]" />
          <span>Volver a la Web</span>
        </button>

        <button
          onClick={() => {
            if (confirm('¿Restablecer datos demo iniciales?')) resetDemoData();
          }}
          className="w-full min-h-[36px] py-2 px-3 rounded-xl text-[#8a6e57] hover:text-[#2c1a0e] text-[11px] font-semibold flex items-center justify-center space-x-1.5 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restablecer Demo</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#2c1a0e] flex flex-col md:flex-row font-sans selection:bg-[#1e5631] selection:text-white">
      
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden md:flex md:w-64 bg-[#fbf9f4] border-r border-[#e8ded3] flex-col justify-between flex-shrink-0 shadow-xs h-screen sticky top-0">
        {navContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#2c1a0e]/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileDrawerOpen(false)}
          />

          {/* Drawer content */}
          <aside className="relative w-4/5 max-w-xs bg-[#fbf9f4] border-r border-[#e8ded3] flex flex-col justify-between h-full z-10 shadow-2xl animate-fade-in">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main App Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Topbar */}
        <header className="h-16 bg-white/95 border-b border-[#e8ded3] px-4 sm:px-8 flex items-center justify-between gap-3 sticky top-0 z-30 backdrop-blur-md">
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Hamburger button for mobile */}
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="md:hidden p-2 rounded-xl text-[#5a3e2b] hover:text-[#2c1a0e] hover:bg-[#ede5d8] transition focus:outline-none focus:ring-2 focus:ring-[#1e5631]/30"
              aria-label="Abrir menú lateral"
            >
              <Menu className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold text-[#7a5c43] hidden sm:inline">
              Estás navegando en:
            </span>
            <span className={`text-[11px] sm:text-xs font-extrabold px-2.5 sm:px-3 py-1 rounded-xl border truncate max-w-[190px] sm:max-w-none ${
              userRole === 'admin'
                ? 'bg-[#e8f5e9] border-[#c8e6c9] text-[#1e5631]'
                : userRole === 'teacher'
                ? 'bg-[#ede3d5] border-[#d8c7b3] text-[#54331c]'
                : 'bg-[#e0f2fe] border-[#bae6fd] text-[#0369a1]'
            }`}>
              {userRole === 'admin'
                ? '👑 Administrador'
                : userRole === 'teacher'
                ? `🎓 Prof. ${activeTeacher?.name || 'Profesor'}`
                : `🏇 Jinete: ${activeStudent?.name || 'Alumno'}`}
            </span>
          </div>

          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <div className="flex items-center bg-[#ede3d5]/70 p-1 rounded-xl border border-[#d8c7b3] text-[11px]">
              <button
                onClick={() => setUserRole('admin')}
                className={`px-2.5 py-1 rounded-lg font-black transition ${
                  userRole === 'admin'
                    ? 'bg-[#1e5631] text-white shadow-2xs'
                    : 'text-[#54331c] hover:bg-white/60'
                }`}
                title="Cambiar a Administrador"
              >
                👑 <span className="hidden sm:inline">Admin</span>
              </button>
              <button
                onClick={() => setUserRole('teacher')}
                className={`px-2.5 py-1 rounded-lg font-black transition ${
                  userRole === 'teacher'
                    ? 'bg-[#54331c] text-white shadow-2xs'
                    : 'text-[#54331c] hover:bg-white/60'
                }`}
                title="Cambiar a Profesor"
              >
                🎓 <span className="hidden sm:inline">Profesor</span>
              </button>
              <button
                onClick={() => setUserRole('student')}
                className={`px-2.5 py-1 rounded-lg font-black transition ${
                  userRole === 'student'
                    ? 'bg-[#0369a1] text-white shadow-2xs'
                    : 'text-[#54331c] hover:bg-white/60'
                }`}
                title="Cambiar a Alumno / Jinete"
              >
                🏇 <span className="hidden sm:inline">Alumno</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-y-auto space-y-6">
          {children}
        </main>

      </div>

    </div>
  );
};
