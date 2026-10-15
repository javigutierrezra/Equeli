import React, { useState } from 'react';
import { EqueliProvider, useEqueli } from './context/EqueliContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LandingPage } from './components/landing/LandingPage';
import { LoginModal } from './components/auth/LoginModal';
import { AppLayout } from './components/layout/AppLayout';

// Admin views
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminHorses } from './components/admin/AdminHorses';
import { AdminStudents } from './components/admin/AdminStudents';
import { AdminTeachers } from './components/admin/AdminTeachers';
import { AdminLessons } from './components/admin/AdminLessons';
import { AdminPayments } from './components/admin/AdminPayments';
import { AdminWhatsAppReminders } from './components/admin/AdminWhatsAppReminders';
import { AdminReports } from './components/admin/AdminReports';
import { AdminSettings } from './components/admin/AdminSettings';

// Teacher views
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { TeacherCalendar } from './components/teacher/TeacherCalendar';
import { TeacherLessons } from './components/teacher/TeacherLessons';
import { TeacherStudents } from './components/teacher/TeacherStudents';
import { TeacherHorses } from './components/teacher/TeacherHorses';

// Student views
import { StudentPortalView } from './components/student/StudentPortalView';

// Modals
import { NewHorseModal } from './components/modals/NewHorseModal';
import { NewStudentModal } from './components/modals/NewStudentModal';
import { NewTeacherModal } from './components/modals/NewTeacherModal';
import { NewLessonModal } from './components/modals/NewLessonModal';
import { NewPaymentModal } from './components/modals/NewPaymentModal';

const MainNavigator: React.FC = () => {
  const { currentView, userRole, activeAdminTab, activeTeacherTab } = useEqueli();

  // Modal States
  const [isNewHorseModalOpen, setIsNewHorseModalOpen] = useState(false);
  const [isNewStudentModalOpen, setIsNewStudentModalOpen] = useState(false);
  const [isNewTeacherModalOpen, setIsNewTeacherModalOpen] = useState(false);
  const [isNewLessonModalOpen, setIsNewLessonModalOpen] = useState(false);
  const [isNewPaymentModalOpen, setIsNewPaymentModalOpen] = useState(false);

  // 1. Landing View
  if (currentView === 'landing') {
    return (
      <ErrorBoundary fallbackTitle="Detalle al cargar la página pública">
        <LandingPage />
      </ErrorBoundary>
    );
  }

  // 2. Login View
  if (currentView === 'login') {
    return (
      <ErrorBoundary fallbackTitle="Detalle al cargar el acceso">
        <LoginModal />
      </ErrorBoundary>
    );
  }

  // 3. SaaS Application View (Admin, Teacher or Student Portal)
  return (
    <>
      <AppLayout>
        {userRole === 'admin' && (
          <ErrorBoundary fallbackTitle="Detalle al cargar este módulo administrativo">
            {activeAdminTab === 'dashboard' && <AdminDashboard />}
            {activeAdminTab === 'horses' && <AdminHorses onOpenNewHorse={() => setIsNewHorseModalOpen(true)} />}
            {activeAdminTab === 'students' && <AdminStudents onOpenNewStudent={() => setIsNewStudentModalOpen(true)} />}
            {activeAdminTab === 'teachers' && <AdminTeachers onOpenNewTeacher={() => setIsNewTeacherModalOpen(true)} />}
            {activeAdminTab === 'lessons' && <AdminLessons onOpenNewLesson={() => setIsNewLessonModalOpen(true)} />}
            {activeAdminTab === 'payments' && <AdminPayments onOpenNewPayment={() => setIsNewPaymentModalOpen(true)} />}
            {activeAdminTab === 'reports' && <AdminReports />}
            {activeAdminTab === 'whatsapp' && <AdminWhatsAppReminders />}
            {activeAdminTab === 'settings' && <AdminSettings />}
            {/* Fallback if an obsolete tab name was selected */}
            {!['dashboard', 'horses', 'students', 'teachers', 'lessons', 'payments', 'reports', 'whatsapp', 'settings'].includes(activeAdminTab) && (
              <AdminDashboard />
            )}
          </ErrorBoundary>
        )}

        {userRole === 'teacher' && (
          <ErrorBoundary fallbackTitle="Detalle al cargar este módulo del profesor">
            {activeTeacherTab === 'dashboard' && <TeacherDashboard />}
            {activeTeacherTab === 'calendar' && <TeacherCalendar />}
            {activeTeacherTab === 'lessons' && <TeacherLessons />}
            {activeTeacherTab === 'students' && <TeacherStudents />}
            {activeTeacherTab === 'horses' && <TeacherHorses />}
            {/* Fallback if an obsolete tab name was selected */}
            {!['dashboard', 'calendar', 'lessons', 'students', 'horses'].includes(activeTeacherTab) && (
              <TeacherDashboard />
            )}
          </ErrorBoundary>
        )}

        {userRole === 'student' && (
          <ErrorBoundary fallbackTitle="Detalle al cargar el portal del jinete">
            <StudentPortalView />
          </ErrorBoundary>
        )}
      </AppLayout>

      {/* Global Modals */}
      <NewHorseModal
        isOpen={isNewHorseModalOpen}
        onClose={() => setIsNewHorseModalOpen(false)}
      />
      <NewStudentModal
        isOpen={isNewStudentModalOpen}
        onClose={() => setIsNewStudentModalOpen(false)}
      />
      <NewTeacherModal
        isOpen={isNewTeacherModalOpen}
        onClose={() => setIsNewTeacherModalOpen(false)}
      />
      <NewLessonModal
        isOpen={isNewLessonModalOpen}
        onClose={() => setIsNewLessonModalOpen(false)}
      />
      <NewPaymentModal
        isOpen={isNewPaymentModalOpen}
        onClose={() => setIsNewPaymentModalOpen(false)}
      />
    </>
  );
};

export function App() {
  return (
    <ErrorBoundary fallbackTitle="Error general en la plataforma Equeli">
      <EqueliProvider>
        <MainNavigator />
      </EqueliProvider>
    </ErrorBoundary>
  );
}

export default App;
