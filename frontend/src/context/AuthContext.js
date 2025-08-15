import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Set auth token
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      loadUser();
    } else {
      delete axios.defaults.headers.common['Authorization'];
      setIsAuthenticated(false);
      setUser(null);
      setLoading(false);
    }
  }, [token]);

  // Load user
  const loadUser = async () => {
    try {
      const res = await axios.get('/api/auth/me');
      setUser(res.data.data);
      setIsAuthenticated(true);
      setLoading(false);
    } catch (err) {
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
      setIsAuthenticated(false);
      setLoading(false);
      setError(err.response?.data?.message || 'An error occurred');
    }
  };

  // Register user
  const register = async (formData) => {
    try {
      setLoading(true);
      const res = await axios.post('/api/auth/register', formData);
      toast.success(res.data.message);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      toast.error(err.response?.data?.message || 'Registration failed');
      setLoading(false);
      return false;
    }
  };

  // Login user
  const login = async (formData) => {
    try {
      setLoading(true);
      const res = await axios.post('/api/auth/login', formData);
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setIsAuthenticated(true);
      setLoading(false);
      toast.success('Login successful');
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      toast.error(err.response?.data?.message || 'Login failed');
      setLoading(false);
      return false;
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    toast.info('Logged out successfully');
  };

  // Forgot password
  const forgotPassword = async (email) => {
    try {
      setLoading(true);
      const res = await axios.post('/api/auth/forgot-password', { email });
      toast.success(res.data.message);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send reset email');
      toast.error(err.response?.data?.message || 'Failed to send reset email');
      setLoading(false);
      return false;
    }
  };

  // Reset password
  const resetPassword = async (password, token) => {
    try {
      setLoading(true);
      const res = await axios.put(`/api/auth/reset-password/${token}`, { password });
      toast.success(res.data.message);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
      toast.error(err.response?.data?.message || 'Failed to reset password');
      setLoading(false);
      return false;
    }
  };

  // Verify email
  const verifyEmail = async (token) => {
    try {
      setLoading(true);
      const res = await axios.get(`/api/auth/verify-email/${token}`);
      toast.success(res.data.message);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to verify email');
      toast.error(err.response?.data?.message || 'Failed to verify email');
      setLoading(false);
      return false;
    }
  };

  // Update profile
  const updateProfile = async (formData) => {
    try {
      setLoading(true);
      const res = await axios.put('/api/users/profile', formData);
      setUser(res.data.data);
      toast.success('Profile updated successfully');
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
      toast.error(err.response?.data?.message || 'Failed to update profile');
      setLoading(false);
      return false;
    }
  };

  // Update password
  const updatePassword = async (formData) => {
    try {
      setLoading(true);
      const res = await axios.put('/api/auth/update-password', formData);
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      toast.success(res.data.message);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password');
      toast.error(err.response?.data?.message || 'Failed to update password');
      setLoading(false);
      return false;
    }
  };

  // Clear errors
  const clearErrors = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        loading,
        error,
        register,
        login,
        logout,
        forgotPassword,
        resetPassword,
        verifyEmail,
        updateProfile,
        updatePassword,
        clearErrors,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;