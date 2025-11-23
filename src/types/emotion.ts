// ============================================================
// SENTISWAP - Core Emotion Types
// Korean-style Clean Architecture
// ============================================================

export type EmotionType =
  | 'calm'
  | 'happy'
  | 'focus'
  | 'energy'
  | 'love'
  | 'peace'
  | 'creative'
  | 'confident';

export type EmotionIntensity = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface EmotionState {
  id: string;
  type: EmotionType;
  intensity: EmotionIntensity;
  duration: number; // in minutes
  timestamp: Date;
  source: EmotionSource;
  metadata: EmotionMetadata;
}

export interface EmotionSource {
  device: WearableDevice;
  biometrics: BiometricData;
  context?: string;
}

export type WearableDevice =
  | 'apple_watch'
  | 'oura_ring'
  | 'fitbit'
  | 'garmin'
  | 'whoop'
  | 'manual';

export interface BiometricData {
  heartRate?: number;
  heartRateVariability?: number;
  skinTemperature?: number;
  electrodermalActivity?: number;
  respiratoryRate?: number;
  bloodOxygen?: number;
  sleepScore?: number;
  stressLevel?: number;
}

export interface EmotionMetadata {
  location?: string;
  weather?: string;
  activity?: string;
  socialContext?: string;
  notes?: string;
}

// ============================================================
// Marketplace Types
// ============================================================

export interface EmotionListing {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  sellerRating: number;
  sellerTotalSales: number;
  emotion: EmotionState;
  price: number; // in SOL
  priceUSD: number;
  availableSlots: number;
  totalSlots: number;
  durationOffered: number; // in minutes
  description: string;
  tags: string[];
  verificationLevel: VerificationLevel;
  createdAt: Date;
  expiresAt: Date;
  status: ListingStatus;
}

export type VerificationLevel =
  | 'basic'      // Self-reported
  | 'biometric'  // Wearable verified
  | 'neural'     // Neurotech verified
  | 'premium';   // Multi-source verified

export type ListingStatus =
  | 'active'
  | 'sold_out'
  | 'expired'
  | 'paused';

export interface EmotionPurchase {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  emotion: EmotionType;
  duration: number;
  price: number;
  transactionHash: string;
  purchasedAt: Date;
  expiresAt: Date;
  status: PurchaseStatus;
  rating?: number;
  review?: string;
}

export type PurchaseStatus =
  | 'pending'
  | 'active'
  | 'completed'
  | 'refunded'
  | 'disputed';

// ============================================================
// User Types
// ============================================================

export interface User {
  id: string;
  walletAddress: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  joinedAt: Date;
  stats: UserStats;
  connectedDevices: WearableDevice[];
  verificationLevel: VerificationLevel;
  preferences: UserPreferences;
}

export interface UserStats {
  totalEarnings: number;
  totalSpent: number;
  emotionsSold: number;
  emotionsBought: number;
  averageRating: number;
  totalReviews: number;
  currentStreak: number;
  longestStreak: number;
}

export interface UserPreferences {
  favoriteEmotions: EmotionType[];
  notifications: boolean;
  publicProfile: boolean;
  autoList: boolean;
  minPrice: number;
  maxDuration: number;
}

// ============================================================
// Analytics Types
// ============================================================

export interface EmotionAnalytics {
  dailyEmotions: DailyEmotionData[];
  weeklyTrends: WeeklyTrend[];
  topEmotions: EmotionFrequency[];
  totalRecorded: number;
  averageIntensity: number;
  consistencyScore: number;
}

export interface DailyEmotionData {
  date: string;
  emotions: {
    type: EmotionType;
    count: number;
    avgIntensity: number;
  }[];
  dominantEmotion: EmotionType;
  overallScore: number;
}

export interface WeeklyTrend {
  week: string;
  startDate: string;
  endDate: string;
  emotionBreakdown: Record<EmotionType, number>;
  earnings: number;
  purchases: number;
}

export interface EmotionFrequency {
  emotion: EmotionType;
  count: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
}

// ============================================================
// Transaction Types
// ============================================================

export interface Transaction {
  id: string;
  type: 'purchase' | 'sale' | 'withdrawal' | 'deposit';
  amount: number;
  currency: 'SOL' | 'USDC';
  from: string;
  to: string;
  hash: string;
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: Date;
  emotion?: EmotionType;
  duration?: number;
}

// ============================================================
// API Response Types
// ============================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
