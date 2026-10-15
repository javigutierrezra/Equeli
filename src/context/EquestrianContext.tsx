import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Horse,
  Stall,
  SchoolLesson,
  Student,
  PoloMatch,
  OwnerInvoice,
  DailyGroomTask,
  UserViewRole,
  HealthRecord,
  ExtraCharge
} from '../types/equestrian';
import {
  INITIAL_HORSES,
  INITIAL_STALLS,
  INITIAL_LESSONS,
  INITIAL_STUDENTS,
  INITIAL_POLO_MATCH,
  INITIAL_INVOICES,
  INITIAL_GROOM_TASKS
} from '../mock/initialData';

interface EquestrianContextType {
  horses: Horse[];
  stalls: Stall[];
  lessons: SchoolLesson[];
  students: Student[];
  poloMatch: PoloMatch;
  invoices: OwnerInvoice[];
  groomTasks: DailyGroomTask[];
  currentRole: UserViewRole;
  selectedHorseId: string | null;
  activeTab: string;
  searchQuery: string;
  activeTeacherName: string;
  setActiveTeacherName: (name: string) => void;
  setSearchQuery: (q: string) => void;
  setActiveTab: (tab: string) => void;
  setCurrentRole: (role: UserViewRole) => void;
  setSelectedHorseId: (id: string | null) => void;
  
  // Actions
  addHorse: (horse: Omit<Horse, 'id'>) => void;
  updateHorse: (horse: Horse) => void;
  deleteHorse: (id: string) => void;
  assignHorseToStall: (horseId: string, stallId: string) => void;
  unassignHorseFromStall: (stallId: string) => void;
  updateStallStatus: (stallId: string, status: Stall['status'], notes?: string) => void;
  recordFarrierShoeing: (horseId: string, shoeingType: Horse['farrier']['shoeingType'], cost: number, farrierName: string, notes?: string) => void;
  addHealthRecord: (horseId: string, record: Omit<HealthRecord, 'id'>) => void;
  bookSchoolLesson: (lesson: Omit<SchoolLesson, 'id'>) => { success: boolean; message: string };
  completeLesson: (lessonId: string, attendance: 'Asistió' | 'Ausente', notes: string, rating: number) => void;
  switchLessonHorse: (lessonId: string, newHorseId: string) => { success: boolean; message: string };
  addStudent: (student: Omit<Student, 'id'>) => void;
  toggleTaskCompleted: (taskId: string) => void;
  addExtraCharge: (invoiceId: string, charge: Omit<ExtraCharge, 'id' | 'billed'>) => void;
  payInvoice: (invoiceId: string, paymentMethod: string) => void;
  resetToMockData: () => void;
}

const EquestrianContext = createContext<EquestrianContextType | undefined>(undefined);

