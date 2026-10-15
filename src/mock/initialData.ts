import { Horse, Stall, SchoolLesson, Student, PoloMatch, OwnerInvoice, DailyGroomTask } from '../types/equestrian';


export const INITIAL_STALLS: Stall[] = [
  // Ala Norte - Premium
  { id: 'stall-1', code: 'BOX-A01', wing: 'Ala Norte (Boxes Premium)', type: 'Box Premium 4x4 c/Ventana', monthlyRate: 650, currentHorseId: 'h-1', status: 'Ocupado' },
  { id: 'stall-2', code: 'BOX-A02', wing: 'Ala Norte (Boxes Premium)', type: 'Box Premium 4x4 c/Ventana', monthlyRate: 650, currentHorseId: 'h-2', status: 'Ocupado' },
  { id: 'stall-3', code: 'BOX-A03', wing: 'Ala Norte (Boxes Premium)', type: 'Box Premium 4x4 c/Ventana', monthlyRate: 650, currentHorseId: 'h-3', status: 'Ocupado' },
  { id: 'stall-4', code: 'BOX-A04', wing: 'Ala Norte (Boxes Premium)', type: 'Box Premium 4x4 c/Ventana', monthlyRate: 650, currentHorseId: 'h-4', status: 'Ocupado' },
  { id: 'stall-5', code: 'BOX-A05', wing: 'Ala Norte (Boxes Premium)', type: 'Box Premium 4x4 c/Ventana', monthlyRate: 650, currentHorseId: undefined, status: 'Disponible' },
  { id: 'stall-6', code: 'BOX-A06', wing: 'Ala Norte (Boxes Premium)', type: 'Box Premium 4x4 c/Ventana', monthlyRate: 650, currentHorseId: 'h-5', status: 'Ocupado' },
  
  // Ala Sur - Estándar
  { id: 'stall-7', code: 'BOX-B01', wing: 'Ala Sur (Boxes Estándar)', type: 'Box Estándar 3x3', monthlyRate: 480, currentHorseId: 'h-6', status: 'Ocupado' },
  { id: 'stall-8', code: 'BOX-B02', wing: 'Ala Sur (Boxes Estándar)', type: 'Box Estándar 3x3', monthlyRate: 480, currentHorseId: 'h-7', status: 'Ocupado' },
  { id: 'stall-9', code: 'BOX-B03', wing: 'Ala Sur (Boxes Estándar)', type: 'Box Estándar 3x3', monthlyRate: 480, currentHorseId: 'h-8', status: 'Ocupado' },
  { id: 'stall-10', code: 'BOX-B04', wing: 'Ala Sur (Boxes Estándar)', type: 'Box Estándar 3x3', monthlyRate: 480, currentHorseId: 'h-9', status: 'Ocupado' },
  { id: 'stall-11', code: 'BOX-B05', wing: 'Ala Sur (Boxes Estándar)', type: 'Box Estándar 3x3', monthlyRate: 480, currentHorseId: undefined, status: 'Mantenimiento', notes: 'Desinfección y cambio de cama de viruta' },
  { id: 'stall-12', code: 'BOX-B06', wing: 'Ala Sur (Boxes Estándar)', type: 'Box Estándar 3x3', monthlyRate: 480, currentHorseId: 'h-10', status: 'Ocupado' },

  // Piquetes y Paddocks
  { id: 'stall-13', code: 'PAD-01', wing: 'Piquetes & Paddocks', type: 'Paddock con Cobertizo', monthlyRate: 520, currentHorseId: 'h-11', status: 'Ocupado' },
  { id: 'stall-14', code: 'PAD-02', wing: 'Piquetes & Paddocks', type: 'Paddock con Cobertizo', monthlyRate: 520, currentHorseId: 'h-12', status: 'Ocupado' },
  { id: 'stall-15', code: 'PAD-03', wing: 'Piquetes & Paddocks', type: 'Paddock con Cobertizo', monthlyRate: 520, currentHorseId: undefined, status: 'Disponible' },
  { id: 'stall-16', code: 'PAD-04', wing: 'Piquetes & Paddocks', type: 'Paddock con Cobertizo', monthlyRate: 520, currentHorseId: undefined, status: 'Aislamiento', notes: 'Reservado para cuarentena sanitaria' },
];

