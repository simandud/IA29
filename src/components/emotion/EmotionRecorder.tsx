'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Pause, Play, Check, Activity, Heart, Wind, Thermometer } from 'lucide-react';
import { EmotionType, EmotionState, BiometricData } from '@/types';
import { Button, Card } from '@/components/ui';
import { EmotionSelector } from './EmotionSelector';
import { EMOTION_LABELS } from '@/lib/constants';
import { getEmotionEmoji, getEmotionGradient, generateId, cn } from '@/lib/utils';
import { useStore } from '@/store/useStore';

interface EmotionRecorderProps {
  onComplete?: (emotion: EmotionState) => void;
}

export function EmotionRecorder({ onComplete }: EmotionRecorderProps) {
  const { isRecording, startRecording, stopRecording } = useStore();
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [duration, setDuration] = useState(0);
  const [step, setStep] = useState<'select' | 'record' | 'complete'>('select');
  const [biometrics, setBiometrics] = useState<BiometricData>({
    heartRate: 72,
    heartRateVariability: 65,
    respiratoryRate: 14,
    skinTemperature: 36.5,
  });

  // Simulate biometric updates during recording
  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      setDuration((d) => d + 1);
      setBiometrics((prev) => ({
        ...prev,
        heartRate: Math.max(50, Math.min(120, prev.heartRate! + (Math.random() - 0.5) * 4)),
        heartRateVariability: Math.max(40, Math.min(100, prev.heartRateVariability! + (Math.random() - 0.5) * 3)),
        respiratoryRate: Math.max(10, Math.min(20, prev.respiratoryRate! + (Math.random() - 0.5) * 1)),
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording]);

  const handleStartRecording = () => {
    if (!selectedEmotion) return;
    startRecording();
    setStep('record');
    setDuration(0);
  };

  const handleStopRecording = () => {
    if (!selectedEmotion) return;

    const emotionState: EmotionState = {
      id: generateId(),
      type: selectedEmotion,
      intensity: intensity as any,
      duration: Math.ceil(duration / 60),
      timestamp: new Date(),
      source: {
        device: 'apple_watch',
        biometrics,
      },
      metadata: {},
    };

    stopRecording(emotionState);
    setStep('complete');
    onComplete?.(emotionState);
  };

  const handleReset = () => {
    setSelectedEmotion(null);
    setIntensity(5);
    setDuration(0);
    setStep('select');
  };

  return (
    <Card variant="elevated" padding="lg" className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {step === 'select' && (
          <motion.div
            key="select"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-surface-900">Record Your Emotion</h2>
              <p className="text-surface-500 mt-1">Select how you're feeling right now</p>
            </div>

            <EmotionSelector
              selected={selectedEmotion}
              onSelect={setSelectedEmotion}
              size="lg"
            />

            {selectedEmotion && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4"
              >
                {/* Intensity slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-surface-700">Intensity</span>
                    <span className="text-primary-600 font-bold">{intensity}/10</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={intensity}
                    onChange={(e) => setIntensity(Number(e.target.value))}
                    className="w-full h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                  <div className="flex justify-between text-xs text-surface-400">
                    <span>Mild</span>
                    <span>Moderate</span>
                    <span>Intense</span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleStartRecording}
                  leftIcon={<Radio className="w-5 h-5" />}
                >
                  Start Recording {EMOTION_LABELS[selectedEmotion]}
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}

        {step === 'record' && selectedEmotion && (
          <motion.div
            key="record"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-6"
          >
            {/* Recording indicator */}
            <div className="text-center">
              <motion.div
                className={cn(
                  'w-32 h-32 mx-auto rounded-full flex items-center justify-center',
                  'bg-gradient-to-br shadow-2xl',
                  getEmotionGradient(selectedEmotion)
                )}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-6xl">{getEmotionEmoji(selectedEmotion)}</span>
              </motion.div>

              <div className="mt-4">
                <div className="flex items-center justify-center gap-2">
                  <motion.div
                    className="w-3 h-3 rounded-full bg-red-500"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <span className="text-lg font-medium text-surface-900">Recording...</span>
                </div>
                <p className="text-3xl font-bold text-surface-900 mt-2">
                  {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
                </p>
              </div>
            </div>

            {/* Live biometrics */}
            <div className="grid grid-cols-2 gap-4">
              <BiometricCard
                icon={<Heart className="w-5 h-5 text-red-500" />}
                label="Heart Rate"
                value={`${Math.round(biometrics.heartRate!)} BPM`}
                color="red"
              />
              <BiometricCard
                icon={<Activity className="w-5 h-5 text-purple-500" />}
                label="HRV"
                value={`${Math.round(biometrics.heartRateVariability!)} ms`}
                color="purple"
              />
              <BiometricCard
                icon={<Wind className="w-5 h-5 text-blue-500" />}
                label="Respiratory"
                value={`${Math.round(biometrics.respiratoryRate!)} /min`}
                color="blue"
              />
              <BiometricCard
                icon={<Thermometer className="w-5 h-5 text-orange-500" />}
                label="Skin Temp"
                value={`${biometrics.skinTemperature!.toFixed(1)}°C`}
                color="orange"
              />
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                fullWidth
                onClick={handleReset}
                leftIcon={<Pause className="w-5 h-5" />}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleStopRecording}
                leftIcon={<Check className="w-5 h-5" />}
              >
                Complete Recording
              </Button>
            </div>
          </motion.div>
        )}

        {step === 'complete' && selectedEmotion && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center"
            >
              <Check className="w-12 h-12 text-green-600" />
            </motion.div>

            <div>
              <h2 className="text-2xl font-bold text-surface-900">Recording Complete!</h2>
              <p className="text-surface-500 mt-1">
                Your {EMOTION_LABELS[selectedEmotion]} state has been recorded
              </p>
            </div>

            <div className="bg-surface-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-surface-500">Duration</span>
                <span className="font-medium">{Math.ceil(duration / 60)} minutes</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-surface-500">Intensity</span>
                <span className="font-medium">{intensity}/10</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-surface-500">Average HR</span>
                <span className="font-medium">{Math.round(biometrics.heartRate!)} BPM</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" size="lg" fullWidth onClick={handleReset}>
                Record Another
              </Button>
              <Button variant="primary" size="lg" fullWidth>
                List for Sale
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

// Biometric card component
function BiometricCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <motion.div
      className="bg-surface-50 rounded-xl p-4"
      animate={{ scale: [1, 1.02, 1] }}
      transition={{ duration: 2, repeat: Infinity, delay: Math.random() }}
    >
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-xs text-surface-500">{label}</span>
      </div>
      <p className="text-lg font-bold text-surface-900">{value}</p>
    </motion.div>
  );
}
