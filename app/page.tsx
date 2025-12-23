'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SplashScreen from '@/components/screens/SplashScreen';
import OnboardingScreen from '@/components/screens/OnboardingScreen';
import { useApp } from '@/context/AppContext';

export default function Home() {
  const router = useRouter();
  const { appState, updateAppState } = useApp();
  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (showSplash) {
      const timer = setTimeout(() => {
        setShowSplash(false);
        if (!appState.hasCompletedOnboarding) {
          setShowOnboarding(true);
        } else {
          router.replace('/trends');
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showSplash, appState.hasCompletedOnboarding, router]);

  const handleOnboardingComplete = () => {
    updateAppState({ hasCompletedOnboarding: true });
    setShowOnboarding(false);
    router.push('/trends');
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  if (showOnboarding) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  return null;
}

