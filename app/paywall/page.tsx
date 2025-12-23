'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { X, Check, Crown } from 'lucide-react';
import Button from '@/components/design/Button';
import Card from '@/components/design/Card';
import { useApp } from '@/context/AppContext';
import { motion } from 'framer-motion';

const features = [
  'Unlimited generates',
  'New presets first',
  'Remove watermark',
  'Higher quality exports',
];

const plans = [
  {
    id: 'monthly',
    price: '$9.99',
    period: 'month',
    popular: false,
  },
  {
    id: 'yearly',
    price: '$49.99',
    period: 'year',
    popular: true,
    savings: 'Save 58%',
  },
];

function PaywallContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { updateAppState, triggerHaptic } = useApp();
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [processing, setProcessing] = useState(false);

  const returnTo = searchParams?.get('returnTo') || '/profile';

  const handlePurchase = async () => {
    setProcessing(true);
    triggerHaptic('medium');

    // Simulate purchase
    await new Promise(resolve => setTimeout(resolve, 1500));

    updateAppState({ isPro: true });
    triggerHaptic('heavy');

    // Navigate back or to return URL
    if (returnTo) {
      router.push(returnTo);
    } else {
      router.push('/profile');
    }
  };

  const handleNotNow = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-ios-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-ios-gray-200">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="w-10" />
          <h1 className="text-lg font-semibold">Go Pro</h1>
          <button
            onClick={handleNotNow}
            className="p-2 -mr-2 active:opacity-70"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Hero */}
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-block mb-4"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-ios-purple to-ios-pink flex items-center justify-center">
                <Crown size={48} className="text-white" />
              </div>
            </motion.div>
            <h2 className="text-3xl font-bold mb-2">Unlock Pro</h2>
            <p className="text-ios-gray-600">
              Get unlimited access to all features
            </p>
          </div>

          {/* Features */}
          <Card>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-ios-green flex items-center justify-center flex-shrink-0">
                    <Check size={16} className="text-white" />
                  </div>
                  <span className="text-ios-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Pricing Plans */}
          <div className="space-y-3">
            {plans.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              const pricePerMonth = plan.id === 'yearly' ? '$4.17' : '$9.99';

              return (
                <Card
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`cursor-pointer transition-all ${
                    isSelected
                      ? 'border-2 border-ios-blue bg-ios-blue/5'
                      : plan.popular
                      ? 'border-2 border-ios-orange'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      {plan.popular && (
                        <div className="text-xs font-semibold text-ios-orange mb-1">
                          {plan.savings}
                        </div>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">{plan.price}</span>
                        <span className="text-ios-gray-500">/{plan.period}</span>
                      </div>
                      {plan.id === 'yearly' && (
                        <div className="text-sm text-ios-gray-500 mt-1">
                          {pricePerMonth}/month
                        </div>
                      )}
                    </div>
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? 'border-ios-blue bg-ios-blue'
                          : 'border-ios-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <div className="w-3 h-3 rounded-full bg-white" />
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="bg-white border-t border-ios-gray-200 p-4 safe-bottom">
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handlePurchase}
            disabled={processing}
          >
            {processing ? 'Processing...' : 'Start Pro'}
          </Button>
          <Button
            variant="text"
            fullWidth
            onClick={handleNotNow}
            disabled={processing}
          >
            Not now
          </Button>
          <p className="text-xs text-center text-ios-gray-500 px-4">
            Cancel anytime. Subscriptions auto-renew unless cancelled.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PaywallPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-ios-gray-50 flex items-center justify-center">
        <div className="text-ios-gray-500">Loading...</div>
      </div>
    }>
      <PaywallContent />
    </Suspense>
  );
}

