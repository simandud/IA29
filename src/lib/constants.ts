import { EmotionType } from '@/types';

export const APP_NAME = 'SENTISWAP';
export const APP_DESCRIPTION = 'Marketplace for trading emotional states';
export const APP_VERSION = '1.0.0';

export const SOLANA_NETWORK = 'devnet';
export const PLATFORM_FEE = 0.15; // 15%

export const EMOTIONS: EmotionType[] = [
  'calm',
  'happy',
  'focus',
  'energy',
  'love',
  'peace',
  'creative',
  'confident',
];

export const EMOTION_LABELS: Record<EmotionType, string> = {
  calm: 'Calm',
  happy: 'Happy',
  focus: 'Focus',
  energy: 'Energy',
  love: 'Love',
  peace: 'Peace',
  creative: 'Creative',
  confident: 'Confident',
};

export const DURATION_OPTIONS = [
  { value: 5, label: '5 min' },
  { value: 15, label: '15 min' },
  { value: 30, label: '30 min' },
  { value: 60, label: '1 hour' },
  { value: 120, label: '2 hours' },
  { value: 240, label: '4 hours' },
];

export const PRICE_RANGES = [
  { min: 0, max: 0.01, label: 'Budget' },
  { min: 0.01, max: 0.05, label: 'Standard' },
  { min: 0.05, max: 0.1, label: 'Premium' },
  { min: 0.1, max: Infinity, label: 'Luxury' },
];

export const VERIFICATION_BADGES: Record<string, { label: string; color: string }> = {
  basic: { label: 'Basic', color: 'bg-gray-500' },
  biometric: { label: 'Bio Verified', color: 'bg-blue-500' },
  neural: { label: 'Neural', color: 'bg-purple-500' },
  premium: { label: 'Premium', color: 'bg-gradient-to-r from-amber-400 to-orange-500' },
};

export const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/marketplace', label: 'Marketplace', icon: 'Store' },
  { href: '/record', label: 'Record', icon: 'Radio' },
  { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/profile', label: 'Profile', icon: 'User' },
];
