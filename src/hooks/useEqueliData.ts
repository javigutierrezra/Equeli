import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import {
  DEMO_CONVERSATIONS,
  DEMO_HORSES,
  DEMO_LESSONS,
  DEMO_MAKEUPS,
  DEMO_MESSAGES,
  DEMO_PAYMENTS,
  DEMO_PLANS,
  DEMO_STUDENTS,
  DEMO_SUBSCRIPTIONS,
} from '../lib/demoData';
import {
  ClubPlan,
  ConversationRecord,
  HorseRecord,
  LessonRecord,
  MakeupRequestRecord,
  MessageRecord,
  PaymentRecord,
  StudentRecord,
  StudentSubscription,
} from '../types/v2';

export function useStudents() {
  const { activeClub, isStaff, user, isDemoMode } = useAuth();
  return useQuery({
    queryKey: ['students', activeClub?.id, isStaff, user?.id, isDemoMode],
    enabled: Boolean(activeClub?.id),
    queryFn: async () => {
      if (isDemoMode) return isStaff ? DEMO_STUDENTS : [DEMO_STUDENTS[0]];
      let query = supabase
        .from('students')
        .select('*')
        .eq('club_id', activeClub!.id)
        .order('full_name');
      if (!isStaff && user?.id) {
        query = query.or(`user_id.eq.${user.id},guardian_user_id.eq.${user.id}`);
      }
      const { data, error } = await query;
      if (error) throw error;
      return (data || []) as StudentRecord[];
    },
  });
}

export function useHorses() {
  const { activeClub, isStaff, isDemoMode } = useAuth();
  return useQuery({
    queryKey: ['horses', activeClub?.id, isDemoMode],
    enabled: Boolean(activeClub?.id && isStaff),
    queryFn: async () => {
      if (isDemoMode) return DEMO_HORSES;
      const { data, error } = await supabase
        .from('horses')
        .select('*')
        .eq('club_id', activeClub!.id)
        .order('name');
      if (error) throw error;
      return (data || []) as HorseRecord[];
    },
  });
}

export function useClubPlans() {
  const { activeClub, isDemoMode } = useAuth();
  return useQuery({
    queryKey: ['club_plans', activeClub?.id, isDemoMode],
    enabled: Boolean(activeClub?.id),
    queryFn: async () => {
      if (isDemoMode) return DEMO_PLANS;
      const { data, error } = await supabase
        .from('club_plans')
        .select('*')
        .eq('club_id', activeClub!.id)
        .eq('is_active', true)
        .order('price_clp');
      if (error) throw error;
      return (data || []) as ClubPlan[];
    },
  });
}

export function useStudentSubscriptions(studentId?: string) {
  const { activeClub, isDemoMode } = useAuth();
  return useQuery({
    queryKey: ['student_subscriptions', activeClub?.id, studentId, isDemoMode],
    enabled: Boolean(activeClub?.id),
    queryFn: async () => {
      if (isDemoMode) return DEMO_SUBSCRIPTIONS;
      let query = supabase
        .from('student_subscriptions')
        .select('*')
        .eq('club_id', activeClub!.id)
        .order('created_at', { ascending: false });
      if (studentId) query = query.eq('student_id', studentId);
      const { data, error } = await query;
      if (error) throw error;
      return (data || []) as StudentSubscription[];
    },
  });
}

