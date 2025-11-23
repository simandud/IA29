'use client';

import { forwardRef, ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface AvatarProps extends ImgHTMLAttributes<HTMLImageElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy' | 'away';
  ring?: boolean;
  ringColor?: string;
}

const Avatar = forwardRef<HTMLImageElement, AvatarProps>(
  ({ className, size = 'md', status, ring = false, ringColor = 'ring-primary-500', src, alt, ...props }, ref) => {
    const sizes = {
      xs: 'h-6 w-6',
      sm: 'h-8 w-8',
      md: 'h-10 w-10',
      lg: 'h-12 w-12',
      xl: 'h-16 w-16',
    };

    const statusColors = {
      online: 'bg-green-500',
      offline: 'bg-surface-400',
      busy: 'bg-red-500',
      away: 'bg-yellow-500',
    };

    const statusSizes = {
      xs: 'h-1.5 w-1.5',
      sm: 'h-2 w-2',
      md: 'h-2.5 w-2.5',
      lg: 'h-3 w-3',
      xl: 'h-4 w-4',
    };

    return (
      <div className="relative inline-block">
        <img
          ref={ref}
          src={src}
          alt={alt || 'Avatar'}
          className={cn(
            'rounded-full object-cover bg-surface-100',
            sizes[size],
            ring && `ring-2 ${ringColor} ring-offset-2`,
            className
          )}
          {...props}
        />
        {status && (
          <span
            className={cn(
              'absolute bottom-0 right-0 block rounded-full ring-2 ring-white',
              statusColors[status],
              statusSizes[size]
            )}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

export { Avatar };
