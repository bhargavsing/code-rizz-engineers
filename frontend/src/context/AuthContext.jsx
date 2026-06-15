import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const backendURL = import.meta.env.VITE_API_URL
    || (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://localhost:5000'
      : 'https://coderizzengineers12.onrender.com');
  const API_URL = `${backendURL.replace(/\/$/, '')}/api/auth`;

  // Configure axios to include credentials
  axios.defaults.withCredentials = true;
  const storedToken = localStorage.getItem('authToken');
  if (storedToken) {
    axios.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
  } else {
    delete axios.defaults.headers.common.Authorization;
  }

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get(`${API_URL}/me`);
        if (response.data.success) {
          setUser(response.data.user);
        }
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const register = async (name, email, password, passwordConfirm) => {
    try {
      setError(null);
      const response = await axios.post(`${API_URL}/register`, {
        name,
        email,
        password,
        passwordConfirm,
      });

      if (response.data.success) {
        setUser(response.data.user);
        return { success: true };
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      setError(message);
      return { success: false, message };
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      const response = await axios.post(`${API_URL}/login`, {
        email,
        password,
      });

      if (response.data.success) {
        setUser(response.data.user);
        return { success: true };
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      return { success: false, message };
    }
  };

  const logout = async () => {
    localStorage.removeItem('authToken');
    delete axios.defaults.headers.common.Authorization;
    try {
      await axios.post(`${API_URL}/logout`);
      setUser(null);
      setError(null);
      return { success: true };
    } catch (err) {
      return { success: false, message: 'Logout failed' };
    }
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Export hook directly to solve Navbar, Auth, and ProtectedRoute imports at once
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
