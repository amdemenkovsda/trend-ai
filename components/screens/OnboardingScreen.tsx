'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Share2 } from 'lucide-react';
import Button from '@/components/design/Button';

const slides = [
  {
    icon: Sparkles,
    title: 'See what\'s trending',
    description: 'Discover the latest AI effects everyone\'s using',
  },
  {
    icon: Zap,
    title: 'Tap a preset',
    description: 'Choose any trending preset in seconds',
  },
  {
    icon: Share2,
    title: 'Upload selfie / video → Generate',
    description: 'Create your content and share it instantly',
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const skip = () => {
    onComplete();
  };

  const current = slides[currentSlide];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="mb-8 flex justify-center"
            >
              <div className="w-24 h-24 rounded-full bg-ios-blue/10 flex items-center justify-center">
                <Icon size={48} className="text-ios-blue" />
              </div>
            </motion.div>
            <h2 className="text-3xl font-bold text-ios-gray-900 mb-4">
              {current.title}
            </h2>
            <p className="text-lg text-ios-gray-600 mb-8">
              {current.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-6 pb-8 safe-bottom">
        <div className="flex justify-center gap-2 mb-6">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-ios-blue w-8'
                  : 'bg-ios-gray-300 w-2'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          {currentSlide < slides.length - 1 && (
            <Button
              variant="text"
              onClick={skip}
              className="flex-1"
            >
              Skip
            </Button>
          )}
          <Button
            variant="primary"
            onClick={nextSlide}
            className="flex-1"
            fullWidth={currentSlide === slides.length - 1}
          >
            {currentSlide === slides.length - 1 ? 'Try a preset' : 'Next'}
            {currentSlide < slides.length - 1 && <ArrowRight size={20} className="inline ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}

