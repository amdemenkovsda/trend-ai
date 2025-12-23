'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/navigation/NavBar';
import TabBar from '@/components/navigation/TabBar';
import PresetCard from '@/components/presets/PresetCard';
import Skeleton from '@/components/design/Skeleton';
import { presetService } from '@/services/PresetService';
import { useApp } from '@/context/AppContext';
import { Preset, PresetType } from '@/types';
import { motion } from 'framer-motion';

export default function TrendsPage() {
  const router = useRouter();
  const { appState, updateAppState } = useApp();
  const [presets, setPresets] = useState<Preset[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<PresetType | 'all'>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filterTypes: (PresetType | 'all')[] = ['all', 'video', 'photo', 'face', 'meme'];

  useEffect(() => {
    loadPresets();
  }, [appState.region, filter]);

  const loadPresets = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate loading
    const trending = presetService.getTrendingPresets(appState.region);
    const filtered = filter === 'all' 
      ? trending 
      : trending.filter(p => p.type === filter);
    setPresets(filtered);
    setLoading(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    loadPresets();
    setRefreshing(false);
  };

  const handleRegionChange = (region: typeof appState.region) => {
    updateAppState({ region });
  };

  const handlePresetClick = (preset: Preset) => {
    router.push(`/preset/${preset.id}`);
  };

  return (
    <div className="min-h-screen pb-20">
      <NavBar
        title="Trends"
        region={appState.region}
        onRegionChange={handleRegionChange}
        showNotifications
      />

      {/* Filter chips */}
      <div className="sticky top-14 z-30 bg-white border-b border-ios-gray-200 px-4 py-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {filterTypes.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === type
                  ? 'bg-ios-blue text-white'
                  : 'bg-ios-gray-100 text-ios-gray-700'
              }`}
            >
              {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="px-4 py-4">
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} height="200px" className="rounded-ios-lg" />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {presets.map((preset, index) => (
              <motion.div
                key={preset.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <PresetCard
                  preset={preset}
                  onClick={() => handlePresetClick(preset)}
                  isHot={index < 3}
                  rank={index + 1}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <TabBar />
    </div>
  );
}

