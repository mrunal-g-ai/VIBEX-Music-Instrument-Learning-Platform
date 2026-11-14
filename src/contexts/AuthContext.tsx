import React, { createContext, useContext, useState, useEffect } from 'react';
import { InstrumentType } from '../types/vibex';

interface OnboardingData {
  name: string;
  experienceLevel: string;
  primaryGoal: string;
  practiceDuration: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  onboardingData: OnboardingData | null;
  login: (data: OnboardingData) => void;
  logout: () => void;
  hasCompletedOnboarding: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem('vibex_auth');
      if (savedAuth) {
        const parsed = JSON.parse(savedAuth);
        if (parsed.isAuthenticated) {
          setIsAuthenticated(true);
          setOnboardingData(parsed.onboardingData || null);
        }
      }
    } catch (e) {
      console.error('Failed to restore auth state', e);
    }
    setIsInitializing(false);
  }, []);

  const login = (data: OnboardingData) => {
    setIsAuthenticated(true);
    setOnboardingData(data);
    try {
      localStorage.setItem('vibex_auth', JSON.stringify({
        isAuthenticated: true,
        onboardingData: data
      }));
    } catch (e) {
      console.error('Failed to save auth state', e);
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setOnboardingData(null);
    try {
      localStorage.removeItem('vibex_auth');
    } catch (e) {
      console.error('Failed to clear auth state', e);
    }
  };

  if (isInitializing) {
    return <div className="min-h-screen bg-[#0D0E17]" />; // Loading shell
  }

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      onboardingData,
      login,
      logout,
      hasCompletedOnboarding: isAuthenticated && !!onboardingData
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
