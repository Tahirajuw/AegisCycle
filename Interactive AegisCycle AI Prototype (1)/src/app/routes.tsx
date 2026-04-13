import { createBrowserRouter, Navigate } from 'react-router';
import Landing from './pages/Landing';
import About from './pages/About';
import Features from './pages/Features';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import FAQ from './pages/FAQ';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AuthCallback from './pages/AuthCallback';
import AdminDashboard from './pages/AdminDashboard';
import AnalystDashboard from './pages/AnalystDashboard';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useAuth } from './context/AuthContext';

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function ProtectedRoute({ children, requiredRole }: { children: React.ReactNode; requiredRole?: 'admin' | 'security-analyst' }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    // Redirect to appropriate dashboard if wrong role
    if (user?.role === 'admin') {
      return <Navigate to="/admin-dashboard" replace />;
    } else {
      return <Navigate to="/analyst-dashboard" replace />;
    }
  }

  return <>{children}</>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout><Landing /></PublicLayout>
  },
  {
    path: '/about',
    element: <PublicLayout><About /></PublicLayout>
  },
  {
    path: '/features',
    element: <PublicLayout><Features /></PublicLayout>
  },
  {
    path: '/contact',
    element: <PublicLayout><Contact /></PublicLayout>
  },
  {
    path: '/pricing',
    element: <PublicLayout><Pricing /></PublicLayout>
  },
  {
    path: '/faq',
    element: <PublicLayout><FAQ /></PublicLayout>
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/signup',
    element: <Signup />
  },
  {
    path: '/auth/callback',
    element: <AuthCallback />
  },
  {
    path: '/admin-dashboard',
    element: <ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>
  },
  {
    path: '/analyst-dashboard',
    element: <ProtectedRoute requiredRole="security-analyst"><AnalystDashboard /></ProtectedRoute>
  },
  // Redirect old dashboard route to login
  {
    path: '/dashboard',
    element: <Navigate to="/login" replace />
  },
  {
    path: '*',
    element: <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#050F22] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-4">404</h1>
          <p className="text-xl text-gray-400 mb-6">Page not found</p>
          <a href="/" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white font-semibold">
            Return Home
          </a>
        </div>
      </div>
    </PublicLayout>
  }
]);