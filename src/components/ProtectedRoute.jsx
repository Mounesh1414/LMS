import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Protected Route component that checks authentication and authorization
 * @param {String|Array} allowedRoles - Role(s) allowed to access the route
 * @param {String} fallbackPath - Path to redirect if unauthorized
 */
const ProtectedRoute = ({ 
  allowedRoles, 
  fallbackPath = '/login' 
}) => {
  const { isAuthenticated, user, loading } = useAuth();

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to={fallbackPath} replace />;
  }

  // Check role-based access
  if (allowedRoles) {
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    if (!roles.includes(user.role)) {
      return <Navigate to="/login" replace />;
    }
  }

  // Authorized - render nested routes
  return <Outlet />;
};

export default ProtectedRoute;
