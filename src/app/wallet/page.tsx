'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Copy,
  ExternalLink,
  RefreshCw,
  Send,
  Download,
  QrCode,
  Shield,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { Card, Button, Badge, Input } from '@/components/ui';
import { useStore } from '@/store/useStore';
import { formatSOL, formatUSD, truncateAddress, getEmotionEmoji, cn } from '@/lib/utils';
import { EMOTION_LABELS } from '@/lib/constants';

export default function WalletPage() {
  const { user, walletAddress, transactions } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'send' | 'receive'>('overview');
  const [copied, setCopied] = useState(false);

  const balance = user?.stats.totalEarnings || 0;
  const solPrice = 150; // Mock SOL price

  const handleCopy = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-surface-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-surface-900">Wallet</h1>
            <p className="text-surface-500">Manage your SOL and emotion earnings</p>
          </div>
          <Button variant="ghost" leftIcon={<RefreshCw className="w-4 h-4" />}>
            Refresh
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main balance card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <Card
              variant="elevated"
              padding="none"
              className="overflow-hidden bg-gradient-to-br from-primary-600 to-purple-600"
            >
              <div className="p-6 text-white">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <Wallet className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/70">Solana Wallet</p>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm">
                          {truncateAddress(walletAddress || '', 8)}
                        </span>
                        <button
                          onClick={handleCopy}
                          className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        {copied && (
                          <span className="text-xs text-green-300">Copied!</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-300">
                    <span className="w-2 h-2 rounded-full bg-green-400 mr-1.5" />
                    Connected
                  </Badge>
                </div>

                <div className="mb-8">
                  <p className="text-sm text-white/70 mb-1">Total Balance</p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold">{balance.toFixed(4)}</span>
                    <span className="text-xl text-white/70">SOL</span>
                  </div>
                  <p className="text-white/60 mt-1">
                    ≈ {formatUSD(balance * solPrice)}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    className="flex-1 bg-white/20 text-white border-0 hover:bg-white/30"
                    leftIcon={<Send className="w-4 h-4" />}
                    onClick={() => setActiveTab('send')}
                  >
                    Send
                  </Button>
                  <Button
                    variant="secondary"
                    className="flex-1 bg-white/20 text-white border-0 hover:bg-white/30"
                    leftIcon={<Download className="w-4 h-4" />}
                    onClick={() => setActiveTab('receive')}
                  >
                    Receive
                  </Button>
                  <Button
                    variant="secondary"
                    className="bg-white/20 text-white border-0 hover:bg-white/30"
                    leftIcon={<QrCode className="w-4 h-4" />}
                  >
                    QR
                  </Button>
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 bg-white/10">
                <div className="p-4 text-center border-r border-white/10">
                  <p className="text-2xl font-bold text-white">
                    {user?.stats.emotionsSold || 0}
                  </p>
                  <p className="text-xs text-white/60">Emotions Sold</p>
                </div>
                <div className="p-4 text-center border-r border-white/10">
                  <p className="text-2xl font-bold text-white">
                    {user?.stats.emotionsBought || 0}
                  </p>
                  <p className="text-xs text-white/60">Emotions Bought</p>
                </div>
                <div className="p-4 text-center">
                  <p className="text-2xl font-bold text-white">
                    {formatSOL(user?.stats.totalSpent || 0)}
                  </p>
                  <p className="text-xs text-white/60">Total Spent</p>
                </div>
              </div>
            </Card>

            {/* Tabs content */}
            {activeTab === 'send' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <Card variant="elevated" padding="lg">
                  <h3 className="font-semibold text-surface-900 mb-4">Send SOL</h3>
                  <div className="space-y-4">
                    <Input
                      label="Recipient Address"
                      placeholder="Enter Solana address"
                    />
                    <Input
                      label="Amount (SOL)"
                      type="number"
                      placeholder="0.00"
                    />
                    <div className="flex gap-2">
                      {[0.1, 0.5, 1, 'Max'].map((amount) => (
                        <button
                          key={amount}
                          className="px-3 py-1 text-sm bg-surface-100 hover:bg-surface-200 rounded-lg transition-colors"
                        >
                          {amount}
                        </button>
                      ))}
                    </div>
                    <Button variant="primary" fullWidth>
                      Send SOL
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'receive' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <Card variant="elevated" padding="lg" className="text-center">
                  <h3 className="font-semibold text-surface-900 mb-4">Receive SOL</h3>
                  <div className="w-48 h-48 mx-auto bg-surface-100 rounded-2xl flex items-center justify-center mb-4">
                    <QrCode className="w-24 h-24 text-surface-400" />
                  </div>
                  <p className="text-sm text-surface-500 mb-2">Your Solana Address</p>
                  <div className="flex items-center justify-center gap-2 p-3 bg-surface-50 rounded-xl">
                    <code className="text-sm font-mono text-surface-700">
                      {truncateAddress(walletAddress || '', 12)}
                    </code>
                    <button
                      onClick={handleCopy}
                      className="p-1.5 hover:bg-surface-200 rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4 text-surface-500" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Earnings breakdown */}
            <Card variant="elevated" padding="md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-surface-900">Earnings</h3>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-surface-500">This Week</span>
                  <span className="font-medium text-green-600">+2.45 SOL</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-surface-500">This Month</span>
                  <span className="font-medium text-green-600">+12.8 SOL</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-surface-500">All Time</span>
                  <span className="font-medium text-surface-900">
                    {formatSOL(user?.stats.totalEarnings || 0)}
                  </span>
                </div>
              </div>
            </Card>

            {/* Security */}
            <Card variant="bordered" padding="md">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-primary-600" />
                <h3 className="font-semibold text-surface-900">Security</h3>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2 text-green-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Wallet connected
                </li>
                <li className="flex items-center gap-2 text-green-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Biometric verification
                </li>
                <li className="flex items-center gap-2 text-surface-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-surface-300" />
                  2FA (optional)
                </li>
              </ul>
            </Card>
          </motion.div>
        </div>

        {/* Recent transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Card variant="elevated" padding="lg">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-surface-900">Recent Transactions</h3>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>

            <div className="space-y-3">
              {transactions.map((tx, index) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4 p-4 bg-surface-50 rounded-xl hover:bg-surface-100 transition-colors"
                >
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center',
                      tx.type === 'sale'
                        ? 'bg-green-100'
                        : tx.type === 'purchase'
                        ? 'bg-blue-100'
                        : 'bg-surface-200'
                    )}
                  >
                    {tx.type === 'sale' ? (
                      <ArrowDownRight className="w-5 h-5 text-green-600" />
                    ) : tx.type === 'purchase' ? (
                      <ArrowUpRight className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Wallet className="w-5 h-5 text-surface-600" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-surface-900 capitalize">{tx.type}</p>
                      {tx.emotion && (
                        <span className="text-lg">{getEmotionEmoji(tx.emotion)}</span>
                      )}
                    </div>
                    <p className="text-sm text-surface-500">
                      {tx.emotion ? EMOTION_LABELS[tx.emotion] : 'Wallet'} •{' '}
                      {new Date(tx.timestamp).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <p
                      className={cn(
                        'font-medium',
                        tx.type === 'sale' ? 'text-green-600' : 'text-surface-900'
                      )}
                    >
                      {tx.type === 'sale' ? '+' : '-'}
                      {formatSOL(tx.amount)}
                    </p>
                    <p className="text-xs text-surface-400">
                      {formatUSD(tx.amount * solPrice)}
                    </p>
                  </div>

                  <button className="p-2 hover:bg-surface-200 rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4 text-surface-400" />
                  </button>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