export const INITIAL_HORSES: Horse[] = [
  {
    id: 'h-1',
    name: 'Don Corleone Z',
    breed: 'Silla Francés / Zangersheide',
    birthYear: 2017,
    gender: 'Castrado',
    color: 'Zaino Oscuro',
    discipline: 'Salto',
    stallId: 'stall-1',
    ownerName: 'Victoria Larraín',
    ownerPhone: '+56 9 8765 4321',
    ownerEmail: 'victoria.larrain@gmail.com',
    isSchoolHorse: false,
    monthlyBoardingFee: 650,
    farrier: {
      id: 'f-1',
      lastShoeingDate: '2026-09-18',
      cycleWeeks: 5,
      shoeingType: 'Herradura 4 patas',
      farrierName: 'Carlos M. Herrador',
      cost: 95,
      daysRemaining: 11,
      status: 'Al día',
      notes: 'Herraduras Kerckhaert con plantilla de silicona en manos'
    },
    diet: {
      morning: '3.5 kg Avena chancada + 1 fardo Alfalfa primera flor',
      afternoon: '2.5 kg Pienso de Salto Alto Rendimiento',
      night: '1 fardo Heno Festuca + Suplemento MSM Articular',
      specialNotes: 'No dar avena entera por sensibilidad gástrica'
    },
    healthRecords: [
      { id: 'hr-1', date: '2026-08-15', type: 'Vacuna AIE', veterinarian: 'Dra. Sofía Mendoza', description: 'Test de Coggins oficial negativo emitido por laboratorio', cost: 60 },
      { id: 'hr-2', date: '2026-09-02', type: 'Influenza / Tétanos', veterinarian: 'Dra. Sofía Mendoza', description: 'Vacuna anual combinada sin reacción adversa', cost: 45 }
    ],
    photoUrl: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-2',
    name: 'Kallisto Royal',
    breed: 'Hannoveriano',
    birthYear: 2015,
    gender: 'Padrillo',
    color: 'Alazán Tostado',
    discipline: 'Adiestramiento',
    stallId: 'stall-2',
    ownerName: 'Gonzalo Echeverría',
    ownerPhone: '+54 9 11 4455 6677',
    ownerEmail: 'gonzalo.echeverria@haras.com',
    isSchoolHorse: false,
    monthlyBoardingFee: 650,
    farrier: {
      id: 'f-2',
      lastShoeingDate: '2026-08-30',
      cycleWeeks: 6,
      shoeingType: 'Herradura manos',
      farrierName: 'Carlos M. Herrador',
      cost: 80,
      daysRemaining: 3,
      status: 'Próximo a herrar',
      notes: 'Herrado redondo en manos, patas aplomadas al desvasado'
    },
    diet: {
      morning: '3 kg Balanceado Equino + 1 fardo Alfalfa',
      afternoon: '2 kg Balanceado + Zanahorias',
      night: '1.5 fardo Heno Prado + Aceite de Linaza Omega 3',
      specialNotes: 'Padrillo con temperamento activo, alimentar primero'
    },
    healthRecords: [
      { id: 'hr-3', date: '2026-07-10', type: 'Desparasitación', veterinarian: 'Dr. Martín Peñaloza', description: 'Ivermectina + Praziquantel en pasta oral', cost: 30 }
    ],
    photoUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-3',
    name: 'Tornado del Alba',
    breed: 'Silla Argentino',
    birthYear: 2018,
    gender: 'Castrado',
    color: 'Zaino',
    discipline: 'Escuela',
    stallId: 'stall-3',
    ownerName: 'Club Ecuestre (Propio)',
    ownerPhone: '+54 9 11 5000 1122',
    ownerEmail: 'admin@laherradura.com',
    isSchoolHorse: true,
    maxDailyMinutes: 120,
    currentDailyMinutes: 80,
    maxDailyJumps: 30,
    currentDailyJumps: 18,
    riderSkillLevel: 'Intermedio',
    monthlyBoardingFee: 0,
    farrier: {
      id: 'f-3',
      lastShoeingDate: '2026-09-25',
      cycleWeeks: 5,
      shoeingType: 'Herradura 4 patas',
      farrierName: 'Martín Barrenechea',
      cost: 85,
      daysRemaining: 17,
      status: 'Al día',
      notes: 'Desgaste regular simétrico'
    },
    diet: {
      morning: '3 kg Avena rolada + 1 fardo Alfalfa',
      afternoon: '2 kg Balanceado Escuela',
      night: '1 fardo Heno + Sal mineralizada a discreción',
      specialNotes: 'Excelente apetito'
    },
    healthRecords: [
      { id: 'hr-4', date: '2026-09-12', type: 'Fisioterapia', veterinarian: 'Lic. Claudia Riva', description: 'Masaje de descontractura en grupa y dorso post-clases', cost: 50 }
    ],
    photoUrl: 'https://images.unsplash.com/photo-1598974357801-cbca100e6571?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-4',
    name: 'La Chusma (Polo)',
    breed: 'Polo Argentino',
    birthYear: 2019,
    gender: 'Yegua',
    color: 'Alazana Listada',
    discipline: 'Polo',
    stallId: 'stall-4',
    ownerName: 'Facundo Pieres (Patrón)',
    ownerPhone: '+54 9 11 9988 7766',
    ownerEmail: 'facundo.polo@club.com',
    isSchoolHorse: false,
    monthlyBoardingFee: 650,
    farrier: {
      id: 'f-4',
      lastShoeingDate: '2026-08-20',
      cycleWeeks: 5,
      shoeingType: 'Herradura 4 patas',
      farrierName: 'Martín Barrenechea',
      cost: 95,
      daysRemaining: -4,
      status: 'Vencido',
      notes: 'URGENTE: Remaches flojos pata izquierda. Requiere cambio de herraduras livianas de polo.'
    },
    diet: {
      morning: '4 kg Avena con melaza + 1 fardo Alfalfa',
      afternoon: '3 kg Pienso de Polo + Electrolitos',
      night: '1 fardo Heno Festuca',
      specialNotes: 'Yegua rápida y sensible en la boca'
    },
    healthRecords: [
      { id: 'hr-5', date: '2026-08-01', type: 'Vacuna AIE', veterinarian: 'Dra. Sofía Mendoza', description: 'Certificado SENASA de tránsito al día', cost: 60 }
    ],
    photoUrl: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-5',
    name: 'Princesa Gitana',
    breed: 'Pura Raza Española (Andaluz)',
    birthYear: 2016,
    gender: 'Yegua',
    color: 'Tordilla Rodada',
    discipline: 'Adiestramiento',
    stallId: 'stall-6',
    ownerName: 'Elena De La Mata',
    ownerPhone: '+34 612 345 678',
    ownerEmail: 'elena.delamata@equus.es',
    isSchoolHorse: false,
    monthlyBoardingFee: 650,
    farrier: {
      id: 'f-5',
      lastShoeingDate: '2026-09-22',
      cycleWeeks: 6,
      shoeingType: 'Herradura 4 patas',
      farrierName: 'Carlos M. Herrador',
      cost: 110,
      daysRemaining: 21,
      status: 'Al día',
      notes: 'Herraduras anatómicas con bisel de salida'
    },
    diet: {
      morning: '2.5 kg Balanceado Fibra + 1 fardo Alfalfa',
      afternoon: '1.5 kg Alfalfa picada con biotina',
      night: '1 fardo Heno dulce',
      specialNotes: 'Monitorear casco derecho por leve tendencia a cuartos'
    },
    healthRecords: [],
    photoUrl: 'https://images.unsplash.com/photo-1566251037378-5e04e3bec343?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-6',
    name: 'Pegaso de Cristal',
    breed: 'Criollo Cruzado',
    birthYear: 2012,
    gender: 'Castrado',
    color: 'Moro',
    discipline: 'Escuela',
    stallId: 'stall-7',
    ownerName: 'Club Ecuestre (Propio)',
    ownerPhone: '+54 9 11 5000 1122',
    ownerEmail: 'admin@laherradura.com',
    isSchoolHorse: true,
    maxDailyMinutes: 120,
    currentDailyMinutes: 110,
    maxDailyJumps: 20,
    currentDailyJumps: 15,
    riderSkillLevel: 'Iniciación',
    monthlyBoardingFee: 0,
    farrier: {
      id: 'f-6',
      lastShoeingDate: '2026-09-10',
      cycleWeeks: 5,
      shoeingType: 'Herradura 4 patas',
      farrierName: 'Martín Barrenechea',
      cost: 85,
      daysRemaining: 2,
      status: 'Próximo a herrar',
      notes: 'Herradura estándar de trabajo'
    },
    diet: {
      morning: '2 kg Avena + 1 fardo Alfalfa',
      afternoon: '1.5 kg Balanceado Escuela',
      night: '1 fardo Heno Festuca',
      specialNotes: 'Caballo muy noble y tranquilo para niños principiantes'
    },
    healthRecords: [],
    photoUrl: 'https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-7',
    name: 'Bulería Flamenca',
    breed: 'Lusitano',
    birthYear: 2017,
    gender: 'Yegua',
    color: 'Baya / Isabela',
    discipline: 'Adiestramiento',
    stallId: 'stall-8',
    ownerName: 'Marcos Benítez',
    ownerPhone: '+54 9 11 7766 5544',
    ownerEmail: 'marcos.benitez@haras.ar',
    isSchoolHorse: false,
    monthlyBoardingFee: 480,
    farrier: {
      id: 'f-7',
      lastShoeingDate: '2026-09-05',
      cycleWeeks: 6,
      shoeingType: 'Desvasado descalzo',
      farrierName: 'Carlos M. Herrador',
      cost: 50,
      daysRemaining: 14,
      status: 'Al día',
      notes: 'Pies descalzos con mantenimiento de bordes'
    },
    diet: {
      morning: '2 kg Balanceado + 1 fardo Alfalfa',
      afternoon: '1.5 kg Avena limpia',
      night: '1 fardo Heno Prado',
      specialNotes: 'Suplemento de levaduras digestivas en la tarde'
    },
    healthRecords: [],
    photoUrl: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-8',
    name: 'Zeus del Olimpo',
    breed: 'Oldenburgo',
    birthYear: 2014,
    gender: 'Castrado',
    color: 'Negro Azabache',
    discipline: 'Salto',
    stallId: 'stall-9',
    ownerName: 'Camila Rossi',
    ownerPhone: '+54 9 11 3322 1100',
    ownerEmail: 'camila.rossi@jumpers.com',
    isSchoolHorse: false,
    monthlyBoardingFee: 480,
    farrier: {
      id: 'f-8',
      lastShoeingDate: '2026-08-25',
      cycleWeeks: 5,
      shoeingType: 'Ortopédica / Barra',
      farrierName: 'Carlos M. Herrador',
      cost: 130,
      daysRemaining: -1,
      status: 'Vencido',
      notes: 'Herradura de corazón en mano derecha por lesión pasada de navicular'
    },
    diet: {
      morning: '3 kg Mezcla Salto + 1 fardo Alfalfa',
      afternoon: '2 kg Balanceado',
      night: '1 fardo Heno + Glucosamina y Condroitina',
      specialNotes: 'Vendaje de descanso obligatorio en noches frías'
    },
    healthRecords: [
      { id: 'hr-6', date: '2026-09-20', type: 'Revisión Veterinaria', veterinarian: 'Dr. Alejandro Valls', description: 'Control ecográfico de flexor profundo derecho: cicatrización 95%', cost: 120 }
    ],
    photoUrl: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=600&q=80',
    status: 'Enfermería'
  },
  {
    id: 'h-9',
    name: 'Relámpago Pampeano',
    breed: 'Cuarto de Milla',
    birthYear: 2020,
    gender: 'Padrillo',
    color: 'Tobiano Colorado',
    discipline: 'Paseo',
    stallId: 'stall-10',
    ownerName: 'Federico Santillán',
    ownerPhone: '+54 9 11 6543 2198',
    ownerEmail: 'federico.s@campo.ar',
    isSchoolHorse: false,
    monthlyBoardingFee: 480,
    farrier: {
      id: 'f-9',
      lastShoeingDate: '2026-09-15',
      cycleWeeks: 6,
      shoeingType: 'Herradura 4 patas',
      farrierName: 'Martín Barrenechea',
      cost: 80,
      daysRemaining: 18,
      status: 'Al día',
      notes: 'Herraduras con tacos para terreno de campo'
    },
    diet: {
      morning: '3 kg Avena + 1 fardo Pasto Verde',
      afternoon: '2 kg Balanceado Trabajo',
      night: '1 fardo Alfalfa',
      specialNotes: 'Muy dócil'
    },
    healthRecords: [],
    photoUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-10',
    name: 'Samurái Boy',
    breed: 'Pura Sangre Inglés',
    birthYear: 2017,
    gender: 'Castrado',
    color: 'Zaino Colorado',
    discipline: 'Escuela',
    stallId: 'stall-12',
    ownerName: 'Club Ecuestre (Propio)',
    ownerPhone: '+54 9 11 5000 1122',
    ownerEmail: 'admin@laherradura.com',
    isSchoolHorse: true,
    maxDailyMinutes: 120,
    currentDailyMinutes: 45,
    maxDailyJumps: 25,
    currentDailyJumps: 10,
    riderSkillLevel: 'Avanzado',
    monthlyBoardingFee: 0,
    farrier: {
      id: 'f-10',
      lastShoeingDate: '2026-09-28',
      cycleWeeks: 5,
      shoeingType: 'Herradura 4 patas',
      farrierName: 'Martín Barrenechea',
      cost: 85,
      daysRemaining: 20,
      status: 'Al día',
      notes: 'Cascos de pared delgada, clavos finos E-slim'
    },
    diet: {
      morning: '3 kg Avena + 1 fardo Alfalfa',
      afternoon: '2 kg Pellets Fibra',
      night: '1 fardo Heno dulce',
      specialNotes: 'Caballo con sangre viva, recomendado para jinetes de salto avanzado'
    },
    healthRecords: [],
    photoUrl: 'https://images.unsplash.com/photo-1568644396922-5c3bfae12521?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-11',
    name: 'Luna Morena',
    breed: 'Polo Argentino',
    birthYear: 2018,
    gender: 'Yegua',
    color: 'Zaina Tapada',
    discipline: 'Polo',
    stallId: 'stall-13',
    ownerName: 'Joaquín Zavaleta',
    ownerPhone: '+54 9 11 8877 6655',
    ownerEmail: 'joaquin.polo@zavaleta.com',
    isSchoolHorse: false,
    monthlyBoardingFee: 520,
    farrier: {
      id: 'f-11',
      lastShoeingDate: '2026-09-14',
      cycleWeeks: 5,
      shoeingType: 'Herradura 4 patas',
      farrierName: 'Martín Barrenechea',
      cost: 95,
      daysRemaining: 6,
      status: 'Próximo a herrar',
      notes: 'Herraduras de polo livianas de aluminio adelante'
    },
    diet: {
      morning: '3.5 kg Balanceado Polo + Alfalfa',
      afternoon: '2.5 kg Avena rolada',
      night: 'Pasto de piquete a discreción + Electrolitos',
      specialNotes: 'Vive en paddock con cobertizo'
    },
    healthRecords: [],
    photoUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  },
  {
    id: 'h-12',
    name: 'Capuchino Star',
    breed: 'Pony Galés',
    birthYear: 2016,
    gender: 'Castrado',
    color: 'Pangaré / Ruano',
    discipline: 'Escuela',
    stallId: 'stall-14',
    ownerName: 'Club Ecuestre (Propio)',
    ownerPhone: '+54 9 11 5000 1122',
    ownerEmail: 'admin@laherradura.com',
    isSchoolHorse: true,
    maxDailyMinutes: 90,
    currentDailyMinutes: 75,
    maxDailyJumps: 15,
    currentDailyJumps: 8,
    riderSkillLevel: 'Iniciación',
    monthlyBoardingFee: 0,
    farrier: {
      id: 'f-12',
      lastShoeingDate: '2026-09-08',
      cycleWeeks: 6,
      shoeingType: 'Desvasado descalzo',
      farrierName: 'Martín Barrenechea',
      cost: 45,
      daysRemaining: 17,
      status: 'Al día',
      notes: 'Cascos de pony fuertes, solo desvasado'
    },
    diet: {
      morning: '1 kg Balanceado Pony + 0.5 fardo Heno',
      afternoon: 'Pasto de piquete',
      night: '0.5 fardo Heno Festuca',
      specialNotes: 'Cuidar ingesta de azúcar por propensión a laminitis'
    },
    healthRecords: [],
    photoUrl: 'https://images.unsplash.com/photo-1598974357801-cbca100e6571?auto=format&fit=crop&w=600&q=80',
    status: 'Activo'
  }
];

