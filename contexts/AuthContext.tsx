'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';
import { isAuthenticated, clearAuthTokens, getAccessToken, decodeJWT } from '@/lib/auth';
import { usersAPI } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => void;
  logout: () => void;
  isAuth: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      if (isAuthenticated()) {
        // Try to get user info from API
        try {
          const response = await usersAPI.getMe();
          setUser(response.data);
          setIsAuth(true);
  } catch {
          // Fallback: decode from JWT
          const token = getAccessToken();
          if (token) {
            const decoded = decodeJWT(token);
            if (decoded && typeof decoded === 'object' && decoded !== null) {
              const d = decoded as Record<string, unknown>;
              setUser({
                id: (d['sub'] as string) || (d['userId'] as string) || '1',
                email: (d['email'] as string) || 'user@example.com',
                name: (d['name'] as string) || 'Demo User',
                role: ((d['role'] as string) || 'agent') as User['role'],
              });
              setIsAuth(true);
            }
          }
        }
      } else {
        setIsAuth(false);
        setUser(null);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setIsAuth(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = () => {
    // This will be handled by OAuth2 flow
    window.location.href = '/login';
  };

  const logout = () => {
    clearAuthTokens();
    setUser(null);
    setIsAuth(false);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
