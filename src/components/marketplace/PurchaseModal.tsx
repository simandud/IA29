'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Loader2, ExternalLink, AlertCircle, Shield, Clock, Sparkles } from 'lucide-react';
import { EmotionListing } from '@/types';
import { Button, Badge, Avatar, Card } from '@/components/ui';
import { formatSOL, formatUSD, formatDuration, getEmotionEmoji, getEmotionGradient, cn } from '@/lib/utils';
import { EMOTION_LABELS, VERIFICATION_BADGES } from '@/lib/constants';

interface PurchaseModalProps {
  listing: EmotionListing;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

type PurchaseStep = 'review' | 'confirming' | 'success' | 'error';

export function PurchaseModal({ listing, isOpen, onClose, onConfirm }: PurchaseModalProps) {
  const [step, setStep] = useState<PurchaseStep>('review');
  const [error, setError] = useState<string | null>(null);

  const solPrice = 150; // Mock SOL price in USD

  const handlePurchase = async () => {
    setStep('confirming');
    setError(null);

    try {
      await onConfirm();
      setStep('success');
    } catch (err) {
      setError('Transaction failed. Please try again.');
      setStep('error');
    }
  };

  const handleClose = () => {
    setStep('review');
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header with gradient */}
          <div
            className={cn(
              'relative h-32 bg-gradient-to-br flex items-center justify-center',
              getEmotionGradient(listing.emotion.type)
            )}
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <motion.span
              className="text-6xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {getEmotionEmoji(listing.emotion.type)}
            </motion.span>
          </div>

          <div className="p-6">
            {step === 'review' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* Emotion info */}
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-surface-900">
                    {EMOTION_LABELS[listing.emotion.type]}
                  </h2>
                  <p className="text-surface-500">{listing.description}</p>
                </div>

                {/* Seller info */}
                <div className="flex items-center gap-3 p-3 bg-surface-50 rounded-xl">
                  <Avatar src={listing.sellerAvatar} alt={listing.sellerName} size="md" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-surface-900">{listing.sellerName}</span>
                      <Badge
                        variant="verification"
                        verification={listing.verificationLevel}
                        size="sm"
                      >
                        <Shield className="w-3 h-3 mr-0.5" />
                        {VERIFICATION_BADGES[listing.verificationLevel].label}
                      </Badge>
                    </div>
                    <p className="text-sm text-surface-500">
                      {listing.sellerRating.toFixed(1)} • {listing.sellerTotalSales} sales
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-surface-50 rounded-xl text-center">
                    <Clock className="w-5 h-5 text-surface-400 mx-auto mb-1" />
                    <p className="text-sm text-surface-500">Duration</p>
                    <p className="font-semibold text-surface-900">
                      {formatDuration(listing.durationOffered)}
                    </p>
                  </div>
                  <div className="p-3 bg-surface-50 rounded-xl text-center">
                    <Sparkles className="w-5 h-5 text-surface-400 mx-auto mb-1" />
                    <p className="text-sm text-surface-500">Intensity</p>
                    <p className="font-semibold text-surface-900">
                      {listing.emotion.intensity}/10
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="p-4 bg-primary-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-surface-600">Total Price</span>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-surface-900">
                        {formatSOL(listing.price)}
                      </p>
                      <p className="text-sm text-surface-500">
                        ≈ {formatUSD(listing.price * solPrice)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action */}
                <Button variant="primary" size="lg" fullWidth onClick={handlePurchase}>
                  Confirm Purchase
                </Button>

                <p className="text-xs text-center text-surface-400">
                  By purchasing, you agree to our Terms of Service
                </p>
              </motion.div>
            )}

            {step === 'confirming' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-8 text-center"
              >
                <Loader2 className="w-16 h-16 text-primary-500 mx-auto mb-4 animate-spin" />
                <h3 className="text-xl font-bold text-surface-900 mb-2">
                  Processing Transaction
                </h3>
                <p className="text-surface-500">
                  Please confirm the transaction in your wallet...
                </p>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                  className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center"
                >
                  <Check className="w-10 h-10 text-green-600" />
                </motion.div>
                <h3 className="text-xl font-bold text-surface-900 mb-2">
                  Purchase Complete!
                </h3>
                <p className="text-surface-500 mb-6">
                  Your {EMOTION_LABELS[listing.emotion.type]} session is now active.
                  Enjoy your emotional experience!
                </p>
                <div className="space-y-3">
                  <Button variant="primary" fullWidth onClick={handleClose}>
                    Start Experience
                  </Button>
                  <Button
                    variant="ghost"
                    fullWidth
                    rightIcon={<ExternalLink className="w-4 h-4" />}
                  >
                    View Transaction
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 'error' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-8 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                  <AlertCircle className="w-10 h-10 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-surface-900 mb-2">
                  Transaction Failed
                </h3>
                <p className="text-surface-500 mb-6">{error}</p>
                <div className="space-y-3">
                  <Button variant="primary" fullWidth onClick={handlePurchase}>
                    Try Again
                  </Button>
                  <Button variant="ghost" fullWidth onClick={handleClose}>
                    Cancel
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
