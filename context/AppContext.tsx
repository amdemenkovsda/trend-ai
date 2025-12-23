'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, Region, Language, GenerationResult } from '@/types';

interface AppContextType {
  appState: AppState;
  updateAppState: (updates: Partial<AppState>) => void;
  toggleSavePreset: (presetId: string) => void;
  isPresetSaved: (presetId: string) => boolean;
  addRecentResult: (result: GenerationResult) => void;
  triggerHaptic: (type?: 'light' | 'medium' | 'heavy') => void;
}

const defaultAppState: AppState = {
  isPro: false,
  region: 'US',
  language: 'en',
  savedPresetIds: [],
  recentResults: [],
  hasCompletedOnboarding: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [appState, setAppState] = useState<AppState>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('trendAiAppState');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return defaultAppState;
        }
      }
    }
    return defaultAppState;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('trendAiAppState', JSON.stringify(appState));
    }
  }, [appState]);

  const updateAppState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  const toggleSavePreset = (presetId: string) => {
    setAppState(prev => {
      const isSaved = prev.savedPresetIds.includes(presetId);
      return {
        ...prev,
        savedPresetIds: isSaved
          ? prev.savedPresetIds.filter(id => id !== presetId)
          : [...prev.savedPresetIds, presetId],
      };
    });
    triggerHaptic('light');
  };

  const isPresetSaved = (presetId: string) => {
    return appState.savedPresetIds.includes(presetId);
  };

  const addRecentResult = (result: GenerationResult) => {
    setAppState(prev => ({
      ...prev,
      recentResults: [result, ...prev.recentResults].slice(0, 50),
    }));
  };

  const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'light') => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      const patterns = {
        light: [5],
        medium: [10],
        heavy: [20],
      };
      navigator.vibrate(patterns[type]);
    }
  };

  return (
    <AppContext.Provider
      value={{
        appState,
        updateAppState,
        toggleSavePreset,
        isPresetSaved,
        addRecentResult,
        triggerHaptic,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

