import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

interface AuthContextType {
  token: string | null;
  login: (code: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);

  // Function to exchange authorization code for tokens
  const login = async (code: string) => {
    try {
      const response = await axios.post('/api/auth/token', { code });
      setToken(response.data.access_token);
      // Refresh token handled by HttpOnly cookie
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  };

  const logout = () => {
    setToken(null);
    // Additional logout logic like clearing cookies can be added here
  };

  // Token renewal logic (silent refresh)
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const response = await axios.post('/api/auth/refresh');
        setToken(response.data.access_token);
      } catch (error) {
        console.error('Token refresh failed', error);
        setToken(null);
      }
    }, 15 * 60 * 1000); // Refresh every 15 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
