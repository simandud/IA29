'use client';

import { motion } from 'framer-motion';
import { Heart, Clock, Star, Shield, Zap } from 'lucide-react';
import { EmotionListing } from '@/types';
import { Card, Badge, Avatar, Button } from '@/components/ui';
import { formatSOL, formatDuration, formatTimeAgo, getEmotionEmoji, getEmotionGradient, cn } from '@/lib/utils';
import { EMOTION_LABELS, VERIFICATION_BADGES } from '@/lib/constants';

interface EmotionCardProps {
  listing: EmotionListing;
  onPurchase?: (id: string) => void;
  onFavorite?: (id: string) => void;
  isFavorite?: boolean;
  compact?: boolean;
}

export function EmotionCard({
  listing,
  onPurchase,
  onFavorite,
  isFavorite = false,
  compact = false,
}: EmotionCardProps) {
  const emotionGradient = getEmotionGradient(listing.emotion.type);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        variant="elevated"
        padding="none"
        className="overflow-hidden group"
      >
        {/* Header with gradient */}
        <div className={cn(
          'relative h-24 bg-gradient-to-br',
          emotionGradient,
          'flex items-center justify-center'
        )}>
          {/* Animated background */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.4),transparent)]" />
          </div>

          {/* Emotion icon */}
          <motion.span
            className="text-5xl z-10"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {getEmotionEmoji(listing.emotion.type)}
          </motion.span>

          {/* Favorite button */}
          <button
            onClick={() => onFavorite?.(listing.id)}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/40 transition-colors"
          >
            <Heart
              className={cn(
                'w-4 h-4 transition-colors',
                isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
              )}
            />
          </button>

          {/* Verification badge */}
          <div className="absolute top-3 left-3">
            <Badge
              variant="verification"
              verification={listing.verificationLevel}
              size="sm"
            >
              <Shield className="w-3 h-3 mr-1" />
              {VERIFICATION_BADGES[listing.verificationLevel].label}
            </Badge>
          </div>

          {/* Intensity indicator */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm">
            <Zap className="w-3 h-3 text-white" />
            <span className="text-xs font-medium text-white">
              {listing.emotion.intensity}/10
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Emotion type and price */}
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-surface-900">
                {EMOTION_LABELS[listing.emotion.type]}
              </h3>
              <p className="text-sm text-surface-500">
                {formatDuration(listing.durationOffered)} session
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold text-surface-900">{formatSOL(listing.price)}</p>
              <p className="text-xs text-surface-400">${listing.priceUSD.toFixed(2)}</p>
            </div>
          </div>

          {/* Description */}
          {!compact && (
            <p className="text-sm text-surface-600 line-clamp-2">
              {listing.description}
            </p>
          )}

          {/* Seller info */}
          <div className="flex items-center gap-3">
            <Avatar
              src={listing.sellerAvatar}
              alt={listing.sellerName}
              size="sm"
              status="online"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-surface-900 truncate">
                {listing.sellerName}
              </p>
              <div className="flex items-center gap-2 text-xs text-surface-500">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>{listing.sellerRating.toFixed(1)}</span>
                <span>•</span>
                <span>{listing.sellerTotalSales} sales</span>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex items-center justify-between text-xs text-surface-500">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{formatTimeAgo(listing.createdAt)}</span>
            </div>
            <span>
              {listing.availableSlots}/{listing.totalSlots} available
            </span>
          </div>

          {/* Tags */}
          {!compact && listing.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {listing.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs bg-surface-100 text-surface-600 rounded-full"
                >
                  #{tag}
                </span>
              ))}
              {listing.tags.length > 3 && (
                <span className="px-2 py-0.5 text-xs text-surface-400">
                  +{listing.tags.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Purchase button */}
          <Button
            variant="primary"
            size="md"
            fullWidth
            onClick={() => onPurchase?.(listing.id)}
            disabled={listing.availableSlots === 0}
          >
            {listing.availableSlots > 0 ? 'Purchase State' : 'Sold Out'}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