export const INITIAL_LESSONS: SchoolLesson[] = [
  {
    id: 'les-1',
    horseId: 'h-3',
    horseName: 'Tornado del Alba',
    studentName: 'Agustina Gómez',
    studentLevel: 'Intermedio',
    instructorName: 'Prof. Santiago Méndez',
    date: '2026-10-13',
    startTime: '10:00',
    durationMinutes: 45,
    discipline: 'Salto',
    intensity: 'Media',
    estimatedJumps: 12,
    status: 'Completada',
    attendance: 'Asistió',
    teacherNotes: 'Excelente progreso en entrada de obstáculo en línea curva. Mantener hombros erguidos en la recepción.',
    studentRating: 5
  },
  {
    id: 'les-2',
    horseId: 'h-6',
    horseName: 'Pegaso de Cristal',
    studentName: 'Mateo Fernández',
    studentLevel: 'Iniciación',
    instructorName: 'Profa. Lucía Morales',
    date: '2026-10-13',
    startTime: '11:00',
    durationMinutes: 45,
    discipline: 'Equitación Básica',
    intensity: 'Baja',
    estimatedJumps: 0,
    status: 'Completada',
    attendance: 'Asistió',
    teacherNotes: 'Buen ritmo en el trote levantado con riendas largas. Muy seguro sobre el caballo.',
    studentRating: 4
  },
  {
    id: 'les-3',
    horseId: 'h-6',
    horseName: 'Pegaso de Cristal',
    studentName: 'Sofía Álvarez',
    studentLevel: 'Iniciación',
    instructorName: 'Profa. Lucía Morales',
    date: '2026-10-13',
    startTime: '15:30',
    durationMinutes: 45,
    discipline: 'Equitación Básica',
    intensity: 'Baja',
    estimatedJumps: 0,
    status: 'Completada',
    attendance: 'Asistió',
    teacherNotes: 'Trabajo de figuras de pista (círculos y diagonales). Requiere mayor presión de pantorrilla.',
    studentRating: 4
  },
  {
    id: 'les-4',
    horseId: 'h-10',
    horseName: 'Samurái Boy',
    studentName: 'Rodrigo Benítez',
    studentLevel: 'Avanzado',
    instructorName: 'Prof. Santiago Méndez',
    date: '2026-10-13',
    startTime: '16:30',
    durationMinutes: 45,
    discipline: 'Salto',
    intensity: 'Alta',
    estimatedJumps: 10,
    status: 'Completada',
    attendance: 'Asistió',
    teacherNotes: 'Recorrido limpio a 1.05m. Gran complicidad con el caballo en cambios de pie en el aire.',
    studentRating: 5
  },
  {
    id: 'les-5',
    horseId: 'h-12',
    horseName: 'Capuchino Star',
    studentName: 'Benjamín Paz',
    studentLevel: 'Iniciación',
    instructorName: 'Profa. Lucía Morales',
    date: '2026-10-13',
    startTime: '17:30',
    durationMinutes: 30,
    discipline: 'Equitación Básica',
    intensity: 'Baja',
    estimatedJumps: 0,
    status: 'Programada',
    attendance: 'Pendiente',
    teacherNotes: 'Clase introductoria con pony. Enfoque en juegos de equilibrio y cepillado.',
    studentRating: 0
  }
];


