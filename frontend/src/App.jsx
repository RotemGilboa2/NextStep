import React, { Suspense } from 'react';
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProtectedRoute from '@/components/ProtectedRoute';

import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';

import Welcome from '@/pages/Welcome';
import CareerMap from '@/pages/CareerMap';
import CareerDiscovery from '@/pages/CareerDiscovery';
import CVBuilder from '@/pages/CVBuilder';
import CareerMentor from '@/pages/CareerMentor';
import Profile from '@/pages/Profile';
import AdminDashboard from '@/pages/AdminDashboard';
import AppLayout from '@/components/AppLayout';
import CalendarPage from '@/pages/Calendar';
import JobTrackerPage from '@/pages/JobTracker';
import Contacts from '@/pages/Contacts';

// Dev-only: excluded from production builds by Vite's dead-code elimination
const BackendTest = import.meta.env.DEV
  ? React.lazy(() => import('@/pages/dev/BackendTest'))
  : null;

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground font-medium font-heading">NextStep</p>
        </div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    }
  }

  return (
    <Routes>
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/welcome" replace />} />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<CareerMap />} />
          <Route path="/career-discovery" element={<CareerDiscovery />} />
          <Route path="/cv-builder" element={<CVBuilder />} />
          <Route path="/mentor" element={<CareerMentor />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/job-tracker" element={<JobTrackerPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/contacts" element={<Contacts />} />
          {import.meta.env.DEV && BackendTest && (
            <Route path="/backend-test" element={
              <Suspense fallback={null}><BackendTest /></Suspense>
            } />
          )}
        </Route>
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App