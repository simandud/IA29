'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { EmotionType, VerificationLevel } from '@/types';
import { getEmotionGradient } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'emotion' | 'verification' | 'status';
  emotion?: EmotionType;
  verification?: VerificationLevel;
  status?: 'active' | 'pending' | 'completed' | 'expired';
  size?: 'sm' | 'md' | 'lg';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', emotion, verification, status, size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center font-medium rounded-full';

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-xs',
      lg: 'px-3 py-1.5 text-sm',
    };

    const getVariantStyles = () => {
      switch (variant) {
        case 'emotion':
          if (!emotion) return 'bg-surface-100 text-surface-700';
          return `bg-gradient-to-r ${getEmotionGradient(emotion)} text-white`;

        case 'verification':
          const verificationStyles = {
            basic: 'bg-surface-100 text-surface-600',
            biometric: 'bg-blue-100 text-blue-700',
            neural: 'bg-purple-100 text-purple-700',
            premium: 'bg-gradient-to-r from-amber-400 to-orange-500 text-white',
          };
          return verificationStyles[verification || 'basic'];

        case 'status':
          const statusStyles = {
            active: 'bg-green-100 text-green-700',
            pending: 'bg-yellow-100 text-yellow-700',
            completed: 'bg-blue-100 text-blue-700',
            expired: 'bg-surface-100 text-surface-500',
          };
          return statusStyles[status || 'active'];

        default:
          return 'bg-surface-100 text-surface-700';
      }
    };

    return (
      <span
        ref={ref}
        className={cn(baseStyles, sizes[size], getVariantStyles(), className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