export const INITIAL_POLO_MATCH: PoloMatch = {
  id: 'polo-1',
  title: 'Práctica Abierta de Primavera - Cancha 1',
  field: 'Cancha Principal La Herradura (Tésped Tifton)',
  date: '2026-10-14',
  time: '16:00',
  totalChukkers: 4,
  teamA: 'La Herradura Polo Team (Casacas Negras)',
  teamB: 'San Jorge Equestrian (Casacas Blancas)',
  slots: [
    { chukkerNumber: 1, horseId: 'h-4', horseName: 'La Chusma', playerName: 'Facundo Pieres', handicap: 8, groomName: 'Beto Peticero', status: 'Listo' },
    { chukkerNumber: 1, horseId: 'h-11', horseName: 'Luna Morena', playerName: 'Joaquín Zavaleta', handicap: 6, groomName: 'Nico Mozo', status: 'Listo' },
    { chukkerNumber: 2, horseId: 'h-4', horseName: 'La Chusma', playerName: 'Facundo Pieres', handicap: 8, groomName: 'Beto Peticero', status: 'Descansado' },
    { chukkerNumber: 3, horseId: 'h-11', horseName: 'Luna Morena', playerName: 'Joaquín Zavaleta', handicap: 6, groomName: 'Nico Mozo', status: 'Descansado' },
  ]
};

