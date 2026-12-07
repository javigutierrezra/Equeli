import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Club, ClubMembership, Profile } from '../types/v2';
import { DEMO_CLUB, DEMO_STUDENT_PROFILE, DEMO_TEACHER_PROFILE } from '../lib/demoData';

export type DemoRole = 'teacher' | 'student';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  memberships: ClubMembership[];
  activeMembership: ClubMembership | null;
  activeClub: Club | null;
  loading: boolean;
  isDemoMode: boolean;
  demoRole: DemoRole;
  isStaff: boolean;
  isOwnerOrAdmin: boolean;
  isStudentOrGuardian: boolean;
  enterDemo: (role: DemoRole) => void;
  switchDemoRole: (role: DemoRole) => void;
  setActiveClubId: (clubId: string) => void;
  refreshMemberships: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, fullName: string, phone?: string) => Promise<{ error?: string }>;
  resetPassword: (email: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ACTIVE_CLUB_KEY = 'equeli_active_club_id';
const DEMO_ROLE_KEY = 'equeli_demo_role';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [memberships, setMemberships] = useState<ClubMembership[]>([]);
  const [activeClubId, setActiveClubIdState] = useState<string | null>(() => localStorage.getItem(ACTIVE_CLUB_KEY));
  const [demoRoleState, setDemoRoleState] = useState<DemoRole | null>(() => {
    const saved = sessionStorage.getItem(DEMO_ROLE_KEY);
    return saved === 'teacher' || saved === 'student' ? saved : null;
  });
  const [loading, setLoading] = useState(true);

  const loadUserData = useCallback(async (uid: string) => {
    const [profRes, memRes] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', uid).maybeSingle(),
      supabase
        .from('club_memberships')
        .select('*, club:clubs(*)')
        .eq('user_id', uid)
        .eq('status', 'active')
        .order('created_at', { ascending: true }),
    ]);

    if (profRes.data) setProfile(profRes.data as Profile);

    const list = (memRes.data || []) as ClubMembership[];
    setMemberships(list);

    if (list.length > 0) {
      const saved = localStorage.getItem(ACTIVE_CLUB_KEY);
      const validSaved = list.find((m) => m.club_id === saved);
      const targetId = validSaved ? validSaved.club_id : list[0].club_id;
      setActiveClubIdState(targetId);
      localStorage.setItem(ACTIVE_CLUB_KEY, targetId);
    } else {
      setActiveClubIdState(null);
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session: initialSession } }) => {
      setSession(initialSession);
      setUser(initialSession?.user ?? null);
      if (initialSession?.user) {
        loadUserData(initialSession.user.id).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        loadUserData(nextSession.user.id);
      } else {
        setProfile(null);
        setMemberships([]);
        setActiveClubIdState(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [loadUserData]);

  const setActiveClubId = (clubId: string) => {
    setActiveClubIdState(clubId);
    localStorage.setItem(ACTIVE_CLUB_KEY, clubId);
  };

  const refreshMemberships = async () => {
    if (user) await loadUserData(user.id);
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? { error: error.message } : {};
  };

  const signUp = async (email: string, password: string, fullName: string, phone?: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, phone: phone || '' },
      },
    });
    return error ? { error: error.message } : {};
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth`,
    });
    return error ? { error: error.message } : {};
  };

  const enterDemo = (role: DemoRole) => {
    sessionStorage.setItem(DEMO_ROLE_KEY, role);
    setDemoRoleState(role);
  };

  const switchDemoRole = (role: DemoRole) => {
    sessionStorage.setItem(DEMO_ROLE_KEY, role);
    setDemoRoleState(role);
  };

  const signOut = async () => {
    if (demoRoleState) {
      sessionStorage.removeItem(DEMO_ROLE_KEY);
      setDemoRoleState(null);
      return;
    }
    await supabase.auth.signOut();
    localStorage.removeItem(ACTIVE_CLUB_KEY);
  };

  const isDemoMode = Boolean(demoRoleState);
  const demoRole: DemoRole = demoRoleState || 'teacher';

  const demoProfile = demoRole === 'teacher' ? DEMO_TEACHER_PROFILE : DEMO_STUDENT_PROFILE;
  const demoMembership: ClubMembership = {
    id: 'demo-mem-1',
    club_id: DEMO_CLUB.id,
    user_id: demoProfile.id,
    role: demoRole === 'teacher' ? 'owner' : 'student',
    specialty: demoRole === 'teacher' ? 'Salto de Obstáculos' : null,
    bio: null,
    status: 'active',
    club: DEMO_CLUB,
    profile: demoProfile,
  };

  const effectiveUser = isDemoMode ? ({ id: demoProfile.id, email: demoProfile.email } as User) : user;
  const effectiveProfile = isDemoMode ? demoProfile : profile;
  const effectiveMemberships = isDemoMode ? [demoMembership] : memberships;
  const activeMembership = isDemoMode
    ? demoMembership
    : memberships.find((m) => m.club_id === activeClubId) || memberships[0] || null;
  const activeClub = activeMembership?.club || null;
  const role = activeMembership?.role;
  const isStaff = role === 'owner' || role === 'admin' || role === 'teacher';
  const isOwnerOrAdmin = role === 'owner' || role === 'admin';
  const isStudentOrGuardian = role === 'student' || role === 'guardian';

  return (
    <AuthContext.Provider
      value={{
        session,
        user: effectiveUser,
        profile: effectiveProfile,
        memberships: effectiveMemberships,
        activeMembership,
        activeClub,
        loading,
        isDemoMode,
        demoRole,
        isStaff,
        isOwnerOrAdmin,
        isStudentOrGuardian,
        enterDemo,
        switchDemoRole,
        setActiveClubId,
        refreshMemberships,
        signIn,
        signUp,
        resetPassword,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
