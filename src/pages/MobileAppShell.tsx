import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useConversations } from '../hooks/useEqueliData';
import { EqueliLogo } from '../components/common/EqueliLogo';
import { RoleHomeView } from '../components/home/RoleHomeView';
import { ChatModule } from '../components/chat/ChatModule';
import { CalendarModule } from '../components/calendar/CalendarModule';
import { PaymentsModule } from '../components/payments/PaymentsModule';
import { ManagementModule } from '../components/management/ManagementModule';
import { ROLE_LABELS } from '../lib/format';
import {
  Home,
  MessageCircle,
  Calendar,
  CreditCard,
  Briefcase,
  User,
  LogOut,
  Building2,
} from 'lucide-react';

export const MobileAppShell: React.FC = () => {
  const {
    activeClub,
    activeMembership,
    memberships,
    setActiveClubId,
    isStaff,
    profile,
    signOut,
    isDemoMode,
    demoRole,
    switchDemoRole,
  } = useAuth();
  const { data: conversations = [] } = useConversations();

  const [activeTab, setActiveTab] = useState<string>('home');
  const unreadTotal = conversations.reduce((acc, c) => acc + (c.unread_count || 0), 0);

  const navItems = isStaff
    ? [
        { id: 'home', label: 'Inicio', icon: Home },
        { id: 'chats', label: 'Chats', icon: MessageCircle, badge: unreadTotal },
        { id: 'calendar', label: 'Agenda', icon: Calendar },
        { id: 'management', label: 'Gestión', icon: Briefcase },
        { id: 'profile', label: 'Perfil', icon: User },
      ]
    : [
        { id: 'home', label: 'Inicio', icon: Home },
        { id: 'chats', label: 'Chats', icon: MessageCircle, badge: unreadTotal },
        { id: 'calendar', label: 'Calendario', icon: Calendar },
        { id: 'payments', label: 'Pagos', icon: CreditCard },
        { id: 'profile', label: 'Perfil', icon: User },
      ];

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col md:flex-row">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-[#E9E0D5] p-5 justify-between">
        <div className="space-y-6">
          <EqueliLogo size="sm" subtext={activeClub?.name} />
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-bold transition ${
                    active ? 'bg-[#650D1B] text-white' : 'text-[#5a3e2b] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.badge ? (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px]">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2">
          {isDemoMode && (
            <button
              type="button"
              onClick={() => {
                switchDemoRole(demoRole === 'teacher' ? 'student' : 'teacher');
                setActiveTab('home');
              }}
              className="w-full py-2 px-3 rounded-2xl bg-[#650D1B]/10 text-[#650D1B] text-xs font-bold hover:bg-[#650D1B]/20 transition"
            >
              Cambiar a Demo {demoRole === 'teacher' ? 'Alumno' : 'Profesor'}
            </button>
          )}
          <button
            type="button"
            onClick={signOut}
            className="flex items-center gap-2 text-xs font-bold text-[#7a5c43] hover:text-rose-700 px-3 py-2"
          >
            <LogOut className="w-4 h-4" /> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Topbar Mobile */}
      <header className="md:hidden sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-[#E9E0D5] px-4 py-3 flex items-center justify-between gap-2">
        <EqueliLogo size="xs" subtext={activeClub?.name} />
        <div className="flex items-center gap-1.5">
          {isDemoMode && (
            <button
              type="button"
              onClick={() => {
                switchDemoRole(demoRole === 'teacher' ? 'student' : 'teacher');
                setActiveTab('home');
              }}
              className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#650D1B] text-white"
            >
              Ver como {demoRole === 'teacher' ? 'Alumno' : 'Profesor'}
            </button>
          )}
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-[#E9E0D5] text-[#5a3e2b]">
            {ROLE_LABELS[activeMembership?.role || 'student']}
          </span>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-4 pb-24 md:pb-8">
        {activeTab === 'home' && <RoleHomeView onGoToTab={setActiveTab} />}
        {activeTab === 'chats' && <ChatModule onNavigateToPayments={() => setActiveTab('payments')} />}
        {activeTab === 'calendar' && <CalendarModule />}
        {activeTab === 'payments' && <PaymentsModule />}
        {activeTab === 'management' && isStaff && <ManagementModule />}
        {activeTab === 'profile' && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#252020]">Perfil</h2>
            <div className="bg-white border border-[#E9E0D5] rounded-3xl p-5 space-y-3">
              <div className="font-extrabold text-base text-[#252020]">{profile?.full_name}</div>
              <div className="text-xs text-[#7a5c43]">{profile?.email}</div>
              <div className="inline-block px-3 py-1 rounded-full bg-[#650D1B]/10 text-[#650D1B] text-xs font-bold">
                {ROLE_LABELS[activeMembership?.role || 'student']} · {activeClub?.name}
              </div>
            </div>

            {memberships.length > 1 && (
              <div className="bg-white border border-[#E9E0D5] rounded-3xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#252020]">
                  <Building2 className="w-4 h-4 text-[#650D1B]" /> Cambiar de centro ecuestre
                </div>
                {memberships.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveClubId(m.club_id)}
                    className={`w-full p-3 rounded-2xl border text-left text-xs font-bold ${
                      m.club_id === activeClub?.id
                        ? 'border-[#650D1B] bg-[#650D1B]/5 text-[#650D1B]'
                        : 'border-[#E9E0D5] text-[#5a3e2b]'
                    }`}
                  >
                    {m.club?.name} ({ROLE_LABELS[m.role]})
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={signOut}
              className="w-full py-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-bold inline-flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Cerrar sesión
            </button>
          </div>
        )}
      </main>

      {/* Bottom Navigation Mobile (5 tabs) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E9E0D5] px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-2xl text-[10px] font-bold transition ${
                active ? 'text-[#650D1B]' : 'text-[#8a6e57]'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
              <span>{item.label}</span>
              {item.badge ? (
                <span className="absolute top-0.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#650D1B] text-white text-[9px] flex items-center justify-center">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