export const EquestrianProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [horses, setHorses] = useState<Horse[]>(() => {
    const saved = localStorage.getItem('equipulse_horses');
    return saved ? JSON.parse(saved) : INITIAL_HORSES;
  });

  const [stalls, setStalls] = useState<Stall[]>(() => {
    const saved = localStorage.getItem('equipulse_stalls');
    return saved ? JSON.parse(saved) : INITIAL_STALLS;
  });

  const [lessons, setLessons] = useState<SchoolLesson[]>(() => {
    const saved = localStorage.getItem('equipulse_lessons');
    return saved ? JSON.parse(saved) : INITIAL_LESSONS;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('equipulse_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [poloMatch, setPoloMatch] = useState<PoloMatch>(() => {
    const saved = localStorage.getItem('equipulse_polo');
    return saved ? JSON.parse(saved) : INITIAL_POLO_MATCH;
  });

  const [invoices, setInvoices] = useState<OwnerInvoice[]>(() => {
    const saved = localStorage.getItem('equipulse_invoices');
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });

  const [groomTasks, setGroomTasks] = useState<DailyGroomTask[]>(() => {
    const saved = localStorage.getItem('equipulse_tasks');
    return saved ? JSON.parse(saved) : INITIAL_GROOM_TASKS;
  });

  const [currentRole, setCurrentRole] = useState<UserViewRole>('admin');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedHorseId, setSelectedHorseId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTeacherName, setActiveTeacherName] = useState<string>('Prof. Santiago Méndez');

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('equipulse_horses', JSON.stringify(horses));
  }, [horses]);

  useEffect(() => {
    localStorage.setItem('equipulse_stalls', JSON.stringify(stalls));
  }, [stalls]);

  useEffect(() => {
    localStorage.setItem('equipulse_lessons', JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem('equipulse_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('equipulse_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('equipulse_tasks', JSON.stringify(groomTasks));
  }, [groomTasks]);

  const addHorse = (newHorseData: Omit<Horse, 'id'>) => {
    const newHorse: Horse = {
      ...newHorseData,
      id: `h-${Date.now()}`
    };
    setHorses(prev => [newHorse, ...prev]);

    if (newHorse.stallId) {
      setStalls(prev => prev.map(s => s.id === newHorse.stallId ? { ...s, currentHorseId: newHorse.id, status: 'Ocupado' } : s));
    }
  };

  const updateHorse = (updated: Horse) => {
    setHorses(prev => prev.map(h => h.id === updated.id ? updated : h));
  };

  const deleteHorse = (id: string) => {
    setHorses(prev => prev.filter(h => h.id !== id));
    setStalls(prev => prev.map(s => s.currentHorseId === id ? { ...s, currentHorseId: undefined, status: 'Disponible' } : s));
    if (selectedHorseId === id) setSelectedHorseId(null);
  };

  const assignHorseToStall = (horseId: string, stallId: string) => {
    const oldStall = stalls.find(s => s.currentHorseId === horseId);
    setStalls(prev => prev.map(s => {
      if (oldStall && s.id === oldStall.id) {
        return { ...s, currentHorseId: undefined, status: 'Disponible' };
      }
      if (s.id === stallId) {
        return { ...s, currentHorseId: horseId, status: 'Ocupado' };
      }
      return s;
    }));

    setHorses(prev => prev.map(h => h.id === horseId ? { ...h, stallId } : h));
  };

  const unassignHorseFromStall = (stallId: string) => {
    const stall = stalls.find(s => s.id === stallId);
    if (!stall || !stall.currentHorseId) return;
    const horseId = stall.currentHorseId;

    setStalls(prev => prev.map(s => s.id === stallId ? { ...s, currentHorseId: undefined, status: 'Disponible' } : s));
    setHorses(prev => prev.map(h => h.id === horseId ? { ...h, stallId: undefined } : h));
  };

  const updateStallStatus = (stallId: string, status: Stall['status'], notes?: string) => {
    setStalls(prev => prev.map(s => s.id === stallId ? { ...s, status, notes: notes !== undefined ? notes : s.notes } : s));
  };

  const recordFarrierShoeing = (
    horseId: string,
    shoeingType: Horse['farrier']['shoeingType'],
    cost: number,
    farrierName: string,
    notes?: string
  ) => {
    const today = new Date().toISOString().split('T')[0];
    const horse = horses.find(h => h.id === horseId);
    if (!horse) return;

    const cycleWeeks = horse.farrier.cycleWeeks || 5;
    const daysRemaining = cycleWeeks * 7;

    setHorses(prev => prev.map(h => {
      if (h.id === horseId) {
        return {
          ...h,
          farrier: {
            ...h.farrier,
            lastShoeingDate: today,
            shoeingType,
            cost,
            farrierName,
            notes: notes || h.farrier.notes,
            daysRemaining,
            status: 'Al día'
          }
        };
      }
      return h;
    }));

    if (!horse.isSchoolHorse) {
      const activeInvoice = invoices.find(inv => inv.horseName === horse.name && inv.status === 'Pendiente');
      if (activeInvoice) {
        const newCharge: ExtraCharge = {
          id: `c-${Date.now()}`,
          horseId: horse.id,
          date: today,
          concept: `Servicio de Herrador: ${shoeingType} (${farrierName})`,
          category: 'Herraje',
          amount: cost,
          billed: true
        };
        setInvoices(prev => prev.map(inv => inv.id === activeInvoice.id ? {
          ...inv,
          extraCharges: [...inv.extraCharges, newCharge],
          totalAmount: inv.totalAmount + cost
        } : inv));
      }
    }
  };

  const addHealthRecord = (horseId: string, record: Omit<HealthRecord, 'id'>) => {
    const newRecord: HealthRecord = {
      ...record,
      id: `hr-${Date.now()}`
    };

    setHorses(prev => prev.map(h => {
      if (h.id === horseId) {
        return {
          ...h,
          healthRecords: [newRecord, ...h.healthRecords]
        };
      }
      return h;
    }));

    const horse = horses.find(h => h.id === horseId);
    if (horse && !horse.isSchoolHorse && record.cost > 0) {
      const activeInvoice = invoices.find(inv => inv.horseName === horse.name && inv.status === 'Pendiente');
      if (activeInvoice) {
        const newCharge: ExtraCharge = {
          id: `c-${Date.now()}`,
          horseId: horse.id,
          date: record.date,
          concept: `Veterinario: ${record.type} - ${record.description}`,
          category: 'Veterinario',
          amount: record.cost,
          billed: true
        };
        setInvoices(prev => prev.map(inv => inv.id === activeInvoice.id ? {
          ...inv,
          extraCharges: [...inv.extraCharges, newCharge],
          totalAmount: inv.totalAmount + record.cost
        } : inv));
      }
    }
  };

  const bookSchoolLesson = (lessonData: Omit<SchoolLesson, 'id'>) => {
    const horse = horses.find(h => h.id === lessonData.horseId);
    if (!horse) return { success: false, message: 'Caballo no encontrado' };

    const currentMinutes = horse.currentDailyMinutes || 0;
    const maxMinutes = horse.maxDailyMinutes || 120;
    const currentJumps = horse.currentDailyJumps || 0;
    const maxJumps = horse.maxDailyJumps || 30;

    if (currentMinutes + lessonData.durationMinutes > maxMinutes) {
      return {
        success: false,
        message: `¡Alerta de Fatiga! ${horse.name} tiene un límite de ${maxMinutes} min/día y ya acumula ${currentMinutes} min. Esta clase excede su umbral seguro.`
      };
    }

    if (lessonData.estimatedJumps > 0 && (currentJumps + lessonData.estimatedJumps > maxJumps)) {
      return {
        success: false,
        message: `¡Límite de Saltos! ${horse.name} tiene un tope de ${maxJumps} saltos/día y ya suma ${currentJumps} saltos.`
      };
    }

    const newLesson: SchoolLesson = {
      ...lessonData,
      id: `les-${Date.now()}`
    };

    setLessons(prev => [newLesson, ...prev]);

    setHorses(prev => prev.map(h => {
      if (h.id === horse.id) {
        return {
          ...h,
          currentDailyMinutes: currentMinutes + lessonData.durationMinutes,
          currentDailyJumps: currentJumps + (lessonData.estimatedJumps || 0)
        };
      }
      return h;
    }));

    return {
      success: true,
      message: `Clase agendada exitosamente con ${horse.name}. Carga actualizada a ${currentMinutes + lessonData.durationMinutes} min.`
    };
  };

  const completeLesson = (lessonId: string, attendance: 'Asistió' | 'Ausente', notes: string, rating: number) => {
    setLessons(prev => prev.map(les => {
      if (les.id === lessonId) {
        return {
          ...les,
          status: 'Completada',
          attendance,
          teacherNotes: notes,
          studentRating: rating
        };
      }
      return les;
    }));

    // If student attended, increment completedClasses
    const targetLesson = lessons.find(l => l.id === lessonId);
    if (targetLesson && attendance === 'Asistió') {
      setStudents(prev => prev.map(st => {
        if (st.name.toLowerCase() === targetLesson.studentName.toLowerCase()) {
          return {
            ...st,
            completedClasses: st.completedClasses + 1
          };
        }
        return st;
      }));
    }
  };

  const switchLessonHorse = (lessonId: string, newHorseId: string) => {
    const lesson = lessons.find(l => l.id === lessonId);
    const newHorse = horses.find(h => h.id === newHorseId);
    if (!lesson || !newHorse) return { success: false, message: 'Clase o caballo no encontrado' };

    const oldHorse = horses.find(h => h.id === lesson.horseId);

    // Check fatigue of new horse
    const curMins = newHorse.currentDailyMinutes || 0;
    const maxMins = newHorse.maxDailyMinutes || 120;
    if (curMins + lesson.durationMinutes > maxMins) {
      return {
        success: false,
        message: `El caballo ${newHorse.name} ya tiene ${curMins}/${maxMins} min hoy. No puede tomar esta clase.`
      };
    }

    // Transfer minutes
    if (oldHorse) {
      setHorses(prev => prev.map(h => {
        if (h.id === oldHorse.id) {
          return {
            ...h,
            currentDailyMinutes: Math.max(0, (h.currentDailyMinutes || 0) - lesson.durationMinutes),
            currentDailyJumps: Math.max(0, (h.currentDailyJumps || 0) - lesson.estimatedJumps)
          };
        }
        if (h.id === newHorse.id) {
          return {
            ...h,
            currentDailyMinutes: (h.currentDailyMinutes || 0) + lesson.durationMinutes,
            currentDailyJumps: (h.currentDailyJumps || 0) + lesson.estimatedJumps
          };
        }
        return h;
      }));
    }

    setLessons(prev => prev.map(l => {
      if (l.id === lessonId) {
        return {
          ...l,
          horseId: newHorse.id,
          horseName: newHorse.name
        };
      }
      return l;
    }));

    return {
      success: true,
      message: `Caballo reemplazado exitosamente por ${newHorse.name}. Cargas recalculadas.`
    };
  };

  const addStudent = (studentData: Omit<Student, 'id'>) => {
    const newStudent: Student = {
      ...studentData,
      id: `st-${Date.now()}`
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const toggleTaskCompleted = (taskId: string) => {
    setGroomTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  const addExtraCharge = (invoiceId: string, charge: Omit<ExtraCharge, 'id' | 'billed'>) => {
    const newCharge: ExtraCharge = {
      ...charge,
      id: `c-${Date.now()}`,
      billed: true
    };

    setInvoices(prev => prev.map(inv => {
      if (inv.id === invoiceId) {
        return {
          ...inv,
          extraCharges: [...inv.extraCharges, newCharge],
          totalAmount: inv.totalAmount + charge.amount
        };
      }
      return inv;
    }));
  };

  const payInvoice = (invoiceId: string, paymentMethod: string) => {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setInvoices(prev => prev.map(inv => {
      if (inv.id === invoiceId) {
        return {
          ...inv,
          status: 'Pagado',
          paymentMethod,
          paidAt: now
        };
      }
      return inv;
    }));
  };

  const resetToMockData = () => {
    setHorses(INITIAL_HORSES);
    setStalls(INITIAL_STALLS);
    setLessons(INITIAL_LESSONS);
    setStudents(INITIAL_STUDENTS);
    setPoloMatch(INITIAL_POLO_MATCH);
    setInvoices(INITIAL_INVOICES);
    setGroomTasks(INITIAL_GROOM_TASKS);
    localStorage.clear();
  };

  return (
    <EquestrianContext.Provider
      value={{
        horses,
        stalls,
        lessons,
        students,
        poloMatch,
        invoices,
        groomTasks,
        currentRole,
        selectedHorseId,
        activeTab,
        searchQuery,
        activeTeacherName,
        setActiveTeacherName,
        setSearchQuery,
        setActiveTab,
        setCurrentRole,
        setSelectedHorseId,
        addHorse,
        updateHorse,
        deleteHorse,
        assignHorseToStall,
        unassignHorseFromStall,
        updateStallStatus,
        recordFarrierShoeing,
        addHealthRecord,
        bookSchoolLesson,
        completeLesson,
        switchLessonHorse,
        addStudent,
        toggleTaskCompleted,
        addExtraCharge,
        payInvoice,
        resetToMockData
      }}
    >
      {children}
    </EquestrianContext.Provider>
  );
};

export const useEquestrian = () => {
  const context = useContext(EquestrianContext);
  if (!context) {
    throw new Error('useEquestrian must be used within an EquestrianProvider');
  }
  return context;
};
