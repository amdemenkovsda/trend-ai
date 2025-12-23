'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import NavBar from '@/components/navigation/NavBar';
import TabBar from '@/components/navigation/TabBar';
import PresetCard from '@/components/presets/PresetCard';
import Card from '@/components/design/Card';
import { presetService } from '@/services/PresetService';
import { useApp } from '@/context/AppContext';
import { Preset, PresetType } from '@/types';
import { motion } from 'framer-motion';

const categories: { id: PresetType | 'all'; label: string; icon: string }[] = [
  { id: 'all', label: 'All', icon: '✨' },
  { id: 'face', label: 'Face', icon: '👤' },
  { id: 'video', label: 'AI Video', icon: '🎥' },
  { id: 'anime', label: 'Anime', icon: '🎨' },
  { id: 'meme', label: 'Meme', icon: '😂' },
  { id: 'glitch', label: 'Glitch', icon: '💫' },
];

export default function ExplorePage() {
  const router = useRouter();
  const { appState } = useApp();
  const [presets, setPresets] = useState<Preset[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PresetType | 'all'>('all');

  useEffect(() => {
    loadPresets();
  }, [selectedCategory, searchQuery, appState.region]);

  const loadPresets = () => {
    let results: Preset[];
    if (searchQuery) {
      results = presetService.searchPresets(searchQuery, appState.region);
    } else if (selectedCategory === 'all') {
      results = presetService.getAllPresets(appState.region);
    } else {
      results = presetService.getPresetsByType(selectedCategory, appState.region);
    }
    setPresets(results.sort((a, b) => b.popularity - a.popularity));
  };

  const handlePresetClick = (preset: Preset) => {
    router.push(`/preset/${preset.id}`);
  };

  return (
    <div className="min-h-screen pb-20">
      <NavBar title="Explore" />

      <div className="p-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ios-gray-400"
          />
          <input
            type="text"
            placeholder="Search presets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-ios-lg border border-ios-gray-200 focus:outline-none focus:ring-2 focus:ring-ios-blue"
          />
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Categories</h2>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <Card
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`text-center ${
                  selectedCategory === category.id
                    ? 'border-2 border-ios-blue bg-ios-blue/5'
                    : ''
                }`}
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <div
                  className={`text-sm font-medium ${
                    selectedCategory === category.id
                      ? 'text-ios-blue'
                      : 'text-ios-gray-700'
                  }`}
                >
                  {category.label}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Results */}
        <div>
          <h2 className="text-lg font-semibold mb-3">
            {searchQuery ? `Search Results (${presets.length})` : 'Presets'}
          </h2>
          <div className="space-y-4">
            {presets.length === 0 ? (
              <Card>
                <div className="text-center py-8 text-ios-gray-500">
                  No presets found
                </div>
              </Card>
            ) : (
              presets.map((preset, index) => (
                <motion.div
                  key={preset.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <PresetCard
                    preset={preset}
                    onClick={() => handlePresetClick(preset)}
                  />
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      <TabBar />
    </div>
  );
}

