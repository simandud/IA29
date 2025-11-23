'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Watch, Radio, History, TrendingUp, ArrowRight } from 'lucide-react';
import { EmotionRecorder } from '@/components/emotion';
import { Card, Button, Badge } from '@/components/ui';
import { useStore } from '@/store/useStore';
import { formatTimeAgo, getEmotionEmoji, getEmotionGradient, cn } from '@/lib/utils';
import { EMOTION_LABELS } from '@/lib/constants';

export default function RecordPage() {
  const { user, emotionHistory } = useStore();
  const [showHistory, setShowHistory] = useState(false);

  const connectedDevices = user?.connectedDevices || [];

  return (
    <div className="min-h-screen bg-surface-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-surface-900 mb-2">Record Your Emotions</h1>
          <p className="text-surface-600">
            Capture your emotional state and turn it into tradeable assets
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main recorder */}
          <div className="lg:col-span-2">
            <EmotionRecorder />

            {/* Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6"
            >
              <Card variant="bordered" padding="md">
                <h3 className="font-semibold text-surface-900 mb-3">Tips for Better Recordings</h3>
                <ul className="space-y-2 text-sm text-surface-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500">•</span>
                    Record during peak emotional moments for higher intensity scores
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500">•</span>
                    Connect wearable devices to increase verification level and price
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500">•</span>
                    Longer recordings (15+ minutes) are more valuable to buyers
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500">•</span>
                    Add context and tags to help buyers find your emotions
                  </li>
                </ul>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Connected devices */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card variant="elevated" padding="md">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-surface-900">Connected Devices</h3>
                  <Watch className="w-5 h-5 text-surface-400" />
                </div>

                {connectedDevices.length > 0 ? (
                  <div className="space-y-3">
                    {connectedDevices.map((device) => (
                      <div
                        key={device}
                        className="flex items-center gap-3 p-3 bg-surface-50 rounded-xl"
                      >
                        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                          <Watch className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-surface-900 capitalize">
                            {device.replace('_', ' ')}
                          </p>
                          <p className="text-xs text-green-600">Connected</p>
                        </div>
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Watch className="w-12 h-12 text-surface-300 mx-auto mb-3" />
                    <p className="text-sm text-surface-500 mb-3">No devices connected</p>
                    <Button variant="outline" size="sm">
                      Connect Device
                    </Button>
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-surface-100">
                  <Button variant="ghost" size="sm" fullWidth>
                    Manage Devices
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card variant="elevated" padding="md">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-surface-900">Your Stats</h3>
                  <TrendingUp className="w-5 h-5 text-surface-400" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-surface-50 rounded-xl text-center">
                    <p className="text-2xl font-bold text-surface-900">
                      {user?.stats.emotionsSold || 0}
                    </p>
                    <p className="text-xs text-surface-500">Emotions Sold</p>
                  </div>
                  <div className="p-3 bg-surface-50 rounded-xl text-center">
                    <p className="text-2xl font-bold text-surface-900">
                      {user?.stats.currentStreak || 0}
                    </p>
                    <p className="text-xs text-surface-500">Day Streak</p>
                  </div>
                  <div className="p-3 bg-surface-50 rounded-xl text-center">
                    <p className="text-2xl font-bold text-surface-900">
                      {user?.stats.averageRating.toFixed(1) || '0.0'}
                    </p>
                    <p className="text-xs text-surface-500">Avg Rating</p>
                  </div>
                  <div className="p-3 bg-surface-50 rounded-xl text-center">
                    <p className="text-2xl font-bold text-surface-900">
                      {user?.stats.totalEarnings.toFixed(1) || '0.0'}
                    </p>
                    <p className="text-xs text-surface-500">SOL Earned</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Recent recordings */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card variant="elevated" padding="md">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-surface-900">Recent Recordings</h3>
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="text-primary-600 text-sm font-medium"
                  >
                    {showHistory ? 'Hide' : 'View All'}
                  </button>
                </div>

                {emotionHistory.length > 0 ? (
                  <div className="space-y-3">
                    {emotionHistory.slice(0, showHistory ? 10 : 3).map((emotion, index) => (
                      <motion.div
                        key={emotion.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-3 p-3 bg-surface-50 rounded-xl"
                      >
                        <div
                          className={cn(
                            'w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br',
                            getEmotionGradient(emotion.type)
                          )}
                        >
                          <span className="text-xl">{getEmotionEmoji(emotion.type)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-surface-900">
                            {EMOTION_LABELS[emotion.type]}
                          </p>
                          <p className="text-xs text-surface-500">
                            {formatTimeAgo(emotion.timestamp)} • {emotion.duration}min
                          </p>
                        </div>
                        <Badge variant="default" size="sm">
                          {emotion.intensity}/10
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <History className="w-12 h-12 text-surface-300 mx-auto mb-3" />
                    <p className="text-sm text-surface-500">No recordings yet</p>
                  </div>
                )}
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
