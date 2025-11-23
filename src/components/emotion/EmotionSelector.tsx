'use client';

import { motion } from 'framer-motion';
import { EmotionType } from '@/types';
import { EMOTIONS, EMOTION_LABELS } from '@/lib/constants';
import { getEmotionEmoji, getEmotionGradient, getEmotionDescription, cn } from '@/lib/utils';

interface EmotionSelectorProps {
  selected: EmotionType | null;
  onSelect: (emotion: EmotionType) => void;
  size?: 'sm' | 'md' | 'lg';
}

export function EmotionSelector({ selected, onSelect, size = 'md' }: EmotionSelectorProps) {
  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-20 h-20',
    lg: 'w-24 h-24',
  };

  const iconSizes = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl',
  };

  return (
    <div className="grid grid-cols-4 gap-3">
      {EMOTIONS.map((emotion, index) => (
        <motion.button
          key={emotion}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(emotion)}
          className={cn(
            sizes[size],
            'relative rounded-2xl flex flex-col items-center justify-center gap-1',
            'transition-all duration-200',
            selected === emotion
              ? `bg-gradient-to-br ${getEmotionGradient(emotion)} shadow-lg`
              : 'bg-surface-100 hover:bg-surface-200'
          )}
        >
          <motion.span
            className={iconSizes[size]}
            animate={selected === emotion ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            {getEmotionEmoji(emotion)}
          </motion.span>
          <span
            className={cn(
              'text-xs font-medium',
              selected === emotion ? 'text-white' : 'text-surface-600'
            )}
          >
            {EMOTION_LABELS[emotion]}
          </span>

          {/* Selection ring */}
          {selected === emotion && (
            <motion.div
              layoutId="emotion-ring"
              className="absolute inset-0 rounded-2xl ring-2 ring-white ring-offset-2"
              initial={false}
              transition={{ type: 'spring', bounce: 0.2 }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
}

// Compact horizontal version
interface EmotionFilterProps {
  selected: EmotionType | null;
  onSelect: (emotion: EmotionType | null) => void;
  showAll?: boolean;
}

export function EmotionFilter({ selected, onSelect, showAll = true }: EmotionFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {showAll && (
        <button
          onClick={() => onSelect(null)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-all',
            selected === null
              ? 'bg-primary-500 text-white shadow-lg'
              : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
          )}
        >
          All
        </button>
      )}
      {EMOTIONS.map((emotion) => (
        <button
          key={emotion}
          onClick={() => onSelect(emotion)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5',
            selected === emotion
              ? `bg-gradient-to-r ${getEmotionGradient(emotion)} text-white shadow-lg`
              : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
          )}
        >
          <span>{getEmotionEmoji(emotion)}</span>
          <span>{EMOTION_LABELS[emotion]}</span>
        </button>
      ))}
    </div>
  );
}
