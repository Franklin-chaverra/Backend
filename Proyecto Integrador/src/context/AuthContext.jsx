import React, { createContext, useContext, useState, useEffect } from 'react';
import authApi from '../api/authApi.js';


const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      try {
        const response = await authApi.getCurrentUser();
        setUser(response.data);
      } catch (error) {
        // Check localStorage as fallback
        const localUser = localStorage.getItem('conciliaYa_user');
        if (localUser) {
          setUser(JSON.parse(localUser));
        }
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    // Check dark mode
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const login = async (credentials) => {
    try {
      const response = await authApi.login(credentials);
      // Asegurar consistencia: algunos flujos dependen de localStorage.token
      if (response?.data?.token) {
        localStorage.setItem('token', response.data.token);
      }
      if (response?.data?.user) {
        localStorage.setItem('userSession', JSON.stringify(response.data.user));
        setUser(response.data.user);
      }
      return response.data;
    } catch (error) {
      // Sin fallback: el backend debe autenticar y entregar token
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      // Try backend first
      const response = await authApi.register(userData);
      return response.data;
    } catch (error) {
      // Sin fallback: el registro debe responder token para poder autenticarse
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
      setUser(null);
    } catch (error) {
      // Force logout anyway
      setUser(null);
    }
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    darkMode,
    toggleDarkMode
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
