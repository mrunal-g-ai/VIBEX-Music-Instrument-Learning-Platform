/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { InstrumentType } from '../types/vibex';
import {
  clearInstrumentPreferenceCache,
  normalizeInstrumentPreference,
  parseInstrumentStrict,
  setCachedInstrument,
} from '../services/instrumentPreferenceService';
import {
  fetchCurrentAuthUser,
  getAuthToken,
  loginBackendAccount,
  registerBackendAccount,
  setAuthToken,
  setSavedProfileAvatar,
} from '../services/vibexApiClient';

export interface OnboardingData {
  name: string;
  email?: string;
  experienceLevel: string;
  primaryGoal: string;
  practiceDuration: string;
  selectedInstrument?: InstrumentType;
}

export interface RegisterInput extends OnboardingData {
  email: string;
  password: string;
  selectedInstrument: InstrumentType;
}

export interface SignInInput {
  email: string;
  password: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
  instrument?: InstrumentType;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isInitializing: boolean;
  onboardingData: OnboardingData | null;
  serverSelectedInstrument: InstrumentType | null;
  login: (data: OnboardingData) => void;
  registerAccount: (input: RegisterInput) => Promise<AuthResult>;
  signInAccount: (input: SignInInput) => Promise<AuthResult>;
  logout: () => void;
  hasCompletedOnboarding: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function persistAuthSnapshot(data: OnboardingData): void {
  try {
    localStorage.setItem(
      'vibex_auth',
      JSON.stringify({
        isAuthenticated: true,
        onboardingData: data,
      })
    );
  } catch (e) {
    console.error('Failed to save auth state', e);
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [serverSelectedInstrument, setServerSelectedInstrument] =
    useState<InstrumentType | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let mounted = true;
    const bootstrapAuth = async () => {
      try {
        const savedAuth = localStorage.getItem('vibex_auth');
        if (savedAuth) {
          const parsed = JSON.parse(savedAuth);
          if (parsed.isAuthenticated) {
            setIsAuthenticated(true);
            setOnboardingData(parsed.onboardingData || null);
            const cachedInst = parseInstrumentStrict(
              parsed.onboardingData?.selectedInstrument
            );
            if (cachedInst) {
              setServerSelectedInstrument(cachedInst);
            }
          }
        }

        const token = getAuthToken();
        if (token) {
          const meRes = await fetchCurrentAuthUser();
          if (!mounted) return;
          if (meRes.ok && meRes.data) {
            const authInst = meRes.data.selected_instrument
              ? normalizeInstrumentPreference(meRes.data.selected_instrument)
              : null;
            setIsAuthenticated(true);
            if (meRes.data.avatar_url) {
              setSavedProfileAvatar(meRes.data.avatar_url);
            }
            if (authInst) {
              setCachedInstrument(authInst, true);
              setServerSelectedInstrument(authInst);
            }
            setOnboardingData((prev) => {
              const merged: OnboardingData = {
                name: meRes.data?.name || prev?.name || 'Musician',
                email: meRes.data?.email || prev?.email,
                experienceLevel:
                  meRes.data?.experience_level || prev?.experienceLevel || 'Beginner',
                primaryGoal: prev?.primaryGoal || 'Play songs',
                practiceDuration: prev?.practiceDuration || '20m',
                selectedInstrument: authInst || prev?.selectedInstrument,
              };
              persistAuthSnapshot(merged);
              return merged;
            });
          } else if (meRes.status === 401) {
            // Invalid/expired backend JWT token
            setAuthToken(null);
            localStorage.removeItem('vibex_auth');
            clearInstrumentPreferenceCache();
            setIsAuthenticated(false);
            setOnboardingData(null);
            setServerSelectedInstrument(null);
          }
        }
      } catch (e) {
        console.error('Failed to restore auth state', e);
      } finally {
        if (mounted) {
          setIsInitializing(false);
        }
      }
    };

    void bootstrapAuth();
    return () => {
      mounted = false;
    };
  }, []);

  const login = useCallback((data: OnboardingData) => {
    setIsAuthenticated(true);
    setOnboardingData(data);
    if (data.selectedInstrument) {
      setCachedInstrument(data.selectedInstrument, true);
      setServerSelectedInstrument(data.selectedInstrument);
    }
    persistAuthSnapshot(data);
  }, []);

