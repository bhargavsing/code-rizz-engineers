import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetail from './components/CourseDetail';
import WelcomeVideo from './pages/WelcomeVideo';
import Auth from './pages/Auth';
import LoadingScreen from './components/LoadingScreen';
import { useState, useEffect } from 'react';
import OAuthSuccess from './pages/OAuthSuccess';
import Practice from './pages/Practice';
import Navbar from './components/Navbar'; 
import AssistantBot from './components/AssistantBot'; // 🤖 1. Imported your AI bot here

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
      {/* Navbar displays globally on all layouts */}
      <Navbar /> 

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/welcome-video" element={<WelcomeVideo />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/courses" element={
          <ProtectedRoute><Courses /></ProtectedRoute>
        } />

        {/* Individual course route — e.g. /courses/spring-boot-0-to-100 */}
        <Route path="/courses/:courseId" element={
          <ProtectedRoute><CourseDetail /></ProtectedRoute>
        } />

        <Route path="/practice" element={
          <ProtectedRoute><Practice /></ProtectedRoute>
        } />
      </Routes>

      {/* 🤖 2. Placed the bot here so it sits on top of all pages and persists history during routing updates */}
      <AssistantBot />
    </AuthProvider>
  );
}

export default App;