export function useLessons() {
  const { activeClub, isDemoMode } = useAuth();
  const qc = useQueryClient();

  useEffect(() => {
    if (!activeClub?.id || isDemoMode) return;
    const channel = supabase
      .channel(`lessons:${activeClub.id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'lessons', filter: `club_id=eq.${activeClub.id}` },
        () => qc.invalidateQueries({ queryKey: ['lessons', activeClub.id] })
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'lesson_participants', filter: `club_id=eq.${activeClub.id}` },
        () => qc.invalidateQueries({ queryKey: ['lessons', activeClub.id] })
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeClub?.id, qc]);

  return useQuery({
    queryKey: ['lessons', activeClub?.id, isDemoMode],
    enabled: Boolean(activeClub?.id),
    queryFn: async () => {
      if (isDemoMode) return DEMO_LESSONS;
      const { data, error } = await supabase
        .from('lessons')
        .select(`
          *,
          teacher:profiles!lessons_teacher_id_fkey(id, full_name, email, avatar_url),
          participants:lesson_participants(
            *,
            student:students(id, full_name, level, user_id, guardian_user_id),
            horse:horses(id, name)
          )
        `)
        .eq('club_id', activeClub!.id)
        .order('start_at', { ascending: true });
      if (error) throw error;
      return (data || []) as LessonRecord[];
    },
  });
}

export function usePayments() {
  const { activeClub, isDemoMode } = useAuth();
  const qc = useQueryClient();

  useEffect(() => {
    if (!activeClub?.id || isDemoMode) return;
    const channel = supabase
      .channel(`payments:${activeClub.id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'payments', filter: `club_id=eq.${activeClub.id}` },
        () => qc.invalidateQueries({ queryKey: ['payments', activeClub.id] })
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeClub?.id, qc]);

  return useQuery({
    queryKey: ['payments', activeClub?.id, isDemoMode],
    enabled: Boolean(activeClub?.id),
    queryFn: async () => {
      if (isDemoMode) return DEMO_PAYMENTS;
      const { data, error } = await supabase
        .from('payments')
        .select('*, student:students(id, full_name, email)')
        .eq('club_id', activeClub!.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return (data || []) as PaymentRecord[];
    },
  });
}

export function useMakeupRequests() {
  const { activeClub, isDemoMode } = useAuth();
  return useQuery({
    queryKey: ['makeup_requests', activeClub?.id, isDemoMode],
    enabled: Boolean(activeClub?.id),
    queryFn: async () => {
      if (isDemoMode) return DEMO_MAKEUPS;
      const { data, error } = await supabase
        .from('makeup_requests')
        .select('*, student:students(id, full_name)')
        .eq('club_id', activeClub!.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return (data || []) as MakeupRequestRecord[];
    },
  });
}

export function useConversations() {
  const { activeClub, user, isDemoMode } = useAuth();
  const qc = useQueryClient();

  useEffect(() => {
    if (!activeClub?.id || isDemoMode) return;
    const channel = supabase
      .channel(`convs:${activeClub.id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages', filter: `club_id=eq.${activeClub.id}` },
        () => qc.invalidateQueries({ queryKey: ['conversations', activeClub.id] })
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeClub?.id, qc]);

  return useQuery({
    queryKey: ['conversations', activeClub?.id, user?.id, isDemoMode],
    enabled: Boolean(activeClub?.id && user?.id),
    queryFn: async () => {
      if (isDemoMode) return DEMO_CONVERSATIONS;
      const { data, error } = await supabase
        .from('conversations')
        .select(`
          *,
          participants:conversation_participants(
            user_id,
            last_read_at,
            profile:profiles(id, full_name, email, avatar_url)
          )
        `)
        .eq('club_id', activeClub!.id)
        .order('last_message_at', { ascending: false });
      if (error) throw error;

      const convs = (data || []) as ConversationRecord[];
      // Calcular mensajes no leídos por conversación
      const enriched = await Promise.all(
        convs.map(async (c) => {
          const me = c.participants?.find((p) => p.user_id === user?.id);
          if (!me) return { ...c, unread_count: 0 };
          const { count } = await supabase
            .from('messages')
            .select('*', { count: 'exact', head: true })
            .eq('conversation_id', c.id)
            .neq('sender_id', user!.id)
            .gt('created_at', me.last_read_at);
          return { ...c, unread_count: count || 0 };
        })
      );
      return enriched;
    },
  });
}

export function useMessages(conversationId: string | null) {
  const { user, isDemoMode } = useAuth();
  const qc = useQueryClient();

  useEffect(() => {
    if (!conversationId || isDemoMode) return;
    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
        () => {
          qc.invalidateQueries({ queryKey: ['messages', conversationId] });
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversationId, qc]);

  useEffect(() => {
    if (!conversationId || !user?.id || isDemoMode) return;
    supabase
      .from('conversation_participants')
      .update({ last_read_at: new Date().toISOString() })
      .eq('conversation_id', conversationId)
      .eq('user_id', user.id)
      .then(() => {
        qc.invalidateQueries({ queryKey: ['conversations'] });
      });
  }, [conversationId, user?.id, qc]);

  return useQuery({
    queryKey: ['messages', conversationId, isDemoMode],
    enabled: Boolean(conversationId),
    queryFn: async () => {
      if (isDemoMode) return DEMO_MESSAGES[conversationId!] || [];
      const { data, error } = await supabase
        .from('messages')
        .select('*, sender:profiles(id, full_name, avatar_url)')
        .eq('conversation_id', conversationId!)
        .order('created_at', { ascending: true });
      if (error) throw error;
      return (data || []) as MessageRecord[];
    },
  });
}
