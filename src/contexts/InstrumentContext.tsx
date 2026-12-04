/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { InstrumentType } from '../types/vibex';
import { InstrumentTheme } from '../types/theme';
import { getInstrumentTheme } from '../theme/instrumentThemes';
import { applyThemeToDom } from '../theme/themeEngine';
import {
  INSTRUMENT_CHANGED_EVENT,
  fetchAuthoritativeInstrument,
  getCachedInstrument,
  hasExplicitInstrumentSelection,
  normalizeInstrumentPreference,
  setCachedInstrument,
  updateAuthoritativeInstrument,
} from '../services/instrumentPreferenceService';
import { useAuth } from './AuthContext';

interface InstrumentContextType {
  activeInstrument: InstrumentType;
  hasSelectedInstrument: boolean;
  isLoadingPreference: boolean;
  isSwitchingInstrument: boolean;
  switchError: string | null;
  theme: InstrumentTheme;
  /** Used ONLY during first-time onboarding step before entering app */
  setOnboardingInstrument: (instrument: InstrumentType) => void;
  /** Used ONLY from Profile Learning Preferences after explicit user confirmation */
  changeInstrumentFromProfile: (
    instrument: InstrumentType
  ) => Promise<{ ok: boolean; error?: string }>;
  /** Authoritative re-sync from backend profile */
  refreshInstrumentFromServer: () => Promise<void>;
  isTransitioning: boolean;
  transitionTheme: InstrumentTheme | null;
  dismissTransition: () => void;
}

const InstrumentContext = createContext<InstrumentContextType | undefined>(undefined);

export const InstrumentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, serverSelectedInstrument } = useAuth();

  const [activeInstrument, setActiveInstrumentState] = useState<InstrumentType>(() => {
    return getCachedInstrument() || 'guitar';
  });
  const [hasSelectedInstrument, setHasSelectedInstrument] = useState<boolean>(() => {
    return hasExplicitInstrumentSelection();
  });
  const [isLoadingPreference, setIsLoadingPreference] = useState<boolean>(false);
  const [isSwitchingInstrument, setIsSwitchingInstrument] = useState<boolean>(false);
  const [switchError, setSwitchError] = useState<string | null>(null);

  const [theme, setTheme] = useState<InstrumentTheme>(() =>
    getInstrumentTheme(activeInstrument)
  );
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [transitionTheme, setTransitionTheme] = useState<InstrumentTheme | null>(null);

  // Sync theme to DOM whenever activeInstrument changes
  useEffect(() => {
    const currentTheme = applyThemeToDom(activeInstrument);
    setTheme(currentTheme);
  }, [activeInstrument]);

  const applyInstrumentLocalState = useCallback(
    (nextInstrument: InstrumentType, animateTransition = false) => {
      const normalized = normalizeInstrumentPreference(nextInstrument);
      if (animateTransition && normalized !== activeInstrument) {
        const nextTheme = getInstrumentTheme(normalized);
        setTransitionTheme(nextTheme);
        setIsTransitioning(true);
        window.setTimeout(() => {
          setIsTransitioning(false);
          setTransitionTheme(null);
        }, 700);
      }
      applyThemeToDom(normalized);
      setActiveInstrumentState(normalized);
      setTheme(getInstrumentTheme(normalized));
      setHasSelectedInstrument(true);
    },
    [activeInstrument]
  );

  // Authoritatively hydrate selected_instrument from backend profile when authenticated
  const refreshInstrumentFromServer = useCallback(async () => {
    if (!isAuthenticated) {
      setHasSelectedInstrument(hasExplicitInstrumentSelection());
      return;
    }
    setIsLoadingPreference(true);
    const res = await fetchAuthoritativeInstrument();
    setIsLoadingPreference(false);
    if (res.instrument) {
      applyInstrumentLocalState(res.instrument, false);
    }
  }, [isAuthenticated, applyInstrumentLocalState]);

  useEffect(() => {
    if (serverSelectedInstrument) {
      applyInstrumentLocalState(serverSelectedInstrument, false);
    }
  }, [serverSelectedInstrument, applyInstrumentLocalState]);

  useEffect(() => {
    void refreshInstrumentFromServer();
  }, [refreshInstrumentFromServer]);

  useEffect(() => {
    const onAuthChanged = () => {
      void refreshInstrumentFromServer();
    };
    const onInstrumentChanged = (evt: Event) => {
      const detail = (evt as CustomEvent<{ instrument?: InstrumentType }>).detail;
      if (detail?.instrument) {
        applyInstrumentLocalState(detail.instrument, false);
      }
    };
    window.addEventListener('vibex:auth-updated', onAuthChanged);
    window.addEventListener(INSTRUMENT_CHANGED_EVENT, onInstrumentChanged);
    return () => {
      window.removeEventListener('vibex:auth-updated', onAuthChanged);
      window.removeEventListener(INSTRUMENT_CHANGED_EVENT, onInstrumentChanged);
    };
  }, [refreshInstrumentFromServer, applyInstrumentLocalState]);

  const setOnboardingInstrument = useCallback((instrument: InstrumentType) => {
    const normalized = normalizeInstrumentPreference(instrument);
    setCachedInstrument(normalized, true);
    applyInstrumentLocalState(normalized, false);
  }, [applyInstrumentLocalState]);

  const changeInstrumentFromProfile = useCallback(
    async (nextInstrument: InstrumentType): Promise<{ ok: boolean; error?: string }> => {
      const normalized = normalizeInstrumentPreference(nextInstrument);
      if (normalized === activeInstrument) {
        return { ok: true };
      }

      setIsSwitchingInstrument(true);
      setSwitchError(null);
      const res = await updateAuthoritativeInstrument(normalized);
      setIsSwitchingInstrument(false);

      if (!res.ok) {
        const msg = res.error || 'Unable to switch instrument preference.';
        setSwitchError(msg);
        return { ok: false, error: msg };
      }

      applyInstrumentLocalState(res.instrument, true);
      return { ok: true };
    },
    [activeInstrument, applyInstrumentLocalState]
  );

  const dismissTransition = useCallback(() => {
    setIsTransitioning(false);
    setTransitionTheme(null);
  }, []);

  return (
    <InstrumentContext.Provider
      value={{
        activeInstrument,
        hasSelectedInstrument,
        isLoadingPreference,
        isSwitchingInstrument,
        switchError,
        theme,
        setOnboardingInstrument,
        changeInstrumentFromProfile,
        refreshInstrumentFromServer,
        isTransitioning,
        transitionTheme,
        dismissTransition,
      }}
    >
      {children}
    </InstrumentContext.Provider>
  );
};

export const useInstrument = () => {
  const context = useContext(InstrumentContext);
  if (!context) {
    throw new Error('useInstrument must be used within an InstrumentProvider');
  }
  return context;
};

export const useInstrumentTheme = () => {
  const { theme } = useInstrument();
  return theme;
};
