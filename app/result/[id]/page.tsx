'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Download, Share2, Copy, ArrowLeft, Sparkles } from 'lucide-react';
import Button from '@/components/design/Button';
import Card from '@/components/design/Card';
import { presetService } from '@/services/PresetService';
import { useApp } from '@/context/AppContext';
import { Preset } from '@/types';

export default function ResultPage() {
  const router = useRouter();
  const params = useParams();
  const { appState, triggerHaptic } = useApp();

  const presetId = params?.id as string;
  const preset = presetService.getPresetById(presetId);

  if (!preset) {
    return (
      <div className="min-h-screen bg-ios-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Result not found</h2>
          <Button onClick={() => router.push('/trends')}>Go Back</Button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    triggerHaptic('medium');
    // Mock save
    alert('Saved to Library!');
  };

  const handleShare = (platform: string) => {
    triggerHaptic('light');
    alert(`Sharing to ${platform}...`);
  };

  const handleCopyCaption = () => {
    const caption = `Created with Trend AI • ${preset.presetId}\n\n#TrendAI #AIContent`;
    navigator.clipboard.writeText(caption);
    triggerHaptic('light');
    alert('Caption copied!');
  };

  const handleMakeAnother = () => {
    router.push(`/generate/${presetId}`);
  };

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
            onClick={() => router.push('/library')}
            className="p-2 -ml-2 active:opacity-70"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold">Your Result</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Result preview */}
        <Card padding={false} className="overflow-hidden relative">
          <div
            className="w-full aspect-video"
            style={{
              background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles size={64} className="text-white/80" />
            </div>
          </div>
          {/* Watermark overlay */}
          <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs">
            Trend AI • {preset.presetId}
          </div>
        </Card>

        {/* Upsell */}
        {!appState.isPro && (
          <Card className="bg-gradient-to-r from-ios-blue/10 to-ios-purple/10 border-2 border-ios-blue/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold mb-1">Remove watermark with Pro</div>
                <div className="text-sm text-ios-gray-600">
                  Get unlimited generates and more
                </div>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => router.push('/paywall')}
              >
                Go Pro
              </Button>
            </div>
          </Card>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleSave}
          >
            <Download size={20} className="inline mr-2" />
            Save to Library
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="secondary"
              onClick={() => handleShare('TikTok')}
            >
              <Share2 size={18} className="inline mr-2" />
              TikTok
            </Button>
            <Button
              variant="secondary"
              onClick={() => handleShare('Instagram')}
            >
              <Share2 size={18} className="inline mr-2" />
              Instagram
            </Button>
          </div>

          <Button
            variant="text"
            fullWidth
            onClick={handleCopyCaption}
          >
            <Copy size={18} className="inline mr-2" />
            Copy Caption
          </Button>

          <Button
            variant="secondary"
            fullWidth
            onClick={handleMakeAnother}
          >
            Make Another
          </Button>
        </div>
      </div>
    </div>
  );
}

