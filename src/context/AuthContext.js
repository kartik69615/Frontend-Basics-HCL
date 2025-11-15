import React, { createContext, useState, useContext, useEffect } from 'react';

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

  useEffect(() => {
    // Check for stored JWT token on mount
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        // Check if token is expired (simple check - in production, decode JWT)
        const tokenExpiry = localStorage.getItem('tokenExpiry');
        if (tokenExpiry && new Date(tokenExpiry) > new Date()) {
          setUser(parsedUser);
        } else {
          // Token expired, clear storage
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('tokenExpiry');
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('tokenExpiry');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    try {
      // Simulate API call - in production, this would be a real API endpoint
      // For demo purposes, we'll create a mock token
      const mockToken = `mock-jwt-token-${Date.now()}`;
      const expiryTime = new Date();
      expiryTime.setHours(expiryTime.getHours() + 24); // 24 hour expiry
      
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split('@')[0],
        role: role || 'patient'
      };

      localStorage.setItem('token', mockToken);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('tokenExpiry', expiryTime.toISOString());
      
      // Log user action for security
      console.log(`[SECURITY LOG] User login: ${email}, Role: ${role || 'patient'}, Time: ${new Date().toISOString()}`);
      
      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  };

  const register = async (formData) => {
    try {
      // Simulate API call
      const mockToken = `mock-jwt-token-${Date.now()}`;
      const expiryTime = new Date();
      expiryTime.setHours(expiryTime.getHours() + 24);
      
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        email: formData.email,
        name: formData.name,
        role: formData.role || 'patient'
      };

      localStorage.setItem('token', mockToken);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('tokenExpiry', expiryTime.toISOString());
      
      // Log user action for security
      console.log(`[SECURITY LOG] User registration: ${formData.email}, Role: ${formData.role || 'patient'}, Consent: ${formData.consent}, Time: ${new Date().toISOString()}`);
      
      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    // Log user action
    if (user) {
      console.log(`[SECURITY LOG] User logout: ${user.email}, Time: ${new Date().toISOString()}`);
    }
    
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('tokenExpiry');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

