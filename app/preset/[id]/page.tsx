'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Heart, Share2, Flag, Upload, Zap, Share } from 'lucide-react';
import Button from '@/components/design/Button';
import Card from '@/components/design/Card';
import { presetService } from '@/services/PresetService';
import { remoteConfigService } from '@/services/RemoteConfigService';
import { useApp } from '@/context/AppContext';
import { Preset, InputType } from '@/types';
import Skeleton from '@/components/design/Skeleton';

export default function PresetDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { appState, toggleSavePreset, isPresetSaved, updateAppState, triggerHaptic } = useApp();
  const [preset, setPreset] = useState<Preset | null>(null);
  const [loading, setLoading] = useState(true);

  const presetId = params?.id as string;
  const isSaved = preset ? isPresetSaved(preset.id) : false;
  const config = remoteConfigService.getConfig();

  useEffect(() => {
    loadPreset();
  }, [presetId]);

  const loadPreset = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    const found = presetService.getPresetById(presetId);
    setPreset(found || null);
    setLoading(false);
  };

  const handleGenerate = () => {
    if (!preset) return;

    if (preset.isPro && !appState.isPro) {
      router.push(`/paywall?returnTo=/preset/${preset.id}`);
      return;
    }

    router.push(`/generate/${preset.id}`);
  };

  const handleSave = () => {
    if (preset) {
      toggleSavePreset(preset.id);
    }
  };

  const getInputIcon = (input: InputType) => {
    switch (input) {
      case 'selfie':
      case 'photo':
        return <Upload size={20} />;
      case 'video':
        return <Upload size={20} />;
      case 'text':
        return <span className="text-lg">Aa</span>;
      default:
        return null;
    }
  };

  const getInputLabel = (input: InputType) => {
    switch (input) {
      case 'selfie':
        return '1 Selfie';
      case 'photo':
        return '1 Photo';
      case 'video':
        return '1 Video';
      case 'text':
        return 'Text';
      default:
        return input;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ios-gray-50">
        <div className="p-4 space-y-4">
          <Skeleton height="300px" className="rounded-ios-lg" />
          <Skeleton height="100px" />
          <Skeleton height="100px" />
        </div>
      </div>
    );
  }

  if (!preset) {
    return (
      <div className="min-h-screen bg-ios-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Preset not found</h2>
          <Button onClick={() => router.push('/trends')}>Go Back</Button>
        </div>
      </div>
    );
  }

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
    <div className="min-h-screen bg-ios-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-ios-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            onClick={() => router.back()}
            className="p-2 -ml-2 active:opacity-70"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold">Preset Details</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* Preview */}
        <Card padding={false} className="overflow-hidden">
          <div
            className="w-full h-64"
            style={{
              background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-2xl font-semibold">{preset.title}</span>
            </div>
          </div>
        </Card>

        {/* Title & Description */}
        <Card>
          <h2 className="text-2xl font-bold mb-2">{preset.title}</h2>
          <p className="text-ios-gray-600 mb-4">{preset.description}</p>
          <div className="text-sm text-ios-gray-500">
            PRESET: {preset.presetId}
          </div>
        </Card>

        {/* What you need */}
        <Card>
          <h3 className="font-semibold text-lg mb-3">What you need</h3>
          <div className="flex flex-wrap gap-3">
            {preset.requiredInputs.map((input, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-ios-gray-100 rounded-full"
              >
                {getInputIcon(input)}
                <span className="text-sm font-medium">{getInputLabel(input)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* How it works */}
        <Card>
          <h3 className="font-semibold text-lg mb-4">How it works</h3>
          <div className="space-y-4">
            {[
              { step: 1, text: 'Upload required inputs' },
              { step: 2, text: 'Tap Generate' },
              { step: 3, text: 'Share' },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-ios-blue text-white flex items-center justify-center font-semibold flex-shrink-0">
                  {item.step}
                </div>
                <span className="text-ios-gray-700">{item.text}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Community */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-ios-gray-500 mb-1">Community</div>
              <div className="text-lg font-semibold">
                People used this today: {Math.floor(Math.random() * 10000 + 5000).toLocaleString()}
              </div>
            </div>
          </div>
        </Card>

        {/* Watermark notice */}
        {config.watermarkEnabled && (
          <Card>
            <div className="text-sm text-ios-gray-600">
              Result includes small watermark: <span className="font-semibold">Trend AI • {preset.presetId}</span>
            </div>
          </Card>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleGenerate}
          >
            {preset.isPro && !appState.isPro ? '🔒 Generate (Pro)' : 'Generate'}
          </Button>

          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={handleSave}
            >
              <Heart
                size={18}
                className="inline mr-2"
                fill={isSaved ? 'currentColor' : 'none'}
              />
              {isSaved ? 'Saved' : 'Save'}
            </Button>
            <Button variant="secondary" className="flex-1">
              <Share2 size={18} className="inline mr-2" />
              Share
            </Button>
            <Button variant="text">
              <Flag size={18} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

