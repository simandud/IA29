'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Settings,
  Star,
  Calendar,
  MapPin,
  Link as LinkIcon,
  Edit2,
  Shield,
  Award,
  TrendingUp,
} from 'lucide-react';
import { Card, Button, Badge, Avatar } from '@/components/ui';
import { EmotionCard } from '@/components/emotion';
import { useStore } from '@/store/useStore';
import { formatSOL, formatNumber, getEmotionEmoji, cn } from '@/lib/utils';
import { VERIFICATION_BADGES, EMOTION_LABELS } from '@/lib/constants';

export default function ProfilePage() {
  const { user, userListings, purchases } = useStore();
  const [activeTab, setActiveTab] = useState<'listings' | 'purchases' | 'reviews'>('listings');

  if (!user) {
    return (
      <div className="min-h-screen bg-surface-50 flex items-center justify-center">
        <p className="text-surface-500">Please connect your wallet</p>
      </div>
    );
  }

  const tabs = [
    { id: 'listings', label: 'My Listings', count: userListings.length },
    { id: 'purchases', label: 'Purchases', count: purchases.length },
    { id: 'reviews', label: 'Reviews', count: user.stats.totalReviews },
  ];

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Profile header */}
      <div className="bg-gradient-to-br from-primary-500 to-purple-600 pt-8 pb-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10"
              leftIcon={<Settings className="w-4 h-4" />}
            >
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Profile card */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card variant="elevated" padding="lg">
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <Avatar
                    src={user.avatar}
                    alt={user.displayName}
                    size="xl"
                    className="w-32 h-32 ring-4 ring-white"
                  />
                  <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-surface-50">
                    <Edit2 className="w-4 h-4 text-surface-600" />
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h1 className="text-2xl font-bold text-surface-900">{user.displayName}</h1>
                      <Badge
                        variant="verification"
                        verification={user.verificationLevel}
                        size="md"
                      >
                        <Shield className="w-3 h-3 mr-1" />
                        {VERIFICATION_BADGES[user.verificationLevel].label}
                      </Badge>
                    </div>
                    <p className="text-surface-500">@{user.username}</p>
                  </div>
                  <Button variant="outline" leftIcon={<Edit2 className="w-4 h-4" />}>
                    Edit Profile
                  </Button>
                </div>

                <p className="text-surface-600 mt-4 max-w-2xl">{user.bio}</p>

                <div className="flex flex-wrap gap-4 mt-4 text-sm text-surface-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {new Date(user.joinedAt).toLocaleDateString('en', { month: 'long', year: 'numeric' })}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    Global
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-surface-100">
                  <div>
                    <p className="text-2xl font-bold text-surface-900">
                      {formatSOL(user.stats.totalEarnings)}
                    </p>
                    <p className="text-sm text-surface-500">Total Earnings</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-surface-900">
                      {formatNumber(user.stats.emotionsSold)}
                    </p>
                    <p className="text-sm text-surface-500">Emotions Sold</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-surface-900 flex items-center gap-1">
                      <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                      {user.stats.averageRating.toFixed(1)}
                    </p>
                    <p className="text-sm text-surface-500">{user.stats.totalReviews} Reviews</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-surface-900">
                      {user.stats.currentStreak}
                    </p>
                    <p className="text-sm text-surface-500">Day Streak</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6"
        >
          <Card variant="bordered" padding="md">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-primary-600" />
              <h3 className="font-semibold text-surface-900">Achievements</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: '🏆', label: 'Top Seller', desc: '100+ sales' },
                { icon: '⭐', label: 'Five Star', desc: '4.8+ rating' },
                { icon: '🔥', label: 'Hot Streak', desc: '30+ days' },
                { icon: '🧘', label: 'Calm Master', desc: 'Top calm seller' },
                { icon: '💎', label: 'Premium', desc: 'Biometric verified' },
              ].map((achievement) => (
                <div
                  key={achievement.label}
                  className="flex items-center gap-2 px-3 py-2 bg-surface-50 rounded-xl"
                >
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-surface-900">{achievement.label}</p>
                    <p className="text-xs text-surface-500">{achievement.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Tabs */}
        <div className="mt-8">
          <div className="flex gap-1 bg-white p-1 rounded-xl shadow-sm w-fit">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2',
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white'
                    : 'text-surface-600 hover:bg-surface-100'
                )}
              >
                {tab.label}
                <span
                  className={cn(
                    'px-2 py-0.5 rounded-full text-xs',
                    activeTab === tab.id ? 'bg-white/20' : 'bg-surface-100'
                  )}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="mt-6">
            {activeTab === 'listings' && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {userListings.map((listing, index) => (
                  <motion.div
                    key={listing.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <EmotionCard listing={listing} />
                  </motion.div>
                ))}
                {userListings.length === 0 && (
                  <Card variant="bordered" padding="lg" className="col-span-full text-center">
                    <p className="text-surface-500">No active listings</p>
                    <Button variant="primary" className="mt-4">
                      Create Listing
                    </Button>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'purchases' && (
              <div className="space-y-4">
                {purchases.map((purchase, index) => (
                  <motion.div
                    key={purchase.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card variant="bordered" padding="md">
                      <div className="flex items-center gap-4">
                        <div className="text-4xl">{getEmotionEmoji(purchase.emotion)}</div>
                        <div className="flex-1">
                          <h4 className="font-medium text-surface-900">
                            {EMOTION_LABELS[purchase.emotion]}
                          </h4>
                          <p className="text-sm text-surface-500">
                            {purchase.duration} min • {formatSOL(purchase.price)}
                          </p>
                        </div>
                        <Badge variant="status" status={purchase.status as any}>
                          {purchase.status}
                        </Badge>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {[
                  { user: 'Alex M.', rating: 5, comment: 'Amazing calm state, really helped with my anxiety!', emotion: 'calm' },
                  { user: 'Sarah K.', rating: 5, comment: 'Best focus session ever. Finished my project in record time.', emotion: 'focus' },
                  { user: 'Mike T.', rating: 4, comment: 'Great energy boost for my morning workout.', emotion: 'energy' },
                ].map((review, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card variant="bordered" padding="md">
                      <div className="flex items-start gap-4">
                        <Avatar
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${review.user}`}
                          alt={review.user}
                          size="md"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-surface-900">{review.user}</span>
                            <div className="flex text-amber-400">
                              {Array.from({ length: review.rating }).map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-surface-600">{review.comment}</p>
                          <p className="text-xs text-surface-400 mt-2">
                            Purchased: {EMOTION_LABELS[review.emotion as keyof typeof EMOTION_LABELS]}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
