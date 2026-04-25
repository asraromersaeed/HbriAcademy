import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Login from './pages/Login';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Courses from './pages/Courses';
import CourseView from './pages/CourseView';
import LiveClasses from './pages/LiveClasses';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';

function ProtectedRoute({ children, requireAdmin }: { children: React.ReactNode, requireAdmin?: boolean }) {
  const { user, profile, loading } = useAuth();
  
  // If we have a user but profile is still loading, we might want to allow 
  // bypassing if it's the known developer email for the admin routes.
  const isDev = user?.email?.toLowerCase() === 'asraromer2018hacker@gmail.com';

  if (loading && !isDev) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-brand-dark transition-colors duration-300">
       <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-brand-gold border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 font-medium animate-pulse">Checking credentials...</p>
       </div>
    </div>
  );

  if (!user) return <Navigate to="/login" replace />;
  
  if (requireAdmin && profile?.role !== 'admin' && !isDev) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}

function DashboardRouter() {
  const { user, profile, loading } = useAuth();
  
  if (loading) return (
    <div className="p-12 text-center text-gray-500 font-medium">Loading your workspace...</div>
  );

  const isAdmin = profile?.role === 'admin' || user?.email?.toLowerCase() === 'asraromer2018hacker@gmail.com';
  return isAdmin ? <Admin /> : <Dashboard />;
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-brand-dark font-sans text-brand-dark dark:text-gray-100 transition-colors duration-300">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:courseId" element={<CourseView />} />
                <Route path="/live-classes" element={<LiveClasses />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/login" element={<Login />} />
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <DashboardRouter />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/*" 
                  element={
                    <ProtectedRoute requireAdmin>
                      <Admin />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
