import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Horse,
  Student,
  Teacher,
  Lesson,
  PaymentInvoice,
  ClubSettings,
  ContactMessage,
  UserRole,
  SessionPackage,
  AccountMovement,
  WhatsAppReminderLog,
  AttendanceStatus,
  TeacherWorkingHours,
  RescheduleHistoryEntry,
  SubscriptionPlanId,
  SubscriptionPlan
} from '../types/equeli';
import {
  INITIAL_CLUB_SETTINGS,
  INITIAL_TEACHERS,
  INITIAL_STUDENTS,
  INITIAL_HORSES,
  INITIAL_LESSONS,
  INITIAL_INVOICES,
  INITIAL_SESSION_PACKAGES,
  INITIAL_ACCOUNT_MOVEMENTS,
  INITIAL_WHATSAPP_LOGS
} from '../mock/equeliData';

export type MainView = 'landing' | 'login' | 'app';
export type PublicPage = 'inicio' | 'centro-ecuestre' | 'funcionalidades' | 'beneficios' | 'planes' | 'faq' | 'contacto';
export type AdminTab = 'dashboard' | 'horses' | 'students' | 'teachers' | 'lessons' | 'payments' | 'reports' | 'whatsapp' | 'settings';
export type TeacherTab = 'dashboard' | 'calendar' | 'lessons' | 'students' | 'horses';

export interface TimeSlotOption {
  startTime: string; // "09:30"
  endTime: string;   // "10:15"
  available: boolean;
  reason?: string;
  conflictType?: 'teacher' | 'horse' | 'arena' | 'student' | 'outside_working_hours' | 'break';
}

export interface SlotAvailabilityResult {
  available: boolean;
  conflictReason?: string;
  conflictType?: 'teacher' | 'horse' | 'arena' | 'student' | 'outside_working_hours' | 'break';
}

export interface RescheduleLessonParams {
  lessonId: string;
  newDate: string;
  newStartTime: string;
  reason: string;
  newHorseId?: string;
  rescheduledBy?: string;
}

export interface RescheduleResult {
  success: boolean;
  message: string;
  whatsappUrl?: string;
  studentPhone?: string;
  studentName?: string;
}

interface BookLessonResult {
  success: boolean;
  message: string;
  conflictType?: 'arena' | 'teacher' | 'horse' | 'fatigue';
}

export const SUBSCRIPTION_PLANS: Record<SubscriptionPlanId, SubscriptionPlan> = {
  esencial: {
    id: 'esencial',
    name: 'Equeli Esencial',
    priceCLP: 15000,
    activeStudentsLimit: 30,
    description: 'Hasta 30 alumnos activos. Todas las funcionalidades del sistema incluidas.',
    isInitialConfig: true
  },
  plus: {
    id: 'plus',
    name: 'Equeli Plus',
    priceCLP: 30000,
    activeStudentsLimit: 100,
    description: 'Hasta 100 alumnos activos. Todas las funcionalidades del sistema incluidas.',
    isInitialConfig: true
  },
  personalizado: {
    id: 'personalizado',
    name: 'Equeli Personalizado',
    priceCLP: 0,
    activeStudentsLimit: 999,
    description: 'Capacidad personalizada para grandes centros ecuestres (+100 alumnos activos).',
    isInitialConfig: true
  }
};

interface EqueliContextType {
  // Commercial Plan & Capacity (Diferenciación exclusiva por alumnos activos)
  activeStudentsCount: number;
  inactiveStudentsCount: number;
  currentPlan: SubscriptionPlanId;
  currentPlanInfo: SubscriptionPlan;
  activeStudentsLimit: number;
  capacityPercentage: number;
  isNearCapacity: boolean;
  isAtCapacity: boolean;
  switchSubscriptionPlan: (planId: SubscriptionPlanId) => void;
  toggleStudentStatus: (studentId: string) => void;
  deactivateStudentWithAudit: (studentId: string, changedBy: string, reason?: string) => { success: boolean; message: string };
  reactivateStudentWithAudit: (studentId: string, changedBy: string) => { success: boolean; message: string };
  getStudentCommitments: (studentId: string) => {
    futureLessons: Lesson[];
    remainingSessions: number;
    debt: number;
    hasPendingCommitments: boolean;
  };
  checkCanAddActiveStudent: () => { canAdd: boolean; activeCount: number; limit: number; planName: string };

  // Navigation & Auth
  currentView: MainView;
  setCurrentView: (view: MainView) => void;
  publicPage: PublicPage;
  setPublicPage: (page: PublicPage) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  activeAdminTab: AdminTab;
  setActiveAdminTab: (tab: AdminTab) => void;
  activeTeacherTab: TeacherTab;
  setActiveTeacherTab: (tab: TeacherTab) => void;
  activeTeacher: Teacher;
  setActiveTeacher: (teacher: Teacher) => void;
  activeStudent: Student;
  setActiveStudent: (student: Student) => void;
  formatMoney: (amount: number) => string;

  // Domain data
  horses: Horse[];
  students: Student[];
  teachers: Teacher[];
  lessons: Lesson[];
  invoices: PaymentInvoice[];
  sessionPackages: SessionPackage[];
  accountMovements: AccountMovement[];
  whatsappLogs: WhatsAppReminderLog[];
  clubSettings: ClubSettings;
  contactMessages: ContactMessage[];

  // Actions
  loginAs: (role: UserRole, teacherId?: string) => void;
  logoutToLanding: () => void;
  addHorse: (horse: Omit<Horse, 'id'>) => void;
  updateHorse: (horse: Horse) => void;
  recordFarrier: (horseId: string, cost: number) => void;
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (student: Student) => void;
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;

  // Fase 2 & Calendario: Clases, Asistencia y Reagendamiento
  bookLesson: (lesson: Omit<Lesson, 'id'>) => BookLessonResult;
  recordParticipantAttendance: (
    lessonId: string,
    studentId: string,
    attendance: AttendanceStatus,
    notes?: string,
    rating?: number
  ) => { success: boolean; message: string; sessionDeducted: boolean };
  completeLesson: (lessonId: string, attendance: 'Asistió' | 'Ausente', notes: string, rating: number) => void;
  reprogramOrCancelLesson: (
    lessonId: string,
    action: 'reprogramar' | 'cancelar',
    newDate?: string,
    newStartTime?: string,
    reason?: string
  ) => { success: boolean; message: string };
  switchLessonHorse: (lessonId: string, newHorseId: string, studentId?: string) => { success: boolean; message: string };

  // Motor de Disponibilidad y Reagendamiento
  getTeacherWorkingHours: (teacherId: string) => TeacherWorkingHours;
  checkSlotAvailability: (params: {
    teacherId: string;
    date: string;
    startTime: string;
    durationMinutes: number;
    horseId?: string;
    studentId?: string;
    arena?: string;
    excludeLessonId?: string;
  }) => SlotAvailabilityResult;
  getAvailableSlotsForDate: (params: {
    teacherId: string;
    date: string;
    durationMinutes: number;
    horseId?: string;
    studentId?: string;
    arena?: string;
    excludeLessonId?: string;
  }) => TimeSlotOption[];
  rescheduleLesson: (params: RescheduleLessonParams) => RescheduleResult;

