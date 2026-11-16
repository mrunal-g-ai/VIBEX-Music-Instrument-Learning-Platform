/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { InstrumentType } from '../types/vibex';
import { InstrumentTheme } from '../types/theme';
import { getInstrumentTheme } from '../theme/instrumentThemes';
import { applyThemeToDom } from '../theme/themeEngine';

interface InstrumentContextType {
  activeInstrument: InstrumentType;
  theme: InstrumentTheme;
  setActiveInstrument: (instrument: InstrumentType) => void;
  isTransitioning: boolean;
  transitionTheme: InstrumentTheme | null;
  dismissTransition: () => void;
}

const InstrumentContext = createContext<InstrumentContextType | undefined>(undefined);

export const InstrumentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeInstrument, setActiveInstrumentState] = useState<InstrumentType>(() => {
    try {
      const saved = localStorage.getItem('vibex_active_instrument');
      if (saved && ['guitar', 'keyboard', 'violin', 'bansuri'].includes(saved)) {
        return saved as InstrumentType;
      }
    } catch (e) {
      console.error('Failed to load instrument from local storage', e);
    }
    return 'keyboard';
  });

  const [theme, setTheme] = useState<InstrumentTheme>(() => getInstrumentTheme(activeInstrument));
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [transitionTheme, setTransitionTheme] = useState<InstrumentTheme | null>(null);

  // Apply theme to DOM on mount and whenever activeInstrument changes
  useEffect(() => {
    const currentTheme = applyThemeToDom(activeInstrument);
    setTheme(currentTheme);
  }, [activeInstrument]);

  const setActiveInstrument = useCallback((nextInstrument: InstrumentType) => {
    if (nextInstrument === activeInstrument) return;

    const nextTheme = getInstrumentTheme(nextInstrument);
    setTransitionTheme(nextTheme);
    setIsTransitioning(true);

    // Persist to storage
    try {
      localStorage.setItem('vibex_active_instrument', nextInstrument);
    } catch (e) {
      console.error('Failed to save instrument to local storage', e);
    }

    // Apply to DOM and state
    applyThemeToDom(nextInstrument);
    setActiveInstrumentState(nextInstrument);
    setTheme(nextTheme);

    // Auto dismiss transition after smooth brief animation
    const timer = setTimeout(() => {
      setIsTransitioning(false);
      setTransitionTheme(null);
    }, 700);

    return () => clearTimeout(timer);
  }, [activeInstrument]);

  const dismissTransition = useCallback(() => {
    setIsTransitioning(false);
    setTransitionTheme(null);
  }, []);

  return (
    <InstrumentContext.Provider
      value={{
        activeInstrument,
        theme,
        setActiveInstrument,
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
