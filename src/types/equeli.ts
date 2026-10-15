export type UserRole = 'admin' | 'teacher' | 'student';

export type Discipline = 'Salto' | 'Doma Clásica' | 'Iniciación' | 'Polo' | 'Volteo' | 'Paseo';

export type RiderLevel = 'Iniciación' | 'Intermedio' | 'Avanzado' | 'Competición';

export type HorseDiscipline = 'Salto' | 'Doma Clásica' | 'Escuela' | 'Polo' | 'Paseo';

export type AttendanceStatus = 'Pendiente' | 'Asistió' | 'AusenteJustificado' | 'AusenteInjustificado';

export type LessonStatus = 'Programada' | 'En curso' | 'Completada' | 'Cancelada' | 'Reprogramada';

export interface Horse {
  id: string;
  name: string;
  breed: string;
  birthYear: number;
  gender: 'Castrado' | 'Yegua' | 'Padrillo';
  color: string;
  discipline: HorseDiscipline;
  stallNumber: string; // ej: "BOX-01"
  ownerType: 'Propio Escuela' | 'Pensionista Privado';
  ownerName?: string;
  ownerPhone?: string;
  monthlyBoardingFee: number;
  maxDailyMinutes: number;
  currentDailyMinutes: number;
  maxDailyJumps: number;
  currentDailyJumps: number;
  farrierCycleWeeks: number;
  lastShoeingDate: string;
  daysToShoeing: number;
  farrierStatus: 'Al día' | 'Próximo' | 'Vencido';
  photoUrl: string;
  status: 'Apto' | 'Enfermería' | 'Descanso';
  specialDiet: string;
}

export interface Student {
  id: string;
  name: string;
  age: number;
  level: RiderLevel;
  guardianName: string;
  guardianPhone: string;
  email: string;
  enrollmentDate: string;
  activePlan: 'Plan Semanal (4 clases)' | 'Plan Intensivo (8 clases)' | 'Plan Competición (12 clases)';
  monthlyFee: number;
  paymentStatus: 'Al día' | 'Pendiente' | 'Vencido';
  status?: 'Activo' | 'Inactivo';
  administrativeNotes?: string;
  classesCompletedThisMonth: number;
  totalClassesEnrolled: number;
  currentObjective?: string;
  assignedTeacherId: string;
  photoUrl: string;
  sessionBalance?: number;
  totalSessionsPurchased?: number;
  totalSessionsUsed?: number;
  financialBalanceDue?: number;
  statusChangedBy?: string;
  statusChangedAt?: string;
  statusChangeReason?: string;
}

export interface TeacherWorkingHours {
  startHour: string; // "08:30"
  endHour: string;   // "19:30"
  breakStart?: string; // "13:30"
  breakEnd?: string;   // "15:00"
  workDays: number[]; // 1=Lunes, 2=Martes... 6=Sábado, 0=Domingo
  slotDurationMinutes: number; // 45
}

export interface Teacher {
  id: string;
  name: string;
  specialty: 'Salto de Obstáculos' | 'Doma Clásica / Asiento' | 'Iniciación Infantil & Ponys' | 'Polo & Galope';
  phone: string;
  email: string;
  avatarUrl: string;
  assignedArenas: string[];
  totalStudentsActive: number;
  weeklyHours: number;
  status: 'Activo' | 'Vacaciones';
  bio: string;
  workingHours?: TeacherWorkingHours;
}

export interface LessonParticipant {
  studentId: string;
  studentName: string;
  studentLevel: RiderLevel;
  horseId: string;
  horseName: string;
  attendance: AttendanceStatus;
  sessionDeducted: boolean; // Control estricto de idempotencia
  packageId?: string;
  notes?: string;
  rating?: number; // 1-5 estrellas
  jumpsCount?: number;
}

export interface RescheduleHistoryEntry {
  id: string;
  previousDate: string;
  previousStartTime: string;
  newDate: string;
  newStartTime: string;
  rescheduledBy: string; // ej: "Profa. Lucía Morales" o "Administrador"
  rescheduledAt: string; // ISO datetime
  reason: string;
  previousHorseName?: string;
  newHorseName?: string;
}

