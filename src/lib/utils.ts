import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { EmotionType } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSOL(amount: number): string {
  return `${amount.toFixed(4)} SOL`;
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

export function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Just now';
}

export function getEmotionColor(emotion: EmotionType): string {
  const colors: Record<EmotionType, string> = {
    calm: '#7dd3fc',
    happy: '#fcd34d',
    focus: '#a78bfa',
    energy: '#f97316',
    love: '#fb7185',
    peace: '#86efac',
    creative: '#e879f9',
    confident: '#fbbf24',
  };
  return colors[emotion];
}

export function getEmotionGradient(emotion: EmotionType): string {
  const gradients: Record<EmotionType, string> = {
    calm: 'from-sky-400 to-blue-500',
    happy: 'from-amber-300 to-yellow-500',
    focus: 'from-violet-400 to-purple-600',
    energy: 'from-orange-400 to-red-500',
    love: 'from-rose-400 to-pink-600',
    peace: 'from-green-400 to-emerald-500',
    creative: 'from-fuchsia-400 to-purple-500',
    confident: 'from-yellow-400 to-orange-500',
  };
  return gradients[emotion];
}

export function getEmotionEmoji(emotion: EmotionType): string {
  const emojis: Record<EmotionType, string> = {
    calm: '🧘',
    happy: '😊',
    focus: '🎯',
    energy: '⚡',
    love: '💕',
    peace: '☮️',
    creative: '🎨',
    confident: '💪',
  };
  return emojis[emotion];
}

export function getEmotionDescription(emotion: EmotionType): string {
  const descriptions: Record<EmotionType, string> = {
    calm: 'Deep relaxation and tranquility',
    happy: 'Joy and positive emotions',
    focus: 'Mental clarity and concentration',
    energy: 'Vitality and motivation',
    love: 'Connection and warmth',
    peace: 'Inner harmony and balance',
    creative: 'Inspiration and imagination',
    confident: 'Self-assurance and strength',
  };
  return descriptions[emotion];
}

export function truncateAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) +
         Math.random().toString(36).substring(2, 15);
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