export const INITIAL_INVOICES: OwnerInvoice[] = [
  {
    id: 'inv-101',
    ownerName: 'Victoria Larraín',
    ownerEmail: 'victoria.larrain@gmail.com',
    horseName: 'Don Corleone Z',
    month: 'Octubre 2026',
    baseBoardingFee: 650,
    extraCharges: [
      { id: 'c-1', horseId: 'h-1', date: '2026-10-04', concept: 'Servicio de Herrador (Herradura 4 patas Kerckhaert)', category: 'Herraje', amount: 95, billed: true },
      { id: 'c-2', horseId: 'h-1', date: '2026-10-08', concept: 'Suplemento Articular MSM x 1kg', category: 'Nutrición', amount: 65, billed: true },
      { id: 'c-3', horseId: 'h-1', date: '2026-10-11', concept: 'Monta de trabajo y cuerda profesional x 4 sesiones', category: 'Entrenamiento', amount: 120, billed: true },
    ],
    totalAmount: 930,
    status: 'Pendiente',
    dueDate: '2026-10-20'
  },
  {
    id: 'inv-102',
    ownerName: 'Gonzalo Echeverría',
    ownerEmail: 'gonzalo.echeverria@haras.com',
    horseName: 'Kallisto Royal',
    month: 'Octubre 2026',
    baseBoardingFee: 650,
    extraCharges: [
      { id: 'c-4', horseId: 'h-2', date: '2026-10-02', concept: 'Servicio de Desparasitación en pasta oral', category: 'Veterinario', amount: 30, billed: true },
      { id: 'c-5', horseId: 'h-2', date: '2026-10-09', concept: 'Uso de Caminador Automático mensual', category: 'Servicios', amount: 80, billed: true }
    ],
    totalAmount: 760,
    status: 'Pagado',
    dueDate: '2026-10-15',
    paymentMethod: 'Transferencia Bancaria',
    paidAt: '2026-10-12 11:30'
  },
  {
    id: 'inv-103',
    ownerName: 'Camila Rossi',
    ownerEmail: 'camila.rossi@jumpers.com',
    horseName: 'Zeus del Olimpo',
    month: 'Octubre 2026',
    baseBoardingFee: 480,
    extraCharges: [
      { id: 'c-6', horseId: 'h-8', date: '2026-09-20', concept: 'Control Ecográfico de Flexor Profundo', category: 'Veterinario', amount: 120, billed: true },
      { id: 'c-7', horseId: 'h-8', date: '2026-10-05', concept: 'Vendajes de descanso y linimento nocturno', category: 'Servicios', amount: 45, billed: true }
    ],
    totalAmount: 645,
    status: 'Pendiente',
    dueDate: '2026-10-20'
  },
  {
    id: 'inv-104',
    ownerName: 'Elena De La Mata',
    ownerEmail: 'elena.delamata@equus.es',
    horseName: 'Princesa Gitana',
    month: 'Octubre 2026',
    baseBoardingFee: 650,
    extraCharges: [
      { id: 'c-8', horseId: 'h-5', date: '2026-10-01', concept: 'Herraje Anatómico 4 patas', category: 'Herraje', amount: 110, billed: true }
    ],
    totalAmount: 760,
    status: 'Pagado',
    dueDate: '2026-10-15',
    paymentMethod: 'Tarjeta de Crédito (Stripe)',
    paidAt: '2026-10-10 09:15'
  }
];

