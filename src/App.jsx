import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AdminProvider, useAdmin } from './context/AdminContext';
import AdminLayout from './components/layout/AdminLayout';
import Dashboard from './pages/Dashboard';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Testimonials from './pages/Testimonials';
import Enquiries from './pages/Enquiries';
import CVManager from './pages/CVManager';
import Profile from './pages/Profile';
import Login from './pages/Login';

// Protected Route Wrapper for Authenticated Admin Users
function ProtectedLayout() {
  const { isAuthenticated } = useAdmin();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

// Public Route Guard (Redirects to Dashboard if already logged in)
function PublicLogin() {
  const { isAuthenticated } = useAdmin();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Login />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Login Route */}
      <Route path="/login" element={<PublicLogin />} />

      {/* Protected Admin Routes */}
      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/enquiries" element={<Enquiries />} />
        <Route path="/messages" element={<Navigate to="/enquiries" replace />} />
        <Route path="/cv-manager" element={<CVManager />} />
        <Route path="/cv_manager" element={<Navigate to="/cv-manager" replace />} />
        <Route path="/settings" element={<Navigate to="/profile" replace />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Fallback Catch-all Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <AppRoutes />
    </AdminProvider>
  );
}