  const registerAccount = useCallback(async (input: RegisterInput): Promise<AuthResult> => {
    const chosen = normalizeInstrumentPreference(input.selectedInstrument);
    const res = await registerBackendAccount({
      name: input.name,
      email: input.email,
      password: input.password,
      selected_instrument: chosen,
      experience_level: input.experienceLevel || 'Beginner',
    });

    if (res.ok && res.data) {
      const serverInst = normalizeInstrumentPreference(
        res.data.user.selected_instrument || chosen
      );
      setCachedInstrument(serverInst, true);
      setServerSelectedInstrument(serverInst);
      const profileSnapshot: OnboardingData = {
        name: res.data.user.name || input.name,
        email: res.data.user.email || input.email,
        experienceLevel: input.experienceLevel || 'Beginner',
        primaryGoal: input.primaryGoal || 'Play songs',
        practiceDuration: input.practiceDuration || '20m',
        selectedInstrument: serverInst,
      };
      setOnboardingData(profileSnapshot);
      persistAuthSnapshot(profileSnapshot);
      setIsAuthenticated(true);
      window.dispatchEvent(new CustomEvent('vibex:auth-updated'));
      return { ok: true, instrument: serverInst };
    }

    if (res.offline) {
      // Allow local progress continuity only if backend server is offline
      setCachedInstrument(chosen, true);
      setServerSelectedInstrument(chosen);
      const snapshot: OnboardingData = {
        name: input.name || 'Musician',
        email: input.email,
        experienceLevel: input.experienceLevel || 'Beginner',
        primaryGoal: input.primaryGoal || 'Play songs',
        practiceDuration: input.practiceDuration || '20m',
        selectedInstrument: chosen,
      };
      setOnboardingData(snapshot);
      persistAuthSnapshot(snapshot);
      setIsAuthenticated(true);
      window.dispatchEvent(new CustomEvent('vibex:auth-updated'));
      return { ok: true, instrument: chosen };
    }

    return {
      ok: false,
      error: res.error || 'Could not create account. Please check your details.',
    };
  }, []);

  const signInAccount = useCallback(async (input: SignInInput): Promise<AuthResult> => {
    const res = await loginBackendAccount({
      email: input.email,
      password: input.password,
    });

    if (!res.ok || !res.data) {
      return {
        ok: false,
        error: res.error || 'Invalid email or password.',
      };
    }

    const userInst = normalizeInstrumentPreference(
      res.data.user?.selected_instrument || 'guitar'
    );
    setCachedInstrument(userInst, true);
    setServerSelectedInstrument(userInst);
    if (res.data.user?.avatar_url) {
      setSavedProfileAvatar(res.data.user.avatar_url);
    }

    const snapshot: OnboardingData = {
      name: res.data.user?.name || res.data.user?.username || input.email.split('@')[0],
      email: res.data.user?.email || input.email,
      experienceLevel: res.data.user?.experience_level || 'Beginner',
      primaryGoal: 'Play songs',
      practiceDuration: '20m',
      selectedInstrument: userInst,
    };
    setOnboardingData(snapshot);
    persistAuthSnapshot(snapshot);
    setIsAuthenticated(true);
    window.dispatchEvent(new CustomEvent('vibex:auth-updated'));
    return { ok: true, instrument: userInst };
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    setSavedProfileAvatar('');
    clearInstrumentPreferenceCache();
    setIsAuthenticated(false);
    setOnboardingData(null);
    setServerSelectedInstrument(null);
    try {
      localStorage.removeItem('vibex_auth');
    } catch (e) {
      console.error('Failed to clear auth state', e);
    }
    window.dispatchEvent(new CustomEvent('vibex:auth-updated'));
  }, []);

  if (isInitializing) {
    return <div className="min-h-screen bg-[#0D0E17]" />;
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isInitializing,
        onboardingData,
        serverSelectedInstrument,
        login,
        registerAccount,
        signInAccount,
        logout,
        hasCompletedOnboarding: isAuthenticated && !!onboardingData,
      }}
    >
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
