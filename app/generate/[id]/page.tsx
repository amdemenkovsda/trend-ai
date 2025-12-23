'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import Button from '@/components/design/Button';
import Card from '@/components/design/Card';
import { presetService } from '@/services/PresetService';
import { useApp } from '@/context/AppContext';
import { Preset, InputType } from '@/types';
import Skeleton from '@/components/design/Skeleton';

export default function GenerateInputPage() {
  const router = useRouter();
  const params = useParams();
  const { triggerHaptic } = useApp();
  const [preset, setPreset] = useState<Preset | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedInputs, setSelectedInputs] = useState<Record<number, number>>({});

  const presetId = params?.id as string;

  useEffect(() => {
    loadPreset();
  }, [presetId]);

  const loadPreset = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    const found = presetService.getPresetById(presetId);
    setPreset(found || null);
    setLoading(false);
  };

  const handleSelectInput = (inputIndex: number, imageIndex: number) => {
    setSelectedInputs(prev => ({
      ...prev,
      [inputIndex]: imageIndex,
    }));
    triggerHaptic('light');
  };

  const canContinue = () => {
    if (!preset) return false;
    return preset.requiredInputs.every((_, index) => selectedInputs[index] !== undefined);
  };

  const handleContinue = () => {
    if (canContinue()) {
      triggerHaptic('medium');
      router.push(`/generating/${presetId}`);
    }
  };

  const getInputInstructions = (input: InputType) => {
    switch (input) {
      case 'selfie':
        return 'Pick a clear selfie';
      case 'photo':
        return 'Pick a photo';
      case 'video':
        return 'Pick a video (max 60s)';
      case 'text':
        return 'Enter text';
      default:
        return '';
    }
  };

  // Mock images
  const mockImages = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    url: `https://picsum.photos/seed/${presetId}${i}/400/400`,
  }));

  if (loading) {
    return (
      <div className="min-h-screen bg-ios-gray-50">
        <div className="p-4 space-y-4">
          <Skeleton height="60px" />
          <Skeleton height="200px" />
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
          <h1 className="text-lg font-semibold">Select Inputs</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {preset.requiredInputs.map((input, inputIndex) => (
          <Card key={inputIndex}>
            <h3 className="font-semibold text-lg mb-2">
              {input === 'selfie' ? 'Selfie' : input === 'photo' ? 'Photo' : input === 'video' ? 'Video' : 'Text'}
            </h3>
            <p className="text-sm text-ios-gray-600 mb-4">
              {getInputInstructions(input)}
            </p>

            {(input === 'selfie' || input === 'photo' || input === 'video') && (
              <div className="grid grid-cols-3 gap-3">
                {mockImages.slice(0, 9).map((image, imageIndex) => {
                  const isSelected = selectedInputs[inputIndex] === imageIndex;
                  return (
                    <button
                      key={imageIndex}
                      onClick={() => handleSelectInput(inputIndex, imageIndex)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        isSelected
                          ? 'border-ios-blue'
                          : 'border-transparent'
                      }`}
                    >
                      <div
                        className="w-full h-full bg-ios-gray-200"
                        style={{
                          backgroundImage: `url(${image.url})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }}
                      />
                      {isSelected && (
                        <div className="absolute inset-0 bg-ios-blue/20 flex items-center justify-center">
                          <div className="w-8 h-8 rounded-full bg-ios-blue flex items-center justify-center">
                            <Check size={20} className="text-white" />
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {input === 'text' && (
              <input
                type="text"
                placeholder="Enter text..."
                className="w-full px-4 py-3 bg-ios-gray-100 rounded-ios border-none focus:outline-none focus:ring-2 focus:ring-ios-blue"
                onChange={(e) => {
                  if (e.target.value) {
                    handleSelectInput(inputIndex, 0);
                  } else {
                    setSelectedInputs(prev => {
                      const next = { ...prev };
                      delete next[inputIndex];
                      return next;
                    });
                  }
                }}
              />
            )}
          </Card>
        ))}

        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleContinue}
          disabled={!canContinue()}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}

