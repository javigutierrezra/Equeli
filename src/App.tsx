import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { isSupabaseConfigured } from './lib/supabase';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { FeaturesPage } from './pages/FeaturesPage';
import { TeachersPage } from './pages/TeachersPage';
import { StudentsPage } from './pages/StudentsPage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { DemoPage } from './pages/DemoPage';
import { AuthPage } from './pages/AuthPage';
import { OnboardingClubPage } from './pages/OnboardingClubPage';
import { JoinClubPage } from './pages/JoinClubPage';
import { MobileAppShell } from './pages/MobileAppShell';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 30,
      retry: 1,
    },
  },
});

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ProtectedAppRoute: React.FC = () => {
  const { user, activeClub, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center text-sm font-semibold text-[#650D1B]">
        Cargando Equeli...
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (!activeClub) return <Navigate to="/onboarding" replace />;

  return <MobileAppShell />;
};

const ProtectedOnboardingRoute: React.FC = () => {
  const { user, activeClub, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (activeClub) return <Navigate to="/app" replace />;
  return <OnboardingClubPage />;
};

export function App() {
  return (
    <ErrorBoundary fallbackTitle="Error general en Equeli">
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          {!isSupabaseConfigured && (
            <div className="bg-[#FFF5DF] border-b border-[#E9E0D5] text-[#400810] text-xs text-center py-2 px-4 font-semibold">
              Entorno local sin Supabase: la web comercial y la demo interactiva (<code>/demo</code>) funcionan sin registro.
            </div>
          )}
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/funcionalidades" element={<FeaturesPage />} />
              <Route path="/profesores" element={<TeachersPage />} />
              <Route path="/alumnos" element={<StudentsPage />} />
              <Route path="/precios" element={<PricingPage />} />
              <Route path="/contacto" element={<ContactPage />} />
              <Route path="/preguntas-frecuentes" element={<FaqPage />} />
              <Route path="/demo" element={<DemoPage />} />
              <Route path="/login" element={<AuthPage initialMode="login" />} />
              <Route path="/registro" element={<AuthPage initialMode="register" />} />
              <Route path="/auth" element={<Navigate to="/login" replace />} />
              <Route path="/join/:token" element={<JoinClubPage />} />
              <Route path="/onboarding" element={<ProtectedOnboardingRoute />} />
              <Route path="/app/*" element={<ProtectedAppRoute />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
