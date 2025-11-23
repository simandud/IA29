'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Shield, Zap, TrendingUp, Globe, Sparkles, Users } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { EmotionCard } from '@/components/emotion';
import { useStore } from '@/store/useStore';
import { formatNumber, getEmotionEmoji } from '@/lib/utils';
import { EMOTIONS, EMOTION_LABELS } from '@/lib/constants';

export default function HomePage() {
  const { listings } = useStore();
  const featuredListings = listings.slice(0, 4);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-purple-50 py-20 lg:py-32">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 rounded-full"
                >
                  <Sparkles className="w-4 h-4 text-primary-600" />
                  <span className="text-sm font-medium text-primary-700">
                    The Future of Emotional Wellness
                  </span>
                </motion.div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-surface-900 leading-tight">
                  Trade Your{' '}
                  <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                    Emotional States
                  </span>
                </h1>

                <p className="text-lg text-surface-600 max-w-xl">
                  The world's first marketplace for trading verified emotional states.
                  Monetize your well-being and access the emotions you need, when you need them.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/marketplace">
                  <Button size="xl" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    Explore Marketplace
                  </Button>
                </Link>
                <Link href="/record">
                  <Button variant="outline" size="xl">
                    Start Recording
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-surface-900">$2.4M+</p>
                  <p className="text-sm text-surface-500">Total Volume</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-surface-900">50K+</p>
                  <p className="text-sm text-surface-500">Active Users</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-surface-900">1M+</p>
                  <p className="text-sm text-surface-500">Emotions Traded</p>
                </div>
              </div>
            </motion.div>

            {/* Right content - Floating emotion cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative h-[500px]">
                {/* Floating emotion bubbles */}
                {EMOTIONS.slice(0, 6).map((emotion, index) => (
                  <motion.div
                    key={emotion}
                    className="absolute"
                    style={{
                      top: `${15 + (index % 3) * 30}%`,
                      left: `${10 + (index % 2) * 40 + Math.random() * 20}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 4 + index,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  >
                    <div className="w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center">
                      <span className="text-4xl">{getEmotionEmoji(emotion)}</span>
                    </div>
                  </motion.div>
                ))}

                {/* Central card */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {featuredListings[0] && (
                    <EmotionCard listing={featuredListings[0]} compact />
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 mb-4">
              How SENTISWAP Works
            </h2>
            <p className="text-lg text-surface-600 max-w-2xl mx-auto">
              Three simple steps to start trading emotional states
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Record & Verify',
                description:
                  'Capture your emotional states through connected wearables. Our AI verifies authenticity through biometric data.',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: 'List & Price',
                description:
                  'Set your price and duration. Higher verification levels and intensity command premium prices.',
                color: 'from-purple-500 to-pink-500',
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Trade & Earn',
                description:
                  'Buyers purchase your emotional states instantly via Solana. You earn SOL for sharing your well-being.',
                color: 'from-amber-500 to-orange-500',
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card variant="bordered" padding="lg" hover className="h-full">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-6`}
                  >
                    {step.icon}
                  </div>
                  <div className="text-sm font-medium text-primary-600 mb-2">
                    Step {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-surface-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-surface-600">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-surface-900 mb-2">
                Featured Emotions
              </h2>
              <p className="text-surface-600">
                Top-rated emotional states available now
              </p>
            </div>
            <Link href="/marketplace">
              <Button variant="ghost" rightIcon={<ArrowRight className="w-4 h-4" />}>
                View All
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredListings.map((listing, index) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <EmotionCard listing={listing} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 mb-6">
                Why Trade Emotions on SENTISWAP?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: <Globe className="w-6 h-6 text-primary-600" />,
                    title: 'Global Marketplace',
                    description: 'Access emotional states from people worldwide, 24/7.',
                  },
                  {
                    icon: <Shield className="w-6 h-6 text-primary-600" />,
                    title: 'Verified & Secure',
                    description: 'Biometric verification ensures authentic emotional states.',
                  },
                  {
                    icon: <Zap className="w-6 h-6 text-primary-600" />,
                    title: 'Instant Transactions',
                    description: 'Solana blockchain enables sub-second, low-fee transfers.',
                  },
                  {
                    icon: <Users className="w-6 h-6 text-primary-600" />,
                    title: 'Community Driven',
                    description: 'Ratings and reviews ensure quality emotional experiences.',
                  },
                ].map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-surface-900 mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-surface-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-primary-100 to-purple-100 rounded-3xl p-8 overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-5" />
                <div className="relative space-y-6">
                  {/* Stats cards */}
                  <Card variant="glass" padding="md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-surface-500">Your Earnings</p>
                        <p className="text-2xl font-bold text-surface-900">124.5 SOL</p>
                      </div>
                      <div className="text-green-500 text-sm font-medium">+23% this week</div>
                    </div>
                  </Card>
                  <Card variant="glass" padding="md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-surface-500">Emotions Sold</p>
                        <p className="text-2xl font-bold text-surface-900">892</p>
                      </div>
                      <div className="flex gap-1">
                        {['calm', 'focus', 'happy'].map((e) => (
                          <span key={e} className="text-lg">
                            {getEmotionEmoji(e as any)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                  <Card variant="glass" padding="md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-surface-500">Seller Rating</p>
                        <p className="text-2xl font-bold text-surface-900">4.8/5.0</p>
                      </div>
                      <div className="text-amber-400">★★★★★</div>
                    </div>
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to Start Trading Emotions?
            </h2>
            <p className="text-lg text-primary-100 max-w-2xl mx-auto">
              Join thousands of users already monetizing their well-being and accessing
              emotional states on demand.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/marketplace">
                <Button
                  variant="secondary"
                  size="xl"
                  className="bg-white text-primary-600 hover:bg-primary-50"
                >
                  Browse Marketplace
                </Button>
              </Link>
              <Link href="/record">
                <Button
                  variant="outline"
                  size="xl"
                  className="border-white text-white hover:bg-white/10"
                >
                  Start Selling
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
