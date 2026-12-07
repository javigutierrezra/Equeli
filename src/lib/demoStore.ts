import {
  DEMO_CLUB,
  DEMO_CONVERSATIONS,
  DEMO_HORSES,
  DEMO_LESSONS,
  DEMO_MAKEUPS,
  DEMO_MESSAGES,
  DEMO_PAYMENTS,
  DEMO_PLANS,
  DEMO_STUDENTS,
  DEMO_SUBSCRIPTIONS,
} from './demoData';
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

export interface DemoState {
  club: typeof DEMO_CLUB;
  students: StudentRecord[];
  horses: HorseRecord[];
  plans: ClubPlan[];
  subscriptions: StudentSubscription[];
  lessons: LessonRecord[];
  payments: PaymentRecord[];
  makeups: MakeupRequestRecord[];
  conversations: ConversationRecord[];
  messages: Record<string, MessageRecord[]>;
}

const STORAGE_KEY = 'equeli_isolated_demo_v2';

export function createFreshDemoState(): DemoState {
  return JSON.parse(
    JSON.stringify({
      club: DEMO_CLUB,
      students: DEMO_STUDENTS,
      horses: DEMO_HORSES,
      plans: DEMO_PLANS,
      subscriptions: DEMO_SUBSCRIPTIONS,
      lessons: DEMO_LESSONS,
      payments: DEMO_PAYMENTS,
      makeups: DEMO_MAKEUPS,
      conversations: DEMO_CONVERSATIONS,
      messages: DEMO_MESSAGES,
    })
  );
}

export function loadDemoState(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createFreshDemoState();
    return JSON.parse(raw) as DemoState;
  } catch {
    return createFreshDemoState();
  }
}

export function saveDemoState(state: DemoState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function resetDemoState(): DemoState {
  const fresh = createFreshDemoState();
  saveDemoState(fresh);
  return fresh;
}