export interface Lesson {
  id: string;
  date: string;
  startTime: string; // "10:00"
  durationMinutes: number; // 45
  teacherId: string;
  teacherName: string;
  studentId: string; // Para compatibilidad individual
  studentName: string;
  studentLevel: RiderLevel;
  horseId: string;
  horseName: string;
  arena: string;
  discipline: Discipline;
  status: LessonStatus;
  attendance?: 'Asistió' | 'Ausente' | 'Pendiente';
  teacherNotes?: string;
  rating?: number; // 1-5 estrellas
  estimatedJumps: number;
  isGroup?: boolean;
  maxCapacity?: number;
  participants?: LessonParticipant[];
  cancellationReason?: string;
  cancelledAt?: string;
  rescheduleHistory?: RescheduleHistoryEntry[];
}

export interface SessionPackage {
  id: string;
  studentId: string;
  studentName: string;
  packageName: string; // ej: "Bono 10 Clases Salto", "Pack Mensual 4 Sesiones"
  totalSessions: number;
  usedSessions: number;
  remainingSessions: number;
  price: number;
  paidAmount: number;
  balanceDue: number; // price - paidAmount
  purchaseDate: string;
  expirationDate: string;
  status: 'Activo' | 'Agotado' | 'Vencido' | 'PendientePago';
}

export type MovementType = 'CompraPaquete' | 'ConsumoSesion' | 'PagoRecibido' | 'AjusteManual' | 'Devolucion';

export interface AccountMovement {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  type: MovementType;
  amount: number; // Variación financiera (+ debito de deuda, - credito/pago)
  sessionsChange: number; // Variación de sesiones (+ compradas, - consumidas)
  concept: string;
  referenceId?: string; // id de clase, recibo o paquete
  auditNotes?: string;
  balanceAfter?: number;
  remainingSessionsAfter?: number;
}

export interface WhatsAppReminderLog {
  id: string;
  studentId: string;
  studentName: string;
  phone: string;
  period: string; // ej: "Octubre 2026"
  amountDue: number;
  concepts: string[];
  messageBody: string;
  sentAt: string;
  status: 'Preparado' | 'EnviadoWhatsApp' | 'Omitido';
  channel: 'ManualWhatsApp' | 'WhatsAppBusinessAPI';
}

export interface ClubBusinessRules {
  cancellationDeadlineHours: number; // ej: 24 horas antes
  chargeLateCancellation: boolean; // si cancela tarde se descuenta sesión
  chargeNoShow: boolean; // si no asiste injustificadamente se descuenta sesión
  allowOverdraftSessions: boolean; // permitir que tome clase aunque no tenga bonos activos
  bankPaymentInstructions: string; // CBU / Alias / IBAN
  currencySymbol: string; // "€"
}

export interface PaymentInvoice {
  id: string;
  concept: string; // "Mensualidad Octubre - Plan Intensivo", "Pensión Box Premium", "Herraje 4 Patas"
  recipientName: string;
  recipientEmail: string;
  category: 'Clases Equitación' | 'Pensión de Box' | 'Herrador / Veterinario' | 'Servicios Extra';
  amount: number;
  date: string;
  dueDate: string;
  status: 'Pagado' | 'Pendiente' | 'Vencido';
  paymentMethod?: string;
  paidAt?: string;
  studentId?: string;
}

export type SubscriptionPlanId = 'esencial' | 'plus' | 'personalizado';

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string; // 'Equeli Esencial' | 'Equeli Plus' | 'Plan Personalizado'
  priceCLP: number; // 15000 | 30000 | 0
  activeStudentsLimit: number; // 30 | 100 | 9999
  description: string;
  isInitialConfig: boolean;
}

export interface ClubSettings {
  clubName: string;
  location: string;
  phone: string;
  email: string;
  cuitOrTaxId: string;
  totalStallsCapacity: number;
  arenasAvailable: string[];
  defaultBoardingRate: number;
  rules?: ClubBusinessRules;
  currentPlan?: SubscriptionPlanId;
  customActiveStudentsLimit?: number;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  clubName: string;
  email: string;
  phone: string;
  message: string;
  stallsEstimate: string;
  date: string;
}