  // Fase 3: Paquetes y Pagos
  purchasePackage: (
    studentId: string,
    packageName: string,
    totalSessions: number,
    price: number,
    expirationDate: string,
    isPaidImmediate: boolean,
    paymentMethod?: string
  ) => { success: boolean; message: string; packageId: string };
  recordStudentPayment: (
    studentId: string,
    amount: number,
    method: string,
    concept: string,
    targetPackageId?: string
  ) => { success: boolean; message: string };
  addAccountAdjustment: (
    studentId: string,
    amountChange: number,
    sessionsChange: number,
    reason: string
  ) => void;
  payInvoice: (invoiceId: string, method: string) => void;
  addInvoice: (invoice: Omit<PaymentInvoice, 'id'>) => void;

  // Fase 4: WhatsApp Reminders
  logWhatsAppReminder: (log: Omit<WhatsAppReminderLog, 'id' | 'sentAt'>) => void;

  // Misc
  updateClubSettings: (settings: ClubSettings) => void;
  submitContact: (form: Omit<ContactMessage, 'id' | 'date'>) => void;
  resetDemoData: () => void;
}

const EqueliContext = createContext<EqueliContextType | undefined>(undefined);

const CURRENT_SCHEMA_VERSION = 'equeli_v2_chile';

// Check and perform auto-migration if schema is from an earlier iteration
const checkSchemaMigration = () => {
  try {
    const savedVersion = localStorage.getItem('equeli_schema_version');
    if (savedVersion !== CURRENT_SCHEMA_VERSION) {
      // Clear legacy storage to prevent schema mismatch blank-screen crashes
      const keysToClear = [
        'equeli_horses',
        'equeli_students',
        'equeli_teachers',
        'equeli_lessons',
        'equeli_invoices',
        'equeli_packages',
        'equeli_movements',
        'equeli_whatsapp_logs',
        'equeli_settings'
      ];
      keysToClear.forEach(k => localStorage.removeItem(k));
      localStorage.setItem('equeli_schema_version', CURRENT_SCHEMA_VERSION);
    }
  } catch (e) {
    console.warn('LocalStorage migration warning:', e);
  }
};

// Execute schema check immediately before state init
checkSchemaMigration();

// Helper to convert "HH:MM" to minutes of day with robust fallback
const timeToMinutes = (t: string | undefined): number => {
  if (!t || typeof t !== 'string') return 0;
  const parts = t.split(':');
  const h = Number(parts[0]) || 0;
  const m = Number(parts[1]) || 0;
  return h * 60 + m;
};

// Helper to convert minutes of day to "HH:MM" with robust fallback
const minutesToTime = (mins: number): string => {
  if (typeof mins !== 'number' || isNaN(mins) || mins < 0) return '00:00';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};

