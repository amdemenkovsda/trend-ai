'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, Crown, Globe, Languages, HelpCircle, RotateCcw, Shield, FileText, Sparkles } from 'lucide-react';
import NavBar from '@/components/navigation/NavBar';
import TabBar from '@/components/navigation/TabBar';
import Card from '@/components/design/Card';
import Button from '@/components/design/Button';
import { useApp } from '@/context/AppContext';
import { Region, Language } from '@/types';

export default function ProfilePage() {
  const router = useRouter();
  const { appState, updateAppState } = useApp();

  const regions: Region[] = ['US', 'Global', 'JP', 'EU', 'KR'];
  const languages: Language[] = ['en', 'es'];

  const handleGoPro = () => {
    router.push('/paywall');
  };

  const handleRegionChange = () => {
    const currentIndex = regions.indexOf(appState.region);
    const nextIndex = (currentIndex + 1) % regions.length;
    updateAppState({ region: regions[nextIndex] });
  };

  const handleLanguageChange = () => {
    const currentIndex = languages.indexOf(appState.language);
    const nextIndex = (currentIndex + 1) % languages.length;
    updateAppState({ language: languages[nextIndex] });
  };

  const SettingRow = ({
    icon: Icon,
    label,
    value,
    onClick,
  }: {
    icon: React.ElementType;
    label: string;
    value?: string;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className="flex items-center justify-between w-full p-4 active:bg-ios-gray-100"
    >
      <div className="flex items-center gap-3">
        <Icon size={22} className="text-ios-gray-600" />
        <span className="font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-ios-gray-500">{value}</span>}
        <ChevronRight size={20} className="text-ios-gray-400" />
      </div>
    </button>
  );

  return (
    <div className="min-h-screen pb-20">
      <NavBar title="Profile" />

      <div className="p-4 space-y-4">
        {/* Subscription Card */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  appState.isPro
                    ? 'bg-gradient-to-r from-ios-purple to-ios-pink'
                    : 'bg-ios-gray-200'
                }`}
              >
                <Crown
                  size={24}
                  className={appState.isPro ? 'text-white' : 'text-ios-gray-500'}
                />
              </div>
              <div>
                <div className="font-semibold text-lg">
                  {appState.isPro ? 'Pro' : 'Free plan'}
                </div>
                <div className="text-sm text-ios-gray-500">
                  {appState.isPro
                    ? 'Unlimited everything'
                    : 'Limited generates'}
                </div>
              </div>
            </div>
            {!appState.isPro && (
              <Button variant="primary" size="sm" onClick={handleGoPro}>
                Go Pro
              </Button>
            )}
          </div>
        </Card>

        {/* Settings */}
        <Card padding={false}>
          <SettingRow
            icon={Globe}
            label="Region"
            value={appState.region}
            onClick={handleRegionChange}
          />
          <div className="border-t border-ios-gray-200" />
          <SettingRow
            icon={Languages}
            label="Language"
            value={appState.language.toUpperCase()}
            onClick={handleLanguageChange}
          />
        </Card>

        <Card padding={false}>
          <SettingRow
            icon={HelpCircle}
            label="Help"
            onClick={() => alert('Help center coming soon')}
          />
          <div className="border-t border-ios-gray-200" />
          <SettingRow
            icon={RotateCcw}
            label="Restore purchases"
            onClick={() => alert('Restore purchases (mock)')}
          />
          <div className="border-t border-ios-gray-200" />
          <SettingRow
            icon={Shield}
            label="Privacy Policy"
            onClick={() => alert('Privacy policy (placeholder)')}
          />
          <div className="border-t border-ios-gray-200" />
          <SettingRow
            icon={FileText}
            label="Terms of Service"
            onClick={() => alert('Terms of service (placeholder)')}
          />
          <div className="border-t border-ios-gray-200" />
          <SettingRow
            icon={Sparkles}
            label="Creator program"
            value="Submit a preset"
            onClick={() => alert('Submit a preset (mock)')}
          />
        </Card>

        {/* Mock Pro Toggle (for testing) */}
        <Card>
          <div className="text-xs text-ios-gray-500 mb-2">Developer Settings</div>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-medium">Mock Pro Subscription</span>
            <div className="relative">
              <input
                type="checkbox"
                checked={appState.isPro}
                onChange={(e) => updateAppState({ isPro: e.target.checked })}
                className="sr-only"
              />
              <div
                className={`w-12 h-6 rounded-full transition-colors ${
                  appState.isPro ? 'bg-ios-blue' : 'bg-ios-gray-200'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                    appState.isPro ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                  style={{ marginTop: '2px' }}
                />
              </div>
            </div>
          </label>
        </Card>
      </div>

      <TabBar />
    </div>
  );
}

