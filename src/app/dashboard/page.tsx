'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Wallet,
  ShoppingCart,
  Package,
} from 'lucide-react';
import { Card, Button, Badge, Avatar } from '@/components/ui';
import { useStore } from '@/store/useStore';
import { formatSOL, formatUSD, getEmotionEmoji, getEmotionGradient, cn } from '@/lib/utils';
import { EMOTION_LABELS } from '@/lib/constants';

export default function DashboardPage() {
  const { user, analytics, transactions, purchases, userListings } = useStore();
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');

  if (!user || !analytics) {
    return (
      <div className="min-h-screen bg-surface-50 flex items-center justify-center">
        <p className="text-surface-500">Loading dashboard...</p>
      </div>
    );
  }

  const stats = [
    {
      label: 'Total Earnings',
      value: formatSOL(user.stats.totalEarnings),
      subValue: formatUSD(user.stats.totalEarnings * 150),
      change: '+23.5%',
      isPositive: true,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
    },
    {
      label: 'Emotions Sold',
      value: user.stats.emotionsSold.toString(),
      subValue: 'All time',
      change: '+12%',
      isPositive: true,
      icon: Package,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Emotions Bought',
      value: user.stats.emotionsBought.toString(),
      subValue: 'All time',
      change: '+8%',
      isPositive: true,
      icon: ShoppingCart,
      color: 'from-purple-500 to-pink-500',
    },
    {
      label: 'Average Rating',
      value: user.stats.averageRating.toFixed(1),
      subValue: `${user.stats.totalReviews} reviews`,
      change: '+0.2',
      isPositive: true,
      icon: Activity,
      color: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <div className="min-h-screen bg-surface-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-surface-900">Dashboard</h1>
            <p className="text-surface-500">
              Welcome back, {user.displayName}! Here's your emotional commerce overview.
            </p>
          </div>

          {/* Time range selector */}
          <div className="flex gap-1 bg-white p-1 rounded-xl shadow-sm">
            {(['7d', '30d', '90d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  timeRange === range
                    ? 'bg-primary-500 text-white'
                    : 'text-surface-600 hover:bg-surface-100'
                )}
              >
                {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : '90 Days'}
              </button>
            ))}
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card variant="elevated" padding="md" className="relative overflow-hidden">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-surface-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-surface-900">{stat.value}</p>
                    <p className="text-xs text-surface-400 mt-1">{stat.subValue}</p>
                  </div>
                  <div
                    className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br',
                      stat.color
                    )}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1">
                  {stat.isPositive ? (
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                  )}
                  <span
                    className={cn(
                      'text-sm font-medium',
                      stat.isPositive ? 'text-green-500' : 'text-red-500'
                    )}
                  >
                    {stat.change}
                  </span>
                  <span className="text-sm text-surface-400">vs last period</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Emotion breakdown chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card variant="elevated" padding="lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-semibold text-surface-900">Emotion Activity</h3>
                  <p className="text-sm text-surface-500">Your emotional patterns over time</p>
                </div>
                <BarChart3 className="w-5 h-5 text-surface-400" />
              </div>

              {/* Mock chart - bars */}
              <div className="h-64 flex items-end gap-2">
                {analytics.dailyEmotions.map((day, index) => (
                  <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full space-y-1">
                      {day.emotions.slice(0, 3).map((emo) => (
                        <motion.div
                          key={emo.type}
                          initial={{ height: 0 }}
                          animate={{ height: `${emo.count * 15}px` }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          className={cn(
                            'w-full rounded-sm bg-gradient-to-t',
                            getEmotionGradient(emo.type)
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-surface-400">
                      {new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}
                    </span>
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-surface-100">
                {analytics.topEmotions.slice(0, 5).map((emo) => (
                  <div key={emo.emotion} className="flex items-center gap-2">
                    <span className="text-lg">{getEmotionEmoji(emo.emotion)}</span>
                    <span className="text-sm text-surface-600">{EMOTION_LABELS[emo.emotion]}</span>
                    <span className="text-xs text-surface-400">{emo.percentage}%</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Top emotions pie */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card variant="elevated" padding="lg" className="h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-surface-900">Top Emotions</h3>
                <PieChart className="w-5 h-5 text-surface-400" />
              </div>

              {/* Circular progress indicators */}
              <div className="space-y-4">
                {analytics.topEmotions.slice(0, 5).map((emo, index) => (
                  <div key={emo.emotion} className="flex items-center gap-4">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br',
                        getEmotionGradient(emo.emotion)
                      )}
                    >
                      <span className="text-xl">{getEmotionEmoji(emo.emotion)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-surface-900">
                          {EMOTION_LABELS[emo.emotion]}
                        </span>
                        <span className="text-sm text-surface-500">{emo.percentage}%</span>
                      </div>
                      <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${emo.percentage}%` }}
                          transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                          className={cn(
                            'h-full rounded-full bg-gradient-to-r',
                            getEmotionGradient(emo.emotion)
                          )}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {emo.trend === 'up' && (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      )}
                      {emo.trend === 'down' && (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Recent transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card variant="elevated" padding="lg">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-surface-900">Recent Transactions</h3>
                <p className="text-sm text-surface-500">Your latest emotional commerce activity</p>
              </div>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-100">
                    <th className="text-left text-xs font-medium text-surface-500 uppercase tracking-wider pb-3">
                      Type
                    </th>
                    <th className="text-left text-xs font-medium text-surface-500 uppercase tracking-wider pb-3">
                      Emotion
                    </th>
                    <th className="text-left text-xs font-medium text-surface-500 uppercase tracking-wider pb-3">
                      Amount
                    </th>
                    <th className="text-left text-xs font-medium text-surface-500 uppercase tracking-wider pb-3">
                      Status
                    </th>
                    <th className="text-left text-xs font-medium text-surface-500 uppercase tracking-wider pb-3">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {transactions.slice(0, 5).map((tx) => (
                    <tr key={tx.id} className="hover:bg-surface-50">
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              'w-8 h-8 rounded-lg flex items-center justify-center',
                              tx.type === 'sale'
                                ? 'bg-green-100'
                                : tx.type === 'purchase'
                                ? 'bg-blue-100'
                                : 'bg-surface-100'
                            )}
                          >
                            {tx.type === 'sale' ? (
                              <ArrowUpRight className="w-4 h-4 text-green-600" />
                            ) : tx.type === 'purchase' ? (
                              <ArrowDownRight className="w-4 h-4 text-blue-600" />
                            ) : (
                              <Wallet className="w-4 h-4 text-surface-600" />
                            )}
                          </div>
                          <span className="text-sm font-medium text-surface-900 capitalize">
                            {tx.type}
                          </span>
                        </div>
                      </td>
                      <td className="py-4">
                        {tx.emotion ? (
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{getEmotionEmoji(tx.emotion)}</span>
                            <span className="text-sm text-surface-600">
                              {EMOTION_LABELS[tx.emotion]}
                            </span>
                          </div>
                        ) : (
                          <span className="text-sm text-surface-400">-</span>
                        )}
                      </td>
                      <td className="py-4">
                        <span
                          className={cn(
                            'text-sm font-medium',
                            tx.type === 'sale' ? 'text-green-600' : 'text-surface-900'
                          )}
                        >
                          {tx.type === 'sale' ? '+' : '-'}
                          {formatSOL(tx.amount)}
                        </span>
                      </td>
                      <td className="py-4">
                        <Badge
                          variant="status"
                          status={tx.status === 'confirmed' ? 'completed' : 'pending'}
                          size="sm"
                        >
                          {tx.status}
                        </Badge>
                      </td>
                      <td className="py-4">
                        <span className="text-sm text-surface-500">
                          {new Date(tx.timestamp).toLocaleDateString()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
