'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Share2, Heart } from 'lucide-react';
import NavBar from '@/components/navigation/NavBar';
import TabBar from '@/components/navigation/TabBar';
import Card from '@/components/design/Card';
import PresetCard from '@/components/presets/PresetCard';
import { presetService } from '@/services/PresetService';
import { useApp } from '@/context/AppContext';
import { Preset, GenerationResult } from '@/types';

type TabType = 'saved' | 'results';

export default function LibraryPage() {
  const router = useRouter();
  const { appState } = useApp();
  const [activeTab, setActiveTab] = useState<TabType>('saved');
  const [savedPresets, setSavedPresets] = useState<Preset[]>([]);

  useEffect(() => {
    loadSavedPresets();
  }, [appState.savedPresetIds]);

  const loadSavedPresets = () => {
    const presets = appState.savedPresetIds
      .map(id => presetService.getPresetById(id))
      .filter((p): p is Preset => p !== undefined);
    setSavedPresets(presets);
  };

  const handlePresetClick = (preset: Preset) => {
    router.push(`/preset/${preset.id}`);
  };

  const handleResultShare = (result: GenerationResult) => {
    alert(`Sharing result: ${result.presetName}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen pb-20">
      <NavBar title="Library" />

      {/* Tabs */}
      <div className="bg-white border-b border-ios-gray-200 sticky top-14 z-30">
        <div className="flex">
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 py-3 text-center font-medium transition-colors ${
              activeTab === 'saved'
                ? 'text-ios-blue border-b-2 border-ios-blue'
                : 'text-ios-gray-500'
            }`}
          >
            Saved Presets
          </button>
          <button
            onClick={() => setActiveTab('results')}
            className={`flex-1 py-3 text-center font-medium transition-colors ${
              activeTab === 'results'
                ? 'text-ios-blue border-b-2 border-ios-blue'
                : 'text-ios-gray-500'
            }`}
          >
            Recent Results
          </button>
        </div>
      </div>

      <div className="p-4">
        {activeTab === 'saved' ? (
          <div className="space-y-4">
            {savedPresets.length === 0 ? (
              <Card>
                <div className="text-center py-12">
                  <Heart size={48} className="mx-auto mb-4 text-ios-gray-300" />
                  <h3 className="text-lg font-semibold mb-2">No saved presets</h3>
                  <p className="text-ios-gray-500">
                    Save presets you want to repeat
                  </p>
                </div>
              </Card>
            ) : (
              savedPresets.map((preset) => (
                <PresetCard
                  key={preset.id}
                  preset={preset}
                  onClick={() => handlePresetClick(preset)}
                />
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {appState.recentResults.length === 0 ? (
              <Card>
                <div className="text-center py-12">
                  <Share2 size={48} className="mx-auto mb-4 text-ios-gray-300" />
                  <h3 className="text-lg font-semibold mb-2">No results yet</h3>
                  <p className="text-ios-gray-500 mb-4">
                    Generate your first trend
                  </p>
                  <button
                    onClick={() => router.push('/trends')}
                    className="text-ios-blue font-medium"
                  >
                    Browse Trends →
                  </button>
                </div>
              </Card>
            ) : (
              appState.recentResults.map((result) => {
                const preset = presetService.getPresetById(result.presetId);
                if (!preset) return null;

                const gradientColors = [
                  ['#667eea', '#764ba2'],
                  ['#f093fb', '#f5576c'],
                  ['#4facfe', '#00f2fe'],
                  ['#43e97b', '#38f9d7'],
                  ['#fa709a', '#fee140'],
                ];
                const gradientIndex = preset.id.charCodeAt(0) % gradientColors.length;
                const [color1, color2] = gradientColors[gradientIndex];

                return (
                  <Card key={result.id}>
                    <div className="flex gap-4">
                      <div
                        className="w-20 h-20 rounded-ios flex-shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg mb-1">{result.presetName}</h3>
                        <p className="text-sm text-ios-gray-500 mb-2">
                          {formatDate(result.createdAt)}
                        </p>
                        <div className="text-xs text-ios-gray-400">
                          {result.presetId}
                        </div>
                      </div>
                      <button
                        onClick={() => handleResultShare(result)}
                        className="p-2 active:opacity-70"
                      >
                        <Share2 size={20} className="text-ios-gray-600" />
                      </button>
                    </div>
                  </Card>
                );
              })
            )}
          </div>
        )}
      </div>

      <TabBar />
    </div>
  );
}