export const INITIAL_GROOM_TASKS: DailyGroomTask[] = [
  { id: 'gt-1', horseName: 'Don Corleone Z', stallCode: 'BOX-A01', time: '07:00 AM', category: 'Alimentación', description: '3.5 kg Avena chancada + 1 fardo alfalfa (revisar que coma despacio)', completed: true, assignedGroom: 'Juan Peticero' },
  { id: 'gt-2', horseName: 'Kallisto Royal', stallCode: 'BOX-A02', time: '07:00 AM', category: 'Alimentación', description: '3 kg Balanceado + 1 fardo Alfalfa. Alimentar primero (padrillo)', completed: true, assignedGroom: 'Juan Peticero' },
  { id: 'gt-3', horseName: 'Tornado del Alba', stallCode: 'BOX-A03', time: '08:30 AM', category: 'Piquete', description: 'Soltar a piquete de arena 1 hora para estirar dorso', completed: true, assignedGroom: 'Beto Peticero' },
  { id: 'gt-4', horseName: 'La Chusma', stallCode: 'BOX-A04', time: '11:00 AM', category: 'Herraje', description: 'URGENTE: Remache flojo en pata izquierda. Esperar al herrador Martín.', completed: false, assignedGroom: 'Beto Peticero' },
  { id: 'gt-5', horseName: 'Zeus del Olimpo', stallCode: 'BOX-B03', time: '14:00 PM', category: 'Medicación', description: 'Revisar vendaje mano derecha y aplicar hielo post caminador', completed: false, assignedGroom: 'Juan Peticero' },
  { id: 'gt-6', horseName: 'Pegaso de Cristal', stallCode: 'BOX-B01', time: '17:00 PM', category: 'Higiene & Vendas', description: 'Cepillado a fondo y desensillado post clase de niños', completed: false, assignedGroom: 'Nico Mozo' },
  { id: 'gt-7', horseName: 'Samurái Boy', stallCode: 'BOX-B06', time: '18:00 PM', category: 'Alimentación', description: 'Ración de la tarde + 1 fardo Heno dulce', completed: false, assignedGroom: 'Nico Mozo' },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'st-1',
    name: 'Agustina Gómez',
    age: 14,
    level: 'Intermedio',
    guardianName: 'Marcela Gómez',
    guardianPhone: '+54 9 11 3211 4455',
    enrolledClassesMonth: 8,
    completedClasses: 5,
    preferredHorseName: 'Tornado del Alba',
    currentObjective: 'Perfeccionar asiento en suspensión y saltos en línea a 0.90m',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'st-2',
    name: 'Mateo Fernández',
    age: 8,
    level: 'Iniciación',
    guardianName: 'Diego Fernández',
    guardianPhone: '+54 9 11 9888 7766',
    enrolledClassesMonth: 4,
    completedClasses: 3,
    preferredHorseName: 'Pegaso de Cristal',
    currentObjective: 'Confianza en el trote levantado y control de riendas independiente',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'st-3',
    name: 'Rodrigo Benítez',
    age: 18,
    level: 'Avanzado',
    guardianName: 'Esteban Benítez',
    guardianPhone: '+54 9 11 7766 5544',
    enrolledClassesMonth: 12,
    completedClasses: 8,
    preferredHorseName: 'Samurái Boy',
    currentObjective: 'Recorridos de salto a 1.10m y transiciones en curvas cerradas',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'st-4',
    name: 'Sofía Álvarez',
    age: 9,
    level: 'Iniciación',
    guardianName: 'Patricia Morales',
    guardianPhone: '+54 9 11 6543 2100',
    enrolledClassesMonth: 4,
    completedClasses: 4,
    preferredHorseName: 'Capuchino Star',
    currentObjective: 'Equilibrio al paso y trote, posición de talones hacia abajo',
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'st-5',
    name: 'Benjamín Paz',
    age: 6,
    level: 'Iniciación',
    guardianName: 'Carolina Paz',
    guardianPhone: '+54 9 11 4433 2211',
    enrolledClassesMonth: 4,
    completedClasses: 2,
    preferredHorseName: 'Capuchino Star',
    currentObjective: 'Familiarización con el pony, cepillado y volteo básico',
    photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80'
  }
];

