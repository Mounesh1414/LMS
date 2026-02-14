import React, { createContext, useState, useCallback, useEffect } from 'react';
import { authAPI } from '../services/api';
import { STORAGE_KEYS, USER_ROLES } from '../constants/config';

export const AuthContext = createContext(null);

/**
 * AuthProvider component that manages authentication state
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setLoading(true);
        const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
        const token = localStorage.getItem(STORAGE_KEYS.TOKEN);

        if (token && storedUser) {
          setUser(JSON.parse(storedUser));
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Login user
   */
  const login = useCallback(async (email, password) => {
    setError(null);
    setLoading(true);

    try {
      const response = await authAPI.login(email, password);
      const user = response?.user ?? response;
      if (!user || !user.role) {
        throw new Error('Invalid response from server');
      }
      setUser(user);
      setIsAuthenticated(true);
      return { user, role: user.role };
    } catch (err) {
      const errorMessage = err.message || 'Login failed. Please try again.';
      setError(errorMessage);
      setUser(null);
      setIsAuthenticated(false);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Register new user
   */
  const register = useCallback(async (userData) => {
    setError(null);
    setLoading(true);

    try {
      const response = await authAPI.register(userData);
      return response;
    } catch (err) {
      const errorMessage = err.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Logout user
   */
  const logout = useCallback(async () => {
    try {
      await authAPI.logout();
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
    } catch (err) {
      console.error('Error during logout:', err);
    }
  }, []);

  /**
   * Update user profile
   */
  const updateProfile = useCallback(async (updatedData) => {
    setError(null);

    try {
      const response = await authAPI.getProfile();
      const updatedUser = { ...user, ...updatedData, ...response };
      setUser(updatedUser);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
      return updatedUser;
    } catch (err) {
      const errorMessage = err.message || 'Failed to update profile.';
      setError(errorMessage);
      throw err;
    }
  }, [user]);

  /**
   * Change password
   */
  const changePassword = useCallback(async (oldPassword, newPassword) => {
    setError(null);

    try {
      await authAPI.changePassword(oldPassword, newPassword);
      return true;
    } catch (err) {
      const errorMessage = err.message || 'Failed to change password.';
      setError(errorMessage);
      throw err;
    }
  }, []);

  /**
   * Forgot password
   */
  const forgotPassword = useCallback(async (email) => {
    setError(null);

    try {
      await authAPI.forgotPassword(email);
      return true;
    } catch (err) {
      const errorMessage = err.message || 'Failed to process forgot password request.';
      setError(errorMessage);
      throw err;
    }
  }, []);

  /**
   * Reset password
   */
  const resetPassword = useCallback(async (token, newPassword) => {
    setError(null);

    try {
      await authAPI.resetPassword(token, newPassword);
      return true;
    } catch (err) {
      const errorMessage = err.message || 'Failed to reset password.';
      setError(errorMessage);
      throw err;
    }
  }, []);

  /**
   * Check if user has specific role
   */
  const hasRole = useCallback((role) => {
    if (!user) return false;
    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    return user.role === role;
  }, [user]);

  /**
   * Check if user has permission
   */
  const hasPermission = useCallback((permission) => {
    if (!user) return false;
    if (!Array.isArray(user.permissions)) return false;
    return user.permissions.includes(permission);
  }, [user]);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    user,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    hasRole,
    hasPermission,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook to use AuthContext
 */
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
