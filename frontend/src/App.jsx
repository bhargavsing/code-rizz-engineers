import { Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';

import Graph from './pages/Graph';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetail from './components/CourseDetail';
import WelcomeVideo from './pages/WelcomeVideo';
import Auth from './pages/Auth';
import LoadingScreen from './components/LoadingScreen';
import OAuthSuccess from './pages/OAuthSuccess';
import Practice from './pages/Practice';
import SolvePage from './pages/SolvePage';
import ProfilePage from './pages/ProfilePage.jsx';
import Navbar from './components/Navbar';
import AssistantBot from './components/AssistantBot';
import ContestsPage from './pages/ContestsPage.jsx';
import ContestRoomPage from './pages/ContestRoomPage.jsx';
import { useState, useEffect } from 'react';
import LeaderboardPage from './pages/LeaderboardPage.jsx';
import AdminCreateContest from './pages/AdminCreateContest.jsx';

function AppContent() {
  const location = useLocation();

  // Hide navbar on solve page
  const hideNavbar = location.pathname.startsWith('/solve/');

  return (
    <>
      {/* Global Navbar */}
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Solve Page */}
        <Route path="/solve/:questionId" element={<SolvePage />} />

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/welcome-video" element={<WelcomeVideo />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />
        <Route path="/contests" element={<ContestsPage />} />
        <Route path="/contests/:id" element={<ContestRoomPage />} />
        <Route path="/contests/:id/leaderboard" element={<LeaderboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin/create-contest" element={<AdminCreateContest />} />
        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/graph" element={
          <ProtectedRoute>
          <Graph />
          </ProtectedRoute>
          } />

        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses/:courseId"
          element={
            <ProtectedRoute>
              <CourseDetail />
            </ProtectedRoute>
          }
        />

        {/* Practice */}
        <Route path="/practice" element={<Practice />} />
      </Routes>

      {/* Global Assistant */}
      <AssistantBot />
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timeout);
  }, []);

  return loading ? (
    <LoadingScreen />
  ) : (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;