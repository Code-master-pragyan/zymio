import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // initial load

  useEffect(() => {
    refreshUser();
    
    // Listener for interceptor 401
    const handleUnauthorized = () => {
      localStorage.removeItem('zymio_token');
      setCurrentUser(null);
      setIsAuthenticated(false);
    };

    window.addEventListener('auth-unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth-unauthorized', handleUnauthorized);
  }, []);

  const refreshUser = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/auth/me');
      setCurrentUser(data.data.user);
      setIsAuthenticated(true);
    } catch (error) {
      localStorage.removeItem('zymio_token');
      setCurrentUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data.data.token) {
        localStorage.setItem('zymio_token', data.data.token);
      }
      setCurrentUser(data.data.user);
      setIsAuthenticated(true);
      toast.success(data.message || 'Logged in successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      return false;
    }
  };

  const register = async (userData) => {
    try {
      const { data } = await api.post('/auth/register', userData);
      if (data.data.token) {
        localStorage.setItem('zymio_token', data.data.token);
      }
      setCurrentUser(data.data.user);
      setIsAuthenticated(true);
      toast.success(data.message || 'Registration successful');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return false;
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
      localStorage.removeItem('zymio_token');
      setCurrentUser(null);
      setIsAuthenticated(false);
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Failed to log out');
    }
  };

  const value = {
    currentUser,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    refreshUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
