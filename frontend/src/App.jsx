import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Timeline from './pages/Timeline';
import KnowledgeGraph from './pages/KnowledgeGraph';
import Search from './pages/Search';
import Assistant from './pages/Assistant';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

// Layout
import Layout from './components/layout/Layout';

// -------------------------------------------------------------------
// Protected route wrapper — redirects to login if not authenticated
// -------------------------------------------------------------------
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

// -------------------------------------------------------------------
// Auto-redirect: logged-in users see dashboard, others see landing
// -------------------------------------------------------------------
function Home() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return isAuthenticated
    ? <Navigate to="/dashboard" replace />
    : <Navigate to="/landing" replace />;
}

function AppRoutes() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route
        path="/landing"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Landing />}
      />
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
      />

      {/* Protected routes with sidebar layout */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="upload" element={<Upload />} />
        <Route path="timeline" element={<Timeline />} />
        <Route path="knowledge-graph" element={<KnowledgeGraph />} />
        <Route path="search" element={<Search />} />
        <Route path="assistant" element={<Assistant />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      {/* 404 catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
