export type ClubRole = 'owner' | 'admin' | 'teacher' | 'student' | 'guardian';

export type SubscriptionPlan = 'independent' | 'esencial' | 'plus' | 'custom';
export type SubscriptionStatus = 'trial' | 'active' | 'past_due' | 'cancelled';

export type ConversationType = 'direct' | 'group' | 'announcement';

export type MessageType =
  | 'text'
  | 'image'
  | 'file'
  | 'class_proposal'
  | 'class_confirmation'
  | 'payment_request'
  | 'monthly_due_notice'
  | 'makeup_proposal'
  | 'cancellation_notice';

export type LessonStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'rescheduled';
export type AttendanceStatus = 'pending' | 'present' | 'excused' | 'absent';
export type PaymentStatus = 'pending' | 'in_review' | 'approved' | 'rejected' | 'partial';
export type HorseStatus = 'fit' | 'rest' | 'vet';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
}

export interface BankDetails {
  bank_name: string;
  account_type: string;
  account_number: string;
  holder_name: string;
  holder_rut: string;
  notification_email: string;
}

export interface ClubRules {
  cancellation_deadline_hours: number;
  charge_late_cancellation: boolean;
  charge_no_show: boolean;
  allow_makeup_on_excused: boolean;
  makeup_expiration_days: number;
  currency: 'CLP';
}

export interface Club {
  id: string;
  name: string;
  slug: string;
  location: string | null;
  phone: string | null;
  email: string | null;
  rut_tax_id: string | null;
  arenas: string[];
  bank_details: BankDetails;
  rules: ClubRules;
  subscription_plan: SubscriptionPlan;
  subscription_status: SubscriptionStatus;
  trial_ends_at: string;
  max_active_students: number;
  is_independent_teacher: boolean;
}

export interface ClubMembership {
  id: string;
  club_id: string;
  user_id: string;
  role: ClubRole;
  specialty: string | null;
  bio: string | null;
  status: 'active' | 'inactive' | 'pending';
  club?: Club;
  profile?: Profile;
}

export interface StudentRecord {
  id: string;
  club_id: string;
  user_id: string | null;
  guardian_user_id: string | null;
  full_name: string;
  email: string | null;
  phone: string | null;
  birth_date: string | null;
  level: string;
  assigned_teacher_id: string | null;
  objective: string | null;
  notes: string | null;
  status: 'active' | 'inactive';
}

export interface HorseRecord {
  id: string;
  club_id: string;
  name: string;
  photo_url: string | null;
  age: number | null;
  breed: string | null;
  recommended_level: string;
  discipline: string;
  status: HorseStatus;
  max_daily_minutes: number;
  max_daily_jumps: number;
  rest_schedule: string | null;
  observations: string | null;
}

export interface ClubPlan {
  id: string;
  club_id: string;
  name: string;
  description: string | null;
  sessions_count: number;
  price_clp: number;
  validity_days: number;
  is_trial: boolean;
  is_active: boolean;
}

export interface StudentSubscription {
  id: string;
  club_id: string;
  student_id: string;
  plan_id: string | null;
  plan_name: string;
  sessions_total: number;
  sessions_used: number;
  makeup_credits: number;
  price_clp: number;
  starts_at: string;
  expires_at: string;
  status: 'active' | 'exhausted' | 'expired' | 'pending_payment';
}

export interface LessonRecord {
  id: string;
  club_id: string;
  teacher_id: string;
  arena: string;
  discipline: string;
  start_at: string;
  end_at: string;
  is_group: boolean;
  max_capacity: number;
  recurrence_group_id: string | null;
  status: LessonStatus;
  cancellation_reason: string | null;
  notes: string | null;
  teacher?: Profile;
  participants?: LessonParticipantRecord[];
}

export interface LessonParticipantRecord {
  id: string;
  club_id: string;
  lesson_id: string;
  student_id: string;
  horse_id: string | null;
  attendance: AttendanceStatus;
  session_deducted: boolean;
  is_makeup: boolean;
  student_confirmed: boolean;
  teacher_notes: string | null;
  student?: StudentRecord;
  horse?: HorseRecord;
}

export interface MakeupRequestRecord {
  id: string;
  club_id: string;
  student_id: string;
  original_lesson_id: string | null;
  requested_by: string;
  preferred_dates: string | null;
  reason: string | null;
  status: 'pending' | 'proposed' | 'scheduled' | 'rejected';
  scheduled_lesson_id: string | null;
  created_at: string;
  student?: StudentRecord;
}

export interface PaymentRecord {
  id: string;
  club_id: string;
  student_id: string;
  subscription_id: string | null;
  concept: string;
  amount_clp: number;
  paid_amount_clp: number;
  due_date: string;
  status: PaymentStatus;
  method: 'transfer' | 'cash' | 'webpay' | 'flow' | 'mercadopago';
  receipt_path: string | null;
  notes: string | null;
  created_at: string;
  student?: StudentRecord;
}

export interface AccountMovementRecord {
  id: string;
  club_id: string;
  student_id: string;
  movement_type: string;
  sessions_delta: number;
  amount_clp_delta: number;
  concept: string;
  reference_id: string | null;
  created_at: string;
}

export interface ConversationRecord {
  id: string;
  club_id: string;
  type: ConversationType;
  title: string | null;
  last_message_at: string;
  last_message_preview: string | null;
  participants?: Array<{
    user_id: string;
    last_read_at: string;
    profile?: Profile;
  }>;
  unread_count?: number;
}

export interface MessagePayload {
  status?: 'pending' | 'accepted' | 'rejected' | 'confirmed' | 'paid';
  lesson_id?: string;
  payment_id?: string;
  student_id?: string;
  student_name?: string;
  teacher_id?: string;
  horse_id?: string;
  horse_name?: string;
  start_at?: string;
  end_at?: string;
  arena?: string;
  discipline?: string;
  amount_clp?: number;
  due_date?: string;
  concept?: string;
  reason?: string;
  is_makeup?: boolean;
}

export interface MessageRecord {
  id: string;
  club_id: string;
  conversation_id: string;
  sender_id: string;
  type: MessageType;
  body: string;
  payload: MessagePayload;
  attachment_path: string | null;
  created_at: string;
  sender?: Profile;
}
