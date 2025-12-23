'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { X, CheckCircle } from 'lucide-react';
import Button from '@/components/design/Button';
import { presetService } from '@/services/PresetService';
import { useApp } from '@/context/AppContext';
import { Preset } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { id: 'uploading', label: 'Uploading' },
  { id: 'applying', label: 'Applying preset' },
  { id: 'rendering', label: 'Rendering' },
];

export default function GeneratingPage() {
  const router = useRouter();
  const params = useParams();
  const { triggerHaptic, addRecentResult } = useApp();
  const [preset, setPreset] = useState<Preset | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const presetId = params?.id as string;

  useEffect(() => {
    const found = presetService.getPresetById(presetId);
    setPreset(found || null);
    startGeneration();
  }, [presetId]);

  const startGeneration = () => {
    let stepIndex = 0;
    let progressValue = 0;

    const interval = setInterval(() => {
      progressValue += Math.random() * 15 + 5;

      if (progressValue >= 100 && stepIndex < steps.length - 1) {
        stepIndex++;
        progressValue = 0;
        setCurrentStep(stepIndex);
      } else if (progressValue >= 100 && stepIndex === steps.length - 1) {
        clearInterval(interval);
        setCompleted(true);
        setProgress(100);
        triggerHaptic('heavy');
        
        // Add to recent results
        if (preset) {
          addRecentResult({
            id: Date.now().toString(),
            presetId: preset.presetId,
            presetName: preset.title,
            previewUrl: '',
            createdAt: new Date().toISOString(),
          });
        }

        // Navigate to result after delay
        setTimeout(() => {
          router.push(`/result/${presetId}`);
        }, 1500);
      } else {
        setProgress(Math.min(progressValue, 100));
      }
    }, 300);
  };

  const handleCancel = () => {
    if (confirm('Cancel generation?')) {
      router.back();
    }
  };

  if (!preset) {
    return null;
  }

  const estimatedTime = Math.max(1, Math.ceil((100 - progress) / 5));

  return (
    <div className="min-h-screen bg-ios-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">Generating</h1>
          {!completed && (
            <button
              onClick={handleCancel}
              className="p-2 active:opacity-70"
            >
              <X size={24} />
            </button>
          )}
        </div>

        {/* Progress circle */}
        <div className="flex justify-center mb-8">
          <div className="relative w-48 h-48">
            <svg className="transform -rotate-90 w-48 h-48">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#E5E5EA"
                strokeWidth="8"
                fill="none"
              />
              <motion.circle
                cx="96"
                cy="96"
                r="88"
                stroke="#007AFF"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress / 100 }}
                transition={{ duration: 0.3 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {completed ? (
                  <motion.div
                    key="completed"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 rounded-full bg-ios-green flex items-center justify-center"
                  >
                    <CheckCircle size={40} className="text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="progress"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-ios-gray-900">
                      {Math.round(progress)}%
                    </div>
                    <div className="text-sm text-ios-gray-500 mt-1">
                      {estimatedTime}s remaining
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isActive = index === currentStep && !completed;
            const isCompleted = index < currentStep || completed;
            return (
              <div
                key={step.id}
                className={`flex items-center gap-4 p-4 rounded-ios-lg transition-colors ${
                  isActive
                    ? 'bg-ios-blue/10 border-2 border-ios-blue'
                    : isCompleted
                    ? 'bg-ios-gray-100'
                    : 'bg-white'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isCompleted
                      ? 'bg-ios-green text-white'
                      : isActive
                      ? 'bg-ios-blue text-white'
                      : 'bg-ios-gray-300 text-ios-gray-600'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle size={20} />
                  ) : (
                    <span className="text-sm font-semibold">{index + 1}</span>
                  )}
                </div>
                <span
                  className={`font-medium ${
                    isActive
                      ? 'text-ios-blue'
                      : isCompleted
                      ? 'text-ios-gray-600'
                      : 'text-ios-gray-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        {completed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center text-ios-gray-600"
          >
            Complete! Redirecting...
          </motion.div>
        )}
      </div>
    </div>
  );
}

