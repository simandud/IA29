'use client';

import { useState, useCallback, useEffect } from 'react';
import { EmotionType, EmotionState, BiometricData } from '@/types';
import { generateId } from '@/lib/utils';

interface UseEmotionRecorderOptions {
  autoStopAfter?: number; // Auto stop after X seconds
  biometricSource?: 'mock' | 'wearable';
}

export function useEmotionRecorder(options: UseEmotionRecorderOptions = {}) {
  const { autoStopAfter, biometricSource = 'mock' } = options;

  const [isRecording, setIsRecording] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionType | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [duration, setDuration] = useState(0);
  const [biometrics, setBiometrics] = useState<BiometricData>({
    heartRate: 72,
    heartRateVariability: 65,
    respiratoryRate: 14,
    skinTemperature: 36.5,
    stressLevel: 3,
  });

  // Duration counter
  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      setDuration((d) => {
        const newDuration = d + 1;
        if (autoStopAfter && newDuration >= autoStopAfter) {
          setIsRecording(false);
        }
        return newDuration;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording, autoStopAfter]);

  // Mock biometric updates
  useEffect(() => {
    if (!isRecording || biometricSource !== 'mock') return;

    const interval = setInterval(() => {
      setBiometrics((prev) => ({
        heartRate: Math.max(50, Math.min(120, prev.heartRate! + (Math.random() - 0.5) * 4)),
        heartRateVariability: Math.max(40, Math.min(100, prev.heartRateVariability! + (Math.random() - 0.5) * 3)),
        respiratoryRate: Math.max(10, Math.min(20, prev.respiratoryRate! + (Math.random() - 0.5) * 1)),
        skinTemperature: Math.max(35.5, Math.min(37.5, prev.skinTemperature! + (Math.random() - 0.5) * 0.1)),
        stressLevel: Math.max(1, Math.min(10, prev.stressLevel! + (Math.random() - 0.5) * 0.5)),
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording, biometricSource]);

  const startRecording = useCallback((emotion: EmotionType) => {
    setCurrentEmotion(emotion);
    setIsRecording(true);
    setDuration(0);
  }, []);

  const stopRecording = useCallback((): EmotionState | null => {
    if (!currentEmotion || !isRecording) return null;

    setIsRecording(false);

    const emotionState: EmotionState = {
      id: generateId(),
      type: currentEmotion,
      intensity: intensity as any,
      duration: Math.ceil(duration / 60),
      timestamp: new Date(),
      source: {
        device: 'apple_watch',
        biometrics,
      },
      metadata: {},
    };

    return emotionState;
  }, [currentEmotion, isRecording, intensity, duration, biometrics]);

  const reset = useCallback(() => {
    setIsRecording(false);
    setCurrentEmotion(null);
    setIntensity(5);
    setDuration(0);
  }, []);

  return {
    isRecording,
    currentEmotion,
    intensity,
    duration,
    biometrics,
    setIntensity,
    setCurrentEmotion,
    startRecording,
    stopRecording,
    reset,
  };
}

// Hook for real-time emotion data
export function useEmotionStream(emotionId: string | null) {
  const [emotionData, setEmotionData] = useState<EmotionState | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!emotionId) {
      setEmotionData(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    // In production, this would connect to a WebSocket for real-time updates
    const timeout = setTimeout(() => {
      setIsLoading(false);
      // Mock data
    }, 1000);

    return () => clearTimeout(timeout);
  }, [emotionId]);

  return { emotionData, isLoading, error };
}

// Hook for emotion analytics
export function useEmotionAnalytics(timeRange: '7d' | '30d' | '90d' = '7d') {
  const [analytics, setAnalytics] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);

    // Simulate API call
    const timeout = setTimeout(() => {
      setIsLoading(false);
      // Would fetch from API in production
    }, 500);

    return () => clearTimeout(timeout);
  }, [timeRange]);

  return { analytics, isLoading };
}