export const EqueliProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<MainView>(() => {
    return (localStorage.getItem('equeli_view') as MainView) || 'landing';
  });

  const [userRole, setUserRole] = useState<UserRole>(() => {
    return (localStorage.getItem('equeli_role') as UserRole) || 'admin';
  });

  const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>('dashboard');
  const [activeTeacherTab, setActiveTeacherTab] = useState<TeacherTab>('dashboard');

  const [publicPage, setPublicPageState] = useState<PublicPage>('inicio');

  const setPublicPage = (page: PublicPage) => {
    setPublicPageState(page);
    if (currentView !== 'landing') {
      setCurrentView('landing');
    }
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {}
  };

  const [horses, setHorses] = useState<Horse[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_horses');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(h => ({
            ...h,
            currentDailyMinutes: typeof h.currentDailyMinutes === 'number' ? h.currentDailyMinutes : 0,
            maxDailyMinutes: h.maxDailyMinutes || 120,
            currentDailyJumps: typeof h.currentDailyJumps === 'number' ? h.currentDailyJumps : 0,
            maxDailyJumps: h.maxDailyJumps || 40,
            ownerType: h.ownerType || 'Propio Escuela'
          }));
        }
      }
    } catch (e) {}
    return INITIAL_HORSES;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_students');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(s => ({
            ...s,
            status: s.status || 'Activo',
            financialBalanceDue: typeof s.financialBalanceDue === 'number' ? s.financialBalanceDue : 0,
            sessionBalance: typeof s.sessionBalance === 'number' ? s.sessionBalance : (s.totalClassesEnrolled || 4),
            activePlan: s.activePlan || 'Plan Semanal (4 clases)',
            monthlyFee: typeof s.monthlyFee === 'number' ? s.monthlyFee : 15000,
            guardianName: s.guardianName || s.name,
            guardianPhone: s.guardianPhone || '+56 9 6844 9779'
          }));
        }
      }
    } catch (e) {}
    return INITIAL_STUDENTS;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_teachers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(t => ({
            ...t,
            assignedArenas: Array.isArray(t.assignedArenas) && t.assignedArenas.length > 0
              ? t.assignedArenas
              : INITIAL_CLUB_SETTINGS.arenasAvailable,
            workingHours: t.workingHours || INITIAL_TEACHERS[0].workingHours,
            weeklyHours: t.weeklyHours || 24,
            status: t.status || 'Activo'
          }));
        }
      }
    } catch (e) {}
    return INITIAL_TEACHERS;
  });

  const [lessons, setLessons] = useState<Lesson[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_lessons');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(l => ({
            ...l,
            participants: Array.isArray(l.participants) && l.participants.length > 0
              ? l.participants
              : [
                  {
                    studentId: l.studentId,
                    studentName: l.studentName,
                    studentLevel: l.studentLevel || 'Iniciación',
                    horseId: l.horseId,
                    horseName: l.horseName,
                    attendance: l.attendance || 'Pendiente',
                    sessionDeducted: l.status === 'Completada',
                    notes: l.teacherNotes || ''
                  }
                ],
            arena: l.arena || INITIAL_CLUB_SETTINGS.arenasAvailable[0],
            status: l.status || 'Programada',
            durationMinutes: l.durationMinutes || 45,
            startTime: l.startTime || '10:00'
          }));
        }
      }
    } catch (e) {}
    return INITIAL_LESSONS;
  });

  const [invoices, setInvoices] = useState<PaymentInvoice[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_invoices');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(inv => ({
            ...inv,
            recipientName: inv.recipientName || 'Cliente',
            amount: typeof inv.amount === 'number' ? inv.amount : 0,
            status: inv.status || 'Pendiente'
          }));
        }
      }
    } catch (e) {
      return INITIAL_INVOICES;
    }
    return INITIAL_INVOICES;
  });

  const [sessionPackages, setSessionPackages] = useState<SessionPackage[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_packages');
      return saved ? JSON.parse(saved) : INITIAL_SESSION_PACKAGES;
    } catch (e) {
      return INITIAL_SESSION_PACKAGES;
    }
  });

  const [accountMovements, setAccountMovements] = useState<AccountMovement[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_movements');
      return saved ? JSON.parse(saved) : INITIAL_ACCOUNT_MOVEMENTS;
    } catch (e) {
      return INITIAL_ACCOUNT_MOVEMENTS;
    }
  });

  const [whatsappLogs, setWhatsappLogs] = useState<WhatsAppReminderLog[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_whatsapp_logs');
      return saved ? JSON.parse(saved) : INITIAL_WHATSAPP_LOGS;
    } catch (e) {
      return INITIAL_WHATSAPP_LOGS;
    }
  });

  const [clubSettings, setClubSettings] = useState<ClubSettings>(() => {
    try {
      const saved = localStorage.getItem('equeli_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_CLUB_SETTINGS,
          ...parsed,
          arenasAvailable: Array.isArray(parsed.arenasAvailable) && parsed.arenasAvailable.length > 0
            ? parsed.arenasAvailable
            : INITIAL_CLUB_SETTINGS.arenasAvailable,
          rules: {
            ...INITIAL_CLUB_SETTINGS.rules,
            ...(parsed.rules || {})
          }
        };
      }
    } catch (e) {}
    return INITIAL_CLUB_SETTINGS;
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    try {
      const saved = localStorage.getItem('equeli_contacts');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [activeTeacher, setActiveTeacher] = useState<Teacher>(() => {
    return teachers[0] || INITIAL_TEACHERS[0];
  });

  const [activeStudent, setActiveStudent] = useState<Student>(() => {
    return students[0] || INITIAL_STUDENTS[0];
  });

  const formatMoney = (amount: number): string => {
    const symbol = clubSettings.rules?.currencySymbol || '$';
    const num = isNaN(Number(amount)) ? 0 : Number(amount);
    return `${symbol}${Math.round(num).toLocaleString('es-CL')}`;
  };

  // Sync state to localStorage
  useEffect(() => { localStorage.setItem('equeli_view', currentView); }, [currentView]);
  useEffect(() => { localStorage.setItem('equeli_role', userRole); }, [userRole]);
  useEffect(() => { localStorage.setItem('equeli_horses', JSON.stringify(horses)); }, [horses]);
  useEffect(() => { localStorage.setItem('equeli_students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('equeli_teachers', JSON.stringify(teachers)); }, [teachers]);
  useEffect(() => { localStorage.setItem('equeli_lessons', JSON.stringify(lessons)); }, [lessons]);
  useEffect(() => { localStorage.setItem('equeli_invoices', JSON.stringify(invoices)); }, [invoices]);
  useEffect(() => { localStorage.setItem('equeli_packages', JSON.stringify(sessionPackages)); }, [sessionPackages]);
  useEffect(() => { localStorage.setItem('equeli_movements', JSON.stringify(accountMovements)); }, [accountMovements]);
  useEffect(() => { localStorage.setItem('equeli_whatsapp_logs', JSON.stringify(whatsappLogs)); }, [whatsappLogs]);
  useEffect(() => { localStorage.setItem('equeli_settings', JSON.stringify(clubSettings)); }, [clubSettings]);
  useEffect(() => { localStorage.setItem('equeli_contacts', JSON.stringify(contactMessages)); }, [contactMessages]);

  const loginAs = (role: UserRole, targetId?: string) => {
    setUserRole(role);
    if (role === 'teacher') {
      const targetTeacherId = targetId || (teachers[0] ? teachers[0].id : INITIAL_TEACHERS[0].id);
      const found = teachers.find(t => t.id === targetTeacherId) || teachers[0] || INITIAL_TEACHERS[0];
      setActiveTeacher(found);
    } else if (role === 'student') {
      const targetStudentId = targetId || (students[0] ? students[0].id : INITIAL_STUDENTS[0].id);
      const found = students.find(s => s.id === targetStudentId) || students[0] || INITIAL_STUDENTS[0];
      setActiveStudent(found);
    }
    setCurrentView('app');
  };

  const logoutToLanding = () => {
    setCurrentView('landing');
  };

  const addHorse = (newHorseData: Omit<Horse, 'id'>) => {
    const horse: Horse = {
      ...newHorseData,
      id: `h-${Date.now()}`
    };
    setHorses(prev => [horse, ...prev]);
  };

  const updateHorse = (horse: Horse) => {
    setHorses(prev => prev.map(h => h.id === horse.id ? horse : h));
  };

  const recordFarrier = (horseId: string, cost: number) => {
    const today = new Date().toISOString().split('T')[0];
    const horse = horses.find(h => h.id === horseId);
    if (!horse) return;

    setHorses(prev => prev.map(h => {
      if (h.id === horseId) {
        return {
          ...h,
          lastShoeingDate: today,
          daysToShoeing: h.farrierCycleWeeks * 7,
          farrierStatus: 'Al día'
        };
      }
      return h;
    }));

    if (horse.ownerType === 'Pensionista Privado' && horse.ownerName) {
      addInvoice({
        concept: `Servicio de Herrador Preventivo (${horse.name})`,
        recipientName: horse.ownerName,
        recipientEmail: 'propietario@email.com',
        category: 'Herrador / Veterinario',
        amount: cost,
        date: today,
        dueDate: today,
        status: 'Pendiente'
      });
    }
  };

  const addStudent = (studentData: Omit<Student, 'id'>) => {
    const student: Student = {
      ...studentData,
      id: `s-${Date.now()}`,
      status: studentData.status || 'Activo',
      sessionBalance: studentData.sessionBalance || 0,
      totalSessionsPurchased: studentData.totalSessionsPurchased || 0,
      totalSessionsUsed: studentData.totalSessionsUsed || 0,
      financialBalanceDue: studentData.financialBalanceDue || 0
    };
    setStudents(prev => [student, ...prev]);
  };

  const updateStudent = (student: Student) => {
    setStudents(prev => prev.map(s => s.id === student.id ? student : s));
  };

  // Manejo de capacidad comercial según Alumnos Activos
  const activeStudentsCount = students.filter(s => (s.status || 'Activo') === 'Activo').length;
  const inactiveStudentsCount = students.filter(s => (s.status || 'Activo') === 'Inactivo').length;
  const currentPlan: SubscriptionPlanId = clubSettings.currentPlan || 'esencial';
  const currentPlanInfo: SubscriptionPlan = SUBSCRIPTION_PLANS[currentPlan] || SUBSCRIPTION_PLANS.esencial;
  const activeStudentsLimit: number = clubSettings.customActiveStudentsLimit || currentPlanInfo.activeStudentsLimit;
  const capacityPercentage = activeStudentsLimit > 0
    ? Math.round((activeStudentsCount / activeStudentsLimit) * 100)
    : 0;
  const isNearCapacity = activeStudentsCount >= Math.floor(activeStudentsLimit * 0.8) && activeStudentsCount < activeStudentsLimit;
  const isAtCapacity = activeStudentsCount >= activeStudentsLimit;

  const switchSubscriptionPlan = (planId: SubscriptionPlanId) => {
    const plan = SUBSCRIPTION_PLANS[planId];
    setClubSettings(prev => ({
      ...prev,
      currentPlan: planId,
      customActiveStudentsLimit: plan?.activeStudentsLimit || prev.customActiveStudentsLimit || 30
    }));
  };

  const toggleStudentStatus = (studentId: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const next = (s.status || 'Activo') === 'Activo' ? 'Inactivo' : 'Activo';
        return {
          ...s,
          status: next,
          statusChangedBy: userRole === 'admin' ? 'Administrador' : activeTeacher.name,
          statusChangedAt: new Date().toISOString()
        };
      }
      return s;
    }));
  };

  const getStudentCommitments = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    const futureLessons = lessons.filter(l => {
      const isParticipant = l.studentId === studentId || l.participants?.some(p => p.studentId === studentId);
      return isParticipant && (l.status === 'Programada' || l.status === 'Reprogramada');
    });
    const remainingSessions = student?.sessionBalance || 0;
    const debt = student?.financialBalanceDue || 0;
    return {
      futureLessons,
      remainingSessions,
      debt,
      hasPendingCommitments: futureLessons.length > 0 || remainingSessions > 0 || debt > 0
    };
  };

  const deactivateStudentWithAudit = (studentId: string, changedBy: string, reason?: string) => {
    const target = students.find(s => s.id === studentId);
    if (!target) return { success: false, message: 'Alumno no encontrado.' };

    const now = new Date().toISOString();
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          status: 'Inactivo',
          statusChangedBy: changedBy,
          statusChangedAt: now,
          statusChangeReason: reason || 'Baja administrativa o receso temporal'
        };
      }
      return s;
    }));

    return {
      success: true,
      message: `${target.name} fue marcado como Inactivo por ${changedBy}. Su historial completo de clases y pagos está protegido y se liberó 1 cupo activo.`
    };
  };

  const reactivateStudentWithAudit = (studentId: string, changedBy: string) => {
    const target = students.find(s => s.id === studentId);
    if (!target) return { success: false, message: 'Alumno no encontrado.' };

    if (activeStudentsCount >= activeStudentsLimit) {
      return {
        success: false,
        message: `No es posible reactivar: alcanzaste el límite de ${activeStudentsLimit} alumnos activos de ${currentPlanInfo.name}. Amplía a Equeli Plus para continuar.`
      };
    }

    const now = new Date().toISOString();
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          status: 'Activo',
          statusChangedBy: changedBy,
          statusChangedAt: now,
          statusChangeReason: 'Reactivación de matrícula'
        };
      }
      return s;
    }));

    return {
      success: true,
      message: `${target.name} reactivado con éxito como alumno activo por ${changedBy}.`
    };
  };

  const checkCanAddActiveStudent = () => {
    return {
      canAdd: activeStudentsCount < activeStudentsLimit,
      activeCount: activeStudentsCount,
      limit: activeStudentsLimit,
      planName: currentPlanInfo.name
    };
  };

  const addTeacher = (teacherData: Omit<Teacher, 'id'>) => {
    const teacher: Teacher = {
      ...teacherData,
      id: `t-${Date.now()}`
    };
    setTeachers(prev => [teacher, ...prev]);
  };

  // -------------------------------------------------------------
  // FASE 2: GESTIÓN INTELIGENTE DE CLASES Y ASISTENCIAS
  // -------------------------------------------------------------
  const bookLesson = (lessonData: Omit<Lesson, 'id'>): BookLessonResult => {
    const newStart = timeToMinutes(lessonData.startTime);
    const newEnd = newStart + lessonData.durationMinutes;

    // Check all participants or single student/horse
    const participants = lessonData.participants && lessonData.participants.length > 0
      ? lessonData.participants
      : [
          {
            studentId: lessonData.studentId,
            studentName: lessonData.studentName,
            studentLevel: lessonData.studentLevel,
            horseId: lessonData.horseId,
            horseName: lessonData.horseName,
            attendance: 'Pendiente' as AttendanceStatus,
            sessionDeducted: false,
            notes: '',
            rating: 5,
            jumpsCount: lessonData.estimatedJumps || 0
          }
        ];

    // 1. Conflict Check: Teacher overlap
    const teacherConflict = lessons.find(l => {
      if (l.date !== lessonData.date || l.status === 'Cancelada') return false;
      if (l.teacherId !== lessonData.teacherId) return false;
      const lStart = timeToMinutes(l.startTime);
      const lEnd = lStart + l.durationMinutes;
      return Math.max(newStart, lStart) < Math.min(newEnd, lEnd);
    });

    if (teacherConflict) {
      return {
        success: false,
        conflictType: 'teacher',
        message: `¡Conflicto de Profesor! ${lessonData.teacherName} ya tiene una clase programada (${teacherConflict.startTime} - ${teacherConflict.durationMinutes} min, ${teacherConflict.arena}) en ese mismo horario.`
      };
    }

    // 2. Conflict Check: Arena capacity / overlap (unless arena is large, max 1 single class or maxCapacity in group)
    const arenaConflict = lessons.find(l => {
      if (l.date !== lessonData.date || l.status === 'Cancelada') return false;
      if (l.arena !== lessonData.arena) return false;
      const lStart = timeToMinutes(l.startTime);
      const lEnd = lStart + l.durationMinutes;
      return Math.max(newStart, lStart) < Math.min(newEnd, lEnd);
    });

    if (arenaConflict && (!lessonData.isGroup || arenaConflict.isGroup)) {
      return {
        success: false,
        conflictType: 'arena',
        message: `¡Conflicto de Pista! La ${lessonData.arena} está ocupada a las ${arenaConflict.startTime} por otra sesión (${arenaConflict.discipline} con ${arenaConflict.teacherName}).`
      };
    }

    // 3. Conflict Check: Horse fatigue and horse overlap for every horse in session
    for (const p of participants) {
      const horse = horses.find(h => h.id === p.horseId);
      if (horse) {
        // Daily fatigue limit
        const curMins = horse.currentDailyMinutes || 0;
        const maxMins = horse.maxDailyMinutes || 120;
        if (curMins + lessonData.durationMinutes > maxMins) {
          return {
            success: false,
            conflictType: 'fatigue',
            message: `¡Límite de Fatiga! ${horse.name} tiene ${curMins}/${maxMins} min de trabajo hoy. Asignarle ${lessonData.durationMinutes} min excede su límite de bienestar animal.`
          };
        }

        // Direct overlap on same horse
        const horseOverlap = lessons.find(l => {
          if (l.date !== lessonData.date || l.status === 'Cancelada') return false;
          const lStart = timeToMinutes(l.startTime);
          const lEnd = lStart + l.durationMinutes;
          const timeOverlaps = Math.max(newStart, lStart) < Math.min(newEnd, lEnd);
          if (!timeOverlaps) return false;

          if (l.horseId === p.horseId) return true;
          if (l.participants && l.participants.some(lp => lp.horseId === p.horseId)) return true;
          return false;
        });

        if (horseOverlap) {
          return {
            success: false,
            conflictType: 'horse',
            message: `¡Conflicto de Caballo! ${horse.name} ya está asignado a otra clase entre ${horseOverlap.startTime} y ${lessonData.date}.`
          };
        }
      }
    }

    // Prepare complete lesson object
    const lesson: Lesson = {
      ...lessonData,
      id: `l-${Date.now()}`,
      participants
    };

    setLessons(prev => [lesson, ...prev]);

    // Increment minutes & jumps on assigned horses
    setHorses(prev => prev.map(h => {
      const isAssigned = participants.some(p => p.horseId === h.id);
      if (isAssigned) {
        return {
          ...h,
          currentDailyMinutes: (h.currentDailyMinutes || 0) + lessonData.durationMinutes,
          currentDailyJumps: (h.currentDailyJumps || 0) + (lessonData.estimatedJumps || 0)
        };
      }
      return h;
    }));

    return {
      success: true,
      message: `Clase agendada exitosamente en ${lessonData.arena} (${participants.length} alumno(s) asignados).`
    };
  };

  // IDEMPOTENT ATTENDANCE & AUTOMATIC SESSION DEDUCTION
  const recordParticipantAttendance = (
    lessonId: string,
    studentId: string,
    attendance: AttendanceStatus,
    notes?: string,
    rating: number = 5
  ) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return { success: false, message: 'Clase no encontrada', sessionDeducted: false };

    const participant = lesson.participants?.find(p => p.studentId === studentId) ||
      (lesson.studentId === studentId ? {
        studentId: lesson.studentId,
        studentName: lesson.studentName,
        studentLevel: lesson.studentLevel,
        horseId: lesson.horseId,
        horseName: lesson.horseName,
        attendance: 'Pendiente' as AttendanceStatus,
        sessionDeducted: false
      } : null);

    if (!participant) {
      return { success: false, message: 'Alumno no encontrado en esta sesión', sessionDeducted: false };
    }

    const rules = clubSettings.rules || INITIAL_CLUB_SETTINGS.rules!;
    let shouldDeduct = false;

    // Regla de deducción:
    // 1. Si ya se descontó previamente -> NUNCA descontar 2 veces (Idempotencia estricta)
    if (!participant.sessionDeducted) {
      if (attendance === 'Asistió') {
        shouldDeduct = true;
      } else if (attendance === 'AusenteInjustificado' && rules.chargeNoShow) {
        shouldDeduct = true; // Inasistencia injustificada consume bono según regla del centro
      } else if (attendance === 'AusenteJustificado') {
        shouldDeduct = false; // Justificada no descuenta
      }
    }

    const today = new Date().toISOString().split('T')[0];
    const student = students.find(s => s.id === studentId);
    let deductionMessage = 'Asistencia registrada.';

    if (shouldDeduct && student) {
      // Find active package with available sessions
      const activePackage = sessionPackages.find(
        pkg => pkg.studentId === studentId && pkg.status === 'Activo' && pkg.remainingSessions > 0
      ) || sessionPackages.find(
        pkg => pkg.studentId === studentId && pkg.remainingSessions > 0
      );

      let pkgId = activePackage?.id;

      if (activePackage) {
        // Deduct from package
        setSessionPackages(prev => prev.map(pkg => {
          if (pkg.id === activePackage.id) {
            const newRemaining = pkg.remainingSessions - 1;
            const newUsed = pkg.usedSessions + 1;
            return {
              ...pkg,
              usedSessions: newUsed,
              remainingSessions: newRemaining,
              status: newRemaining === 0 ? 'Agotado' : pkg.status
            };
          }
          return pkg;
        }));
      }

      // Update student profile
      const newBal = Math.max(0, (student.sessionBalance || 0) - 1);
      setStudents(prev => prev.map(s => {
        if (s.id === studentId) {
          return {
            ...s,
            sessionBalance: newBal,
            classesCompletedThisMonth: s.classesCompletedThisMonth + 1,
            totalSessionsUsed: (s.totalSessionsUsed || 0) + 1
          };
        }
        return s;
      }));

      // Create ledger movement
      const movement: AccountMovement = {
        id: `mov-${Date.now()}`,
        studentId,
        studentName: student.name,
        date: today,
        type: 'ConsumoSesion',
        amount: 0,
        sessionsChange: -1,
        concept: `Sesión de ${lesson.discipline} (${attendance}) · Caballo: ${participant.horseName}`,
        referenceId: lesson.id,
        auditNotes: notes ? `Evaluación: ${notes}` : `Calificación: ${rating} estrellas`,
        remainingSessionsAfter: newBal
      };

      setAccountMovements(prev => [movement, ...prev]);
      deductionMessage = `Asistencia registrada y 1 sesión descontada del bono (${activePackage ? activePackage.packageName : 'Sin paquete activo, saldo restante: ' + newBal}).`;
    }

    // Update lesson participant state
    setLessons(prev => prev.map(l => {
      if (l.id === lessonId) {
        const updatedParticipants = (l.participants || []).map(p => {
          if (p.studentId === studentId) {
            return {
              ...p,
              attendance,
              sessionDeducted: participant.sessionDeducted || shouldDeduct,
              notes: notes !== undefined ? notes : p.notes,
              rating: rating !== undefined ? rating : p.rating
            };
          }
          return p;
        });

        // Check if all evaluated
        const allEvaluated = updatedParticipants.every(p => p.attendance !== 'Pendiente');

        return {
          ...l,
          participants: updatedParticipants,
          status: allEvaluated ? 'Completada' : l.status,
          attendance: l.studentId === studentId ? (attendance === 'Asistió' ? 'Asistió' : 'Ausente') : l.attendance,
          teacherNotes: notes || l.teacherNotes,
          rating: rating || l.rating
        };
      }
      return l;
    }));

    return {
      success: true,
      message: deductionMessage,
      sessionDeducted: shouldDeduct
    };
  };

  const completeLesson = (lessonId: string, attendance: 'Asistió' | 'Ausente', notes: string, rating: number) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    const attStatus: AttendanceStatus = attendance === 'Asistió' ? 'Asistió' : 'AusenteInjustificado';
    if (lesson.participants && lesson.participants.length > 0) {
      lesson.participants.forEach(p => {
        recordParticipantAttendance(lessonId, p.studentId, attStatus, notes, rating);
      });
    } else {
      recordParticipantAttendance(lessonId, lesson.studentId, attStatus, notes, rating);
    }
  };

  // REPROGRAM OR CANCEL LESSON WITH AUDIT SAFETY
  const reprogramOrCancelLesson = (
    lessonId: string,
    action: 'reprogramar' | 'cancelar',
    newDate?: string,
    newStartTime?: string,
    reason?: string
  ) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return { success: false, message: 'Clase no encontrada' };

    if (action === 'cancelar') {
      setLessons(prev => prev.map(l => {
        if (l.id === lessonId) {
          return {
            ...l,
            status: 'Cancelada',
            cancellationReason: reason || 'Cancelada por el administrador',
            cancelledAt: new Date().toISOString()
          };
        }
        return l;
      }));

      // Release horse daily minutes
      setHorses(prev => prev.map(h => {
        const wasInLesson = (les: Lesson) => les.horseId === h.id || Boolean(les.participants && les.participants.some(p => p.horseId === h.id));
        if (wasInLesson(lesson)) {
          return {
            ...h,
            currentDailyMinutes: Math.max(0, (h.currentDailyMinutes || 0) - lesson.durationMinutes),
            currentDailyJumps: Math.max(0, (h.currentDailyJumps || 0) - (lesson.estimatedJumps || 0))
          };
        }
        return h;
      }));

      return { success: true, message: 'Clase cancelada exitosamente. Se liberaron los minutos del caballo.' };
    } else {
      if (!newDate || !newStartTime) return { success: false, message: 'Fecha y hora requeridas' };
      setLessons(prev => prev.map(l => {
        if (l.id === lessonId) {
          return {
            ...l,
            date: newDate,
            startTime: newStartTime,
            status: 'Reprogramada',
            cancellationReason: reason ? `Reprogramada: ${reason}` : undefined
          };
        }
        return l;
      }));
      return { success: true, message: `Clase reprogramada para ${newDate} a las ${newStartTime}.` };
    }
  };

  const switchLessonHorse = (lessonId: string, newHorseId: string, studentId?: string) => {
    const lesson = lessons.find(l => l.id === lessonId);
    const newHorse = horses.find(h => h.id === newHorseId);
    if (!lesson || !newHorse) return { success: false, message: 'No encontrado' };

    setLessons(prev => prev.map(l => {
      if (l.id === lessonId) {
        const updatedParticipants = (l.participants || []).map(p => {
          if (!studentId || p.studentId === studentId) {
            return { ...p, horseId: newHorse.id, horseName: newHorse.name };
          }
          return p;
        });
        return {
          ...l,
          horseId: newHorse.id,
          horseName: newHorse.name,
          participants: updatedParticipants
        };
      }
      return l;
    }));

    return { success: true, message: `Caballo asignado modificado por ${newHorse.name}.` };
  };

  // -------------------------------------------------------------
  // MOTOR DE DISPONIBILIDAD Y REAGENDAMIENTO DE CLASES
  // -------------------------------------------------------------
  const getTeacherWorkingHours = (teacherId: string): TeacherWorkingHours => {
    const teacher = teachers.find(t => t.id === teacherId);
    if (teacher?.workingHours) {
      return teacher.workingHours;
    }
    return {
      startHour: '08:30',
      endHour: '19:30',
      breakStart: '13:30',
      breakEnd: '15:00',
      workDays: [1, 2, 3, 4, 5, 6], // Lunes a Sábado
      slotDurationMinutes: 45
    };
  };

  const checkSlotAvailability = (params: {
    teacherId: string;
    date: string;
    startTime: string;
    durationMinutes: number;
    horseId?: string;
    studentId?: string;
    arena?: string;
    excludeLessonId?: string;
  }): SlotAvailabilityResult => {
    const teacherHours = getTeacherWorkingHours(params.teacherId);
    const teacher = teachers.find(t => t.id === params.teacherId);

    // 1. Day of week check
    const [year, month, day] = params.date.split('-').map(Number);
    const targetDate = new Date(year, month - 1, day);
    const dayOfWeek = targetDate.getDay(); // 0=Domingo, 1=Lunes... 6=Sábado

    if (!teacherHours.workDays.includes(dayOfWeek)) {
      return {
        available: false,
        conflictType: 'outside_working_hours',
        conflictReason: `El instructor ${teacher?.name || ''} no tiene jornada laboral asignada en este día de la semana.`
      };
    }

    // 2. Working hours limits
    const startMins = timeToMinutes(params.startTime);
    const endMins = startMins + params.durationMinutes;
    const workStartMins = timeToMinutes(teacherHours.startHour);
    const workEndMins = timeToMinutes(teacherHours.endHour);

    if (startMins < workStartMins || endMins > workEndMins) {
      return {
        available: false,
        conflictType: 'outside_working_hours',
        conflictReason: `Horario fuera de jornada (${params.startTime} a ${minutesToTime(endMins)}). El horario configurado es de ${teacherHours.startHour} a ${teacherHours.endHour}.`
      };
    }

    // 3. Break / lunch interval
    if (teacherHours.breakStart && teacherHours.breakEnd) {
      const breakStartMins = timeToMinutes(teacherHours.breakStart);
      const breakEndMins = timeToMinutes(teacherHours.breakEnd);
      if (Math.max(startMins, breakStartMins) < Math.min(endMins, breakEndMins)) {
        return {
          available: false,
          conflictType: 'break',
          conflictReason: `Coincide con el receso/almuerzo del instructor (${teacherHours.breakStart} a ${teacherHours.breakEnd}).`
        };
      }
    }

    // 4. Teacher overlap with another active lesson
    const teacherConflict = lessons.find(l => {
      if (l.date !== params.date || l.status === 'Cancelada') return false;
      if (params.excludeLessonId && l.id === params.excludeLessonId) return false;
      if (l.teacherId !== params.teacherId && l.teacherName !== teacher?.name) return false;

      const lStart = timeToMinutes(l.startTime);
      const lEnd = lStart + l.durationMinutes;
      return Math.max(startMins, lStart) < Math.min(endMins, lEnd);
    });

    if (teacherConflict) {
      return {
        available: false,
        conflictType: 'teacher',
        conflictReason: `El instructor ya tiene la clase de ${teacherConflict.discipline} con ${teacherConflict.studentName} asignada a las ${teacherConflict.startTime} (${teacherConflict.durationMinutes} min).`
      };
    }

    // 5. Horse conflict
    if (params.horseId) {
      const horse = horses.find(h => h.id === params.horseId);
      if (horse) {
        if (horse.status === 'Enfermería') {
          return {
            available: false,
            conflictType: 'horse',
            conflictReason: `El caballo ${horse.name} se encuentra en enfermería/reposo médico.`
          };
        }
        if (horse.status === 'Descanso') {
          return {
            available: false,
            conflictType: 'horse',
            conflictReason: `El caballo ${horse.name} se encuentra en descanso programado.`
          };
        }

        // Direct overlap on horse
        const horseConflict = lessons.find(l => {
          if (l.date !== params.date || l.status === 'Cancelada') return false;
          if (params.excludeLessonId && l.id === params.excludeLessonId) return false;

          const lStart = timeToMinutes(l.startTime);
          const lEnd = lStart + l.durationMinutes;
          const timeOverlaps = Math.max(startMins, lStart) < Math.min(endMins, lEnd);
          if (!timeOverlaps) return false;

          if (l.horseId === params.horseId) return true;
          if (l.participants && l.participants.some(p => p.horseId === params.horseId)) return true;
          return false;
        });

        if (horseConflict) {
          return {
            available: false,
            conflictType: 'horse',
            conflictReason: `El caballo ${horse.name} ya está asignado a otra clase entre ${horseConflict.startTime} y ${minutesToTime(timeToMinutes(horseConflict.startTime) + horseConflict.durationMinutes)}.`
          };
        }
      }
    }

    // 6. Student conflict (if studentId given)
    if (params.studentId) {
      const studentConflict = lessons.find(l => {
        if (l.date !== params.date || l.status === 'Cancelada') return false;
        if (params.excludeLessonId && l.id === params.excludeLessonId) return false;

        const isStudent = l.studentId === params.studentId || Boolean(l.participants && l.participants.some(p => p.studentId === params.studentId));
        if (!isStudent) return false;

        const lStart = timeToMinutes(l.startTime);
        const lEnd = lStart + l.durationMinutes;
        return Math.max(startMins, lStart) < Math.min(endMins, lEnd);
      });

      if (studentConflict) {
        return {
          available: false,
          conflictType: 'student',
          conflictReason: `El alumno ya tiene otra sesión agendada a las ${studentConflict.startTime}.`
        };
      }
    }

    // 7. Arena conflict (if arena given)
    if (params.arena) {
      const arenaConflict = lessons.find(l => {
        if (l.date !== params.date || l.status === 'Cancelada') return false;
        if (params.excludeLessonId && l.id === params.excludeLessonId) return false;
        if (l.arena !== params.arena) return false;

        const lStart = timeToMinutes(l.startTime);
        const lEnd = lStart + l.durationMinutes;
        return Math.max(startMins, lStart) < Math.min(endMins, lEnd);
      });

      if (arenaConflict) {
        return {
          available: false,
          conflictType: 'arena',
          conflictReason: `La pista (${params.arena}) ya está reservada a las ${arenaConflict.startTime}.`
        };
      }
    }

    return { available: true };
  };

  const getAvailableSlotsForDate = (params: {
    teacherId: string;
    date: string;
    durationMinutes: number;
    horseId?: string;
    studentId?: string;
    arena?: string;
    excludeLessonId?: string;
  }): TimeSlotOption[] => {
    const hours = getTeacherWorkingHours(params.teacherId);
    const startMins = timeToMinutes(hours.startHour);
    const endMins = timeToMinutes(hours.endHour);
    const step = 30; // standard 30-min scheduling grid step

    const slots: TimeSlotOption[] = [];

    for (let current = startMins; current + params.durationMinutes <= endMins; current += step) {
      const slotStartTime = minutesToTime(current);
      const slotEndTime = minutesToTime(current + params.durationMinutes);

      const check = checkSlotAvailability({
        teacherId: params.teacherId,
        date: params.date,
        startTime: slotStartTime,
        durationMinutes: params.durationMinutes,
        horseId: params.horseId,
        studentId: params.studentId,
        arena: params.arena,
        excludeLessonId: params.excludeLessonId
      });

      slots.push({
        startTime: slotStartTime,
        endTime: slotEndTime,
        available: check.available,
        reason: check.conflictReason,
        conflictType: check.conflictType
      });
    }

    return slots;
  };

  const rescheduleLesson = (params: RescheduleLessonParams): RescheduleResult => {
    const lesson = lessons.find(l => l.id === params.lessonId);
    if (!lesson) {
      return { success: false, message: 'La clase que intentas reagendar no existe.' };
    }

    const targetHorseId = params.newHorseId || lesson.horseId;
    const targetHorse = horses.find(h => h.id === targetHorseId);

    // Validate backend availability
    const check = checkSlotAvailability({
      teacherId: lesson.teacherId,
      date: params.newDate,
      startTime: params.newStartTime,
      durationMinutes: lesson.durationMinutes,
      horseId: targetHorseId,
      studentId: lesson.studentId,
      arena: lesson.arena,
      excludeLessonId: lesson.id
    });

    if (!check.available) {
      return {
        success: false,
        message: `No se puede reagendar: ${check.conflictReason}`
      };
    }

    const performer = params.rescheduledBy || (userRole === 'admin' ? 'Administración' : activeTeacher.name);

    const historyEntry: RescheduleHistoryEntry = {
      id: `resh-${Date.now()}`,
      previousDate: lesson.date,
      previousStartTime: lesson.startTime,
      newDate: params.newDate,
      newStartTime: params.newStartTime,
      rescheduledBy: performer,
      rescheduledAt: new Date().toISOString(),
      reason: params.reason || 'Reagendamiento solicitado',
      previousHorseName: lesson.horseName,
      newHorseName: targetHorse?.name || lesson.horseName
    };

    // Update lesson WITHOUT duplicating, WITHOUT modifying package session balances, WITHOUT marking attendance
    setLessons(prev => prev.map(l => {
      if (l.id === params.lessonId) {
        const updatedParticipants = (l.participants || []).map(p => {
          if (params.newHorseId && targetHorse) {
            return {
              ...p,
              horseId: targetHorse.id,
              horseName: targetHorse.name
            };
          }
          return p;
        });

        return {
          ...l,
          date: params.newDate,
          startTime: params.newStartTime,
          status: 'Reprogramada',
          horseId: targetHorse?.id || l.horseId,
          horseName: targetHorse?.name || l.horseName,
          participants: updatedParticipants,
          rescheduleHistory: [historyEntry, ...(l.rescheduleHistory || [])]
        };
      }
      return l;
    }));

    // Generate real WhatsApp reminder URL
    const student = students.find(s => s.id === lesson.studentId);
    const phone = student?.guardianPhone || '';
    const cleanPhone = phone.replace(/[^\d+]/g, '').replace(/^\+/, '');

    const [y, m, d] = params.newDate.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    const formattedDate = dateObj.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });

    const msg = `Hola ${student?.guardianName || student?.name || ''}, te confirmamos desde *${clubSettings.clubName}* que la clase de equitación de *${lesson.studentName}* ha sido reagendada:\n\n📅 *Nueva Fecha:* ${formattedDate}\n⏰ *Nuevo Horario:* ${params.newStartTime} (${lesson.durationMinutes} min)\n🐎 *Caballo:* ${targetHorse?.name || lesson.horseName}\n🎓 *Instructor:* ${lesson.teacherName}\n📝 *Motivo:* ${params.reason}\n\n¡Los esperamos en pista! Cualquier duda estamos a tu disposición.`;

    const whatsappUrl = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}` : undefined;

    return {
      success: true,
      message: `Clase de ${lesson.studentName} reagendada con éxito para el ${params.newDate} a las ${params.newStartTime}.`,
      whatsappUrl,
      studentPhone: phone,
      studentName: lesson.studentName
    };
  };

  // -------------------------------------------------------------
  // FASE 3: PAQUETES DE SESIONES, ESTADO DE CUENTA & PAGOS
  // -------------------------------------------------------------
  const purchasePackage = (
    studentId: string,
    packageName: string,
    totalSessions: number,
    price: number,
    expirationDate: string,
    isPaidImmediate: boolean,
    paymentMethod: string = 'Transferencia Bancaria'
  ) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return { success: false, message: 'Alumno no encontrado', packageId: '' };

    const today = new Date().toISOString().split('T')[0];
    const pkgId = `pkg-${Date.now()}`;

    const newPackage: SessionPackage = {
      id: pkgId,
      studentId,
      studentName: student.name,
      packageName,
      totalSessions,
      usedSessions: 0,
      remainingSessions: totalSessions,
      price,
      paidAmount: isPaidImmediate ? price : 0,
      balanceDue: isPaidImmediate ? 0 : price,
      purchaseDate: today,
      expirationDate,
      status: isPaidImmediate ? 'Activo' : 'PendientePago'
    };

    setSessionPackages(prev => [newPackage, ...prev]);

    // Ledger Movement 1: Debt creation
    const movDebt: AccountMovement = {
      id: `mov-${Date.now()}-1`,
      studentId,
      studentName: student.name,
      date: today,
      type: 'CompraPaquete',
      amount: price,
      sessionsChange: totalSessions,
      concept: `Alta de ${packageName} (${totalSessions} sesiones)`,
      referenceId: pkgId,
      balanceAfter: (student.financialBalanceDue || 0) + (isPaidImmediate ? 0 : price),
      remainingSessionsAfter: (student.sessionBalance || 0) + totalSessions
    };

    const newMovements = [movDebt];

    // Ledger Movement 2: If paid immediately
    if (isPaidImmediate) {
      newMovements.push({
        id: `mov-${Date.now()}-2`,
        studentId,
        studentName: student.name,
        date: today,
        type: 'PagoRecibido',
        amount: -price,
        sessionsChange: 0,
        concept: `Pago Inmediato · ${paymentMethod}`,
        referenceId: pkgId,
        balanceAfter: student.financialBalanceDue || 0,
        remainingSessionsAfter: (student.sessionBalance || 0) + totalSessions
      });

      // Also create paid invoice
      addInvoice({
        concept: `${packageName} · ${student.name}`,
        recipientName: `${student.guardianName} (${student.name})`,
        recipientEmail: student.email,
        category: 'Clases Equitación',
        amount: price,
        date: today,
        dueDate: today,
        status: 'Pagado',
        paymentMethod,
        paidAt: `${today} 12:00`,
        studentId
      });
    } else {
      // Create pending invoice
      addInvoice({
        concept: `${packageName} · ${student.name}`,
        recipientName: `${student.guardianName} (${student.name})`,
        recipientEmail: student.email,
        category: 'Clases Equitación',
        amount: price,
        date: today,
        dueDate: expirationDate,
        status: 'Pendiente',
        studentId
      });
    }

    setAccountMovements(prev => [...newMovements, ...prev]);

    // Update student balances
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          sessionBalance: (s.sessionBalance || 0) + totalSessions,
          totalSessionsPurchased: (s.totalSessionsPurchased || 0) + totalSessions,
          financialBalanceDue: (s.financialBalanceDue || 0) + (isPaidImmediate ? 0 : price),
          paymentStatus: isPaidImmediate ? (s.financialBalanceDue ? 'Pendiente' : 'Al día') : 'Pendiente'
        };
      }
      return s;
    }));

    return {
      success: true,
      message: `Paquete "${packageName}" asignado correctamente con ${totalSessions} sesiones.`,
      packageId: pkgId
    };
  };

  const recordStudentPayment = (
    studentId: string,
    amount: number,
    method: string,
    concept: string,
    targetPackageId?: string
  ) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return { success: false, message: 'Alumno no encontrado' };

    const today = new Date().toISOString().split('T')[0];
    const newDebt = Math.max(0, (student.financialBalanceDue || 0) - amount);

    // Amortize target package or oldest package with balanceDue
    setSessionPackages(prev => prev.map(pkg => {
      if (pkg.studentId === studentId && (targetPackageId ? pkg.id === targetPackageId : pkg.balanceDue > 0)) {
        const amortize = Math.min(pkg.balanceDue, amount);
        const newPaid = pkg.paidAmount + amortize;
        const newDue = Math.max(0, pkg.balanceDue - amortize);
        return {
          ...pkg,
          paidAmount: newPaid,
          balanceDue: newDue,
          status: newDue === 0 ? (pkg.remainingSessions > 0 ? 'Activo' : 'Agotado') : pkg.status
        };
      }
      return pkg;
    }));

    // Update pending invoices for this student if amount matches
    setInvoices(prev => prev.map(inv => {
      if (inv.studentId === studentId && inv.status === 'Pendiente' && inv.amount <= amount) {
        return {
          ...inv,
          status: 'Pagado',
          paymentMethod: method,
          paidAt: `${today} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
        };
      }
      return inv;
    }));

    // Add ledger movement
    const movement: AccountMovement = {
      id: `mov-${Date.now()}`,
      studentId,
      studentName: student.name,
      date: today,
      type: 'PagoRecibido',
      amount: -amount,
      sessionsChange: 0,
      concept: concept || `Pago recibido · ${method}`,
      balanceAfter: newDebt,
      remainingSessionsAfter: student.sessionBalance || 0
    };

    setAccountMovements(prev => [movement, ...prev]);

    // Update student debt
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          financialBalanceDue: newDebt,
          paymentStatus: newDebt === 0 ? 'Al día' : 'Pendiente'
        };
      }
      return s;
    }));

    return {
      success: true,
      message: `Pago de €${amount} acreditado correctamente. Nuevo saldo deudor: €${newDebt}.`
    };
  };

  const addAccountAdjustment = (
    studentId: string,
    amountChange: number,
    sessionsChange: number,
    reason: string
  ) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const today = new Date().toISOString().split('T')[0];
    const newDebt = Math.max(0, (student.financialBalanceDue || 0) + amountChange);
    const newSessions = Math.max(0, (student.sessionBalance || 0) + sessionsChange);

    const movement: AccountMovement = {
      id: `mov-${Date.now()}`,
      studentId,
      studentName: student.name,
      date: today,
      type: 'AjusteManual',
      amount: amountChange,
      sessionsChange,
      concept: `Ajuste Administrativo: ${reason}`,
      balanceAfter: newDebt,
      remainingSessionsAfter: newSessions
    };

    setAccountMovements(prev => [movement, ...prev]);

    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          financialBalanceDue: newDebt,
          sessionBalance: newSessions,
          paymentStatus: newDebt === 0 ? 'Al día' : 'Pendiente'
        };
      }
      return s;
    }));
  };

  const payInvoice = (invoiceId: string, method: string) => {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const inv = invoices.find(i => i.id === invoiceId);

    setInvoices(prev => prev.map(i => {
      if (i.id === invoiceId) {
        return {
          ...i,
          status: 'Pagado',
          paymentMethod: method,
          paidAt: now
        };
      }
      return i;
    }));

    // If invoice had studentId, reconcile in ledger
    if (inv && inv.studentId) {
      recordStudentPayment(inv.studentId, inv.amount, method, `Cobro Recibo ${inv.id} (${inv.concept})`);
    }
  };

  const addInvoice = (invoiceData: Omit<PaymentInvoice, 'id'>) => {
    const invoice: PaymentInvoice = {
      ...invoiceData,
      id: `inv-${Date.now()}`
    };
    setInvoices(prev => [invoice, ...prev]);
  };

  // -------------------------------------------------------------
  // FASE 4: RECORDATORIOS DE WHATSAPP
  // -------------------------------------------------------------
  const logWhatsAppReminder = (logData: Omit<WhatsAppReminderLog, 'id' | 'sentAt'>) => {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const log: WhatsAppReminderLog = {
      ...logData,
      id: `wlog-${Date.now()}`,
      sentAt: now
    };
    setWhatsappLogs(prev => [log, ...prev]);
  };

  const updateClubSettings = (settings: ClubSettings) => {
    setClubSettings(settings);
  };

  const submitContact = (form: Omit<ContactMessage, 'id' | 'date'>) => {
    const msg: ContactMessage = {
      ...form,
      id: `msg-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setContactMessages(prev => [msg, ...prev]);
  };

  const resetDemoData = () => {
    setHorses(INITIAL_HORSES);
    setStudents(INITIAL_STUDENTS);
    setTeachers(INITIAL_TEACHERS);
    setLessons(INITIAL_LESSONS);
    setInvoices(INITIAL_INVOICES);
    setSessionPackages(INITIAL_SESSION_PACKAGES);
    setAccountMovements(INITIAL_ACCOUNT_MOVEMENTS);
    setWhatsappLogs(INITIAL_WHATSAPP_LOGS);
    setClubSettings(INITIAL_CLUB_SETTINGS);
    setContactMessages([]);
    localStorage.clear();
  };

  return (
    <EqueliContext.Provider
      value={{
        currentView,
        setCurrentView,
        publicPage,
        setPublicPage,
        userRole,
        setUserRole,
        activeAdminTab,
        setActiveAdminTab,
        activeTeacherTab,
        setActiveTeacherTab,
        activeTeacher,
        setActiveTeacher,
        activeStudent,
        setActiveStudent,
        formatMoney,
        // Planes y capacidad comercial
        activeStudentsCount,
        inactiveStudentsCount,
        currentPlan,
        currentPlanInfo,
        activeStudentsLimit,
        capacityPercentage,
        isNearCapacity,
        isAtCapacity,
        switchSubscriptionPlan,
        toggleStudentStatus,
        deactivateStudentWithAudit,
        reactivateStudentWithAudit,
        getStudentCommitments,
        checkCanAddActiveStudent,
        horses,
        students,
        teachers,
        lessons,
        invoices,
        sessionPackages,
        accountMovements,
        whatsappLogs,
        clubSettings,
        contactMessages,
        loginAs,
        logoutToLanding,
        addHorse,
        updateHorse,
        recordFarrier,
        addStudent,
        updateStudent,
        addTeacher,
        bookLesson,
        recordParticipantAttendance,
        completeLesson,
        reprogramOrCancelLesson,
        switchLessonHorse,
        getTeacherWorkingHours,
        checkSlotAvailability,
        getAvailableSlotsForDate,
        rescheduleLesson,
        purchasePackage,
        recordStudentPayment,
        addAccountAdjustment,
        payInvoice,
        addInvoice,
        logWhatsAppReminder,
        updateClubSettings,
        submitContact,
        resetDemoData
      }}
    >
      {children}
    </EqueliContext.Provider>
  );
};

export const useEqueli = () => {
  const context = useContext(EqueliContext);
  if (!context) {
    throw new Error('useEqueli must be used within an EqueliProvider');
  }
  return context;
};
