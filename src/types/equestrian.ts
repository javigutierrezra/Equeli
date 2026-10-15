export type Discipline = 'Salto' | 'Adiestramiento' | 'Polo' | 'Escuela' | 'Paseo' | 'Enduro';

export type HorseStatus = 'Activo' | 'Enfermería' | 'Descanso' | 'Competición' | 'Vendido';

export type FarrierStatus = 'Al día' | 'Próximo a herrar' | 'Vencido';

export type StallWing = 'Ala Norte (Boxes Premium)' | 'Ala Sur (Boxes Estándar)' | 'Piquetes & Paddocks';

export interface DietSchedule {
  morning: string;    // ej. "3 kg Avena + 1 fardo Alfalfa"
  afternoon: string;  // ej. "2 kg Balanceado Sport"
  night: string;      // ej. "1 fardo Heno festuca + Suplemento Electrolitos"
  specialNotes?: string;
}

export interface FarrierRecord {
  id: string;
  lastShoeingDate: string; // YYYY-MM-DD
  cycleWeeks: number;      // 4 a 6 semanas habitual
  shoeingType: 'Herradura 4 patas' | 'Herradura manos' | 'Ortopédica / Barra' | 'Desvasado descalzo';
  farrierName: string;
  cost: number;
  notes?: string;
  daysRemaining: number;
  status: FarrierStatus;
}

export interface HealthRecord {
  id: string;
  date: string;
  type: 'Vacuna AIE' | 'Influenza / Tétanos' | 'Desparasitación' | 'Revisión Veterinaria' | 'Fisioterapia';
  veterinarian: string;
  description: string;
  nextDueDate?: string;
  cost: number;
}

export interface Horse {
  id: string;
  name: string;
  breed: string;             // ej. Silla Argentino, Pura Sangre de Carrera, Lusitano, Cuarto de Milla
  birthYear: number;
  gender: 'Padrillo' | 'Yegua' | 'Castrado';
  color: string;             // Alazán, Zaino, Tordillo, Moro, Tobiano
  discipline: Discipline;
  stallId?: string;          // ID del Box asignado
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  isSchoolHorse: boolean;    // Si pertenece a la escuela de equitación
  maxDailyMinutes?: number;  // Límite de trabajo diario (ej. 120 min)
  currentDailyMinutes?: number;
  maxDailyJumps?: number;    // Límite de saltos diarios
  currentDailyJumps?: number;
  riderSkillLevel?: 'Iniciación' | 'Intermedio' | 'Avanzado';
  farrier: FarrierRecord;
  diet: DietSchedule;
  healthRecords: HealthRecord[];
  photoUrl: string;
  status: HorseStatus;
  monthlyBoardingFee: number; // Tarifa mensual base del box
}

export interface Stall {
  id: string;
  code: string;              // ej. "BOX-A01"
  wing: StallWing;
  type: 'Box Estándar 3x3' | 'Box Premium 4x4 c/Ventana' | 'Paddock con Cobertizo';
  monthlyRate: number;
  currentHorseId?: string;
  status: 'Ocupado' | 'Disponible' | 'Mantenimiento' | 'Aislamiento';
  notes?: string;
}

export interface SchoolLesson {
  id: string;
  horseId: string;
  horseName: string;
  studentName: string;
  studentLevel: 'Iniciación' | 'Intermedio' | 'Avanzado';
  instructorName: string;
  date: string;
  startTime: string;
  durationMinutes: number;
  discipline: 'Equitación Básica' | 'Salto' | 'Adiestramiento' | 'Volteo';
  intensity: 'Baja' | 'Media' | 'Alta';
  estimatedJumps: number;
  status: 'Programada' | 'Completada' | 'Cancelada';
  attendance?: 'Asistió' | 'Ausente' | 'Pendiente';
  teacherNotes?: string;
  studentRating?: number; // 1 a 5 estrellas
}

export interface Student {
  id: string;
  name: string;
  age: number;
  level: 'Iniciación' | 'Intermedio' | 'Avanzado';
  guardianName: string;
  guardianPhone: string;
  enrolledClassesMonth: number;
  completedClasses: number;
  preferredHorseName?: string;
  currentObjective: string;
  photoUrl: string;
}

export interface PoloChukkerSlot {
  chukkerNumber: number; // 1 a 6
  horseId: string;
  horseName: string;
  playerName: string;
  handicap: number;
  groomName: string;
  status: 'Listo' | 'En Cancha' | 'Descansado';
}

export interface PoloMatch {
  id: string;
  title: string;
  field: string;
  date: string;
  time: string;
  totalChukkers: number;
  teamA: string;
  teamB: string;
  slots: PoloChukkerSlot[];
}

export interface ExtraCharge {
  id: string;
  horseId: string;
  date: string;
  concept: string;          // ej. "Herraje 4 Patas", "Clase Particular", "Alimento Suplementario", "Cuerda y Monta"
  category: 'Herraje' | 'Veterinario' | 'Entrenamiento' | 'Nutrición' | 'Servicios';
  amount: number;
  billed: boolean;
}

export interface OwnerInvoice {
  id: string;
  ownerName: string;
  ownerEmail: string;
  horseName: string;
  month: string;            // ej. "Octubre 2026"
  baseBoardingFee: number;
  extraCharges: ExtraCharge[];
  totalAmount: number;
  status: 'Pendiente' | 'Pagado' | 'Vencido';
  dueDate: string;
  paymentMethod?: string;
  paidAt?: string;
}

export interface DailyGroomTask {
  id: string;
  horseName: string;
  stallCode: string;
  time: string;
  category: 'Alimentación' | 'Piquete' | 'Medicación' | 'Higiene & Vendas' | 'Herraje';
  description: string;
  completed: boolean;
  assignedGroom: string;
}

export type UserViewRole = 'admin' | 'teacher' | 'groom' | 'owner';

