export interface CommercialPlan {
  id: 'individual' | 'escuela' | 'centro';
  name: string;
  subtitle: string;
  priceCLP: number;
  highlighted?: boolean;
  limits: {
    students: string;
    teachers: string;
    horses: string;
  };
  includedFeatures: string[];
  upcomingFeatures?: string[];
}

export const PILOT_TRIAL_DAYS = 30;

export const IVA_DISCLOSURE =
  'Precios expresados en pesos chilenos (CLP). El tratamiento del IVA (valores netos más IVA o IVA incluido) se informará y confirmará explícitamente antes de habilitar la contratación comercial. Durante el periodo piloto no existen cobros automáticos.';

export const ESSENTIAL_PLAN_FEATURES: string[] = [
  'Calendario compartido (día, semana y mes)',
  'Mensajería individual con tarjetas interactivas',
  'Gestión de alumnos y apoderados',
  'Control de mensualidades y pagos en CLP',
  'Registro de asistencias y recuperaciones',
];

export const COMMERCIAL_PLANS: CommercialPlan[] = [
  {
    id: 'individual',
    name: 'Individual',
    subtitle: 'Ideal para profesores independientes que gestionan su propia escuela.',
    priceCLP: 19990,
    limits: {
      students: 'Hasta 25 alumnos',
      teachers: '1 profesor',
      horses: 'Hasta 10 caballos',
    },
    includedFeatures: ESSENTIAL_PLAN_FEATURES,
  },
  {
    id: 'escuela',
    name: 'Escuela',
    subtitle: 'Pensado para escuelas ecuestres en crecimiento con equipo de profesores.',
    priceCLP: 39990,
    highlighted: true,
    limits: {
      students: 'Hasta 100 alumnos',
      teachers: 'Hasta 5 profesores',
      horses: 'Hasta 30 caballos',
    },
    includedFeatures: ESSENTIAL_PLAN_FEATURES,
    upcomingFeatures: [
      'Grupos de conversación (próximamente)',
      'Reportes avanzados (próximamente)',
    ],
  },
  {
    id: 'centro',
    name: 'Centro ecuestre',
    subtitle: 'Para clubes y centros ecuestres con operación completa y soporte prioritario.',
    priceCLP: 69990,
    limits: {
      students: 'Alumnos ilimitados',
      teachers: 'Profesores ilimitados',
      horses: 'Caballos ilimitados',
    },
    includedFeatures: [
      ...ESSENTIAL_PLAN_FEATURES,
      'Soporte prioritario',
    ],
    upcomingFeatures: [
      'Funcionalidades avanzadas y reportes (próximamente)',
      'Pagos online integrados (próximamente)',
    ],
  },
];
