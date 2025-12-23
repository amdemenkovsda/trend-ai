'use client';

import React from 'react';
import { Heart, Flame } from 'lucide-react';
import Card from '@/components/design/Card';
import { Preset } from '@/types';
import { useApp } from '@/context/AppContext';

interface PresetCardProps {
  preset: Preset;
  onClick: () => void;
  isHot?: boolean;
  rank?: number;
}

export default function PresetCard({ preset, onClick, isHot = false, rank }: PresetCardProps) {
  const { isPresetSaved, toggleSavePreset, triggerHaptic } = useApp();
  const isSaved = isPresetSaved(preset.id);

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSavePreset(preset.id);
    triggerHaptic('light');
  };

  // Generate gradient based on preset ID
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
    <Card onClick={onClick} className="overflow-hidden">
      {/* Preview */}
      <div
        className="relative w-full h-48 rounded-t-ios-lg overflow-hidden mb-3"
        style={{
          background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
        }}
      >
        {isHot && (
          <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Flame size={12} />
            Hot
          </div>
        )}
        {rank && (
          <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded-full text-xs font-semibold">
            #{rank}
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white/80 text-sm font-medium">{preset.title}</span>
        </div>
      </div>

      {/* Content */}
      <div>
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-ios-gray-900 mb-1">
              {preset.title}
            </h3>
            <p className="text-sm text-ios-gray-600 mb-2">
              Repeat this trend in 1 tap
            </p>
            <div className="text-xs text-ios-gray-500 mb-2">
              PRESET: {preset.presetId}
            </div>
          </div>
          <button
            onClick={handleSaveClick}
            className={`p-2 rounded-full transition-colors ${
              isSaved
                ? 'text-ios-red'
                : 'text-ios-gray-400 hover:text-ios-gray-600'
            }`}
          >
            <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {preset.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-ios-gray-100 text-ios-gray-600 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

