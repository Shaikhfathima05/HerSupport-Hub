import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navigation } from './components/layout/Navigation';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import Resources from './pages/Resources';
import Community from './pages/Community';
import Chat from './pages/Chat';
import Progress from './pages/Progress';
import Partners from './pages/Partners';
import NGOs from './pages/NGOs';
import MedicalSupport from './pages/MedicalSupport';
import Privacy from './components/Privacy';
import HealthTracker from './pages/HealthTracker';
import MentalWellness from './pages/MentalWellness';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  return <>{children}</>;
}

// Layout for authenticated pages (dashboard and related pages)
function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Navigation />
      <div className="ml-64 p-6 min-h-screen">
        {children}
      </div>
    </div>
  );
}

// Layout for public pages (home, login, register)
function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {children}
    </div>
  );
}

function AppContent() {
  const { user } = useAuth();
  
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={
        <PublicLayout>
          {user ? <Navigate to="/dashboard" /> : <Home />}
        </PublicLayout>
      } />
      
      <Route path="/login" element={
        <PublicLayout>
          {user ? <Navigate to="/dashboard" /> : <Login />}
        </PublicLayout>
      } />
      
      <Route path="/register" element={
        <PublicLayout>
          {user ? <Navigate to="/dashboard" /> : <Register />}
        </PublicLayout>
      } />
      
      <Route path="/privacy" element={
        <PublicLayout>
          <Privacy />
        </PublicLayout>
      } />

      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/health-tracker" element={
        <ProtectedRoute>
          <DashboardLayout>
            <HealthTracker />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/mental-wellness" element={
        <ProtectedRoute>
          <DashboardLayout>
            <MentalWellness />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/resources" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Resources />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/community" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Community />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/chat" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Chat />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/progress" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Progress />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/partners" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Partners />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/ngos" element={
        <ProtectedRoute>
          <DashboardLayout>
            <NGOs />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/medical-support" element={
        <ProtectedRoute>
          <DashboardLayout>
            <MedicalSupport />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      {/* Catch all route - redirect to home or dashboard */}
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;