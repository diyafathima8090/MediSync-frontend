import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { initiateSocketConnection, disconnectSocket } from '../sockets/socket';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Auto-login on mount if token exists
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          // Verify token by fetching user profile
          const res = await api.get('/auth/profile');
          setUser(res.data.data.user);
          setIsAuthenticated(true);
          initiateSocketConnection(token);
        } catch (error) {
          console.error('Auto login failed:', error);
          localStorage.removeItem('accessToken');
        }
      }
      setLoading(false);
    };

    checkAuth();

    // Listen for cross-tab token changes to prevent desync
    const handleStorageChange = (e) => {
      if (e.key === 'accessToken') {
        if (!e.newValue) {
          // Token was removed in another tab
          setUser(null);
          setIsAuthenticated(false);
          disconnectSocket();
        } else if (e.newValue !== e.oldValue) {
          // Token changed in another tab, re-verify to sync state
          checkAuth();
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = (userData, accessToken) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('accessToken', accessToken);
    initiateSocketConnection(accessToken);
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('accessToken');
      disconnectSocket();
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
