'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  User,
  EmotionState,
  EmotionListing,
  EmotionPurchase,
  EmotionAnalytics,
  Transaction,
  EmotionType,
} from '@/types';
import { mockUser, mockListings, mockPurchases, mockAnalytics, mockTransactions } from '@/data/mock';

interface AppState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  walletConnected: boolean;
  walletAddress: string | null;

  // Emotions
  currentEmotion: EmotionState | null;
  emotionHistory: EmotionState[];
  isRecording: boolean;

  // Marketplace
  listings: EmotionListing[];
  userListings: EmotionListing[];
  purchases: EmotionPurchase[];
  favorites: string[];

  // Analytics
  analytics: EmotionAnalytics | null;
  transactions: Transaction[];

  // UI State
  selectedEmotion: EmotionType | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  connectWallet: (address: string) => void;
  disconnectWallet: () => void;
  setUser: (user: User) => void;
  logout: () => void;

  startRecording: () => void;
  stopRecording: (emotion: EmotionState) => void;
  setCurrentEmotion: (emotion: EmotionState | null) => void;

  fetchListings: () => Promise<void>;
  createListing: (listing: Partial<EmotionListing>) => Promise<void>;
  purchaseEmotion: (listingId: string) => Promise<void>;
  toggleFavorite: (listingId: string) => void;

  setSelectedEmotion: (emotion: EmotionType | null) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial State
      user: mockUser,
      isAuthenticated: true,
      walletConnected: true,
      walletAddress: mockUser.walletAddress,

      currentEmotion: null,
      emotionHistory: [],
      isRecording: false,

      listings: mockListings,
      userListings: mockListings.filter(l => l.sellerId === mockUser.id),
      purchases: mockPurchases,
      favorites: [],

      analytics: mockAnalytics,
      transactions: mockTransactions,

      selectedEmotion: null,
      isLoading: false,
      error: null,

      // Actions
      connectWallet: (address) => {
        set({
          walletConnected: true,
          walletAddress: address,
          isAuthenticated: true,
          user: { ...mockUser, walletAddress: address },
        });
      },

      disconnectWallet: () => {
        set({
          walletConnected: false,
          walletAddress: null,
          isAuthenticated: false,
          user: null,
        });
      },

      setUser: (user) => set({ user, isAuthenticated: true }),

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          walletConnected: false,
          walletAddress: null,
        });
      },

      startRecording: () => set({ isRecording: true }),

      stopRecording: (emotion) => {
        const { emotionHistory } = get();
        set({
          isRecording: false,
          currentEmotion: emotion,
          emotionHistory: [emotion, ...emotionHistory].slice(0, 100),
        });
      },

      setCurrentEmotion: (emotion) => set({ currentEmotion: emotion }),

      fetchListings: async () => {
        set({ isLoading: true });
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        set({ listings: mockListings, isLoading: false });
      },

      createListing: async (listing) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 1000));
        const newListing: EmotionListing = {
          id: Math.random().toString(36).substring(7),
          sellerId: get().user?.id || '',
          sellerName: get().user?.displayName || '',
          sellerAvatar: get().user?.avatar || '',
          sellerRating: get().user?.stats.averageRating || 4.5,
          sellerTotalSales: get().user?.stats.emotionsSold || 0,
          emotion: listing.emotion!,
          price: listing.price || 0.01,
          priceUSD: (listing.price || 0.01) * 150,
          availableSlots: listing.availableSlots || 10,
          totalSlots: listing.totalSlots || 10,
          durationOffered: listing.durationOffered || 15,
          description: listing.description || '',
          tags: listing.tags || [],
          verificationLevel: get().user?.verificationLevel || 'basic',
          createdAt: new Date(),
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
          status: 'active',
        };
        set((state) => ({
          listings: [newListing, ...state.listings],
          userListings: [newListing, ...state.userListings],
          isLoading: false,
        }));
      },

      purchaseEmotion: async (listingId) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 1500));
        const { listings, user } = get();
        const listing = listings.find(l => l.id === listingId);
        if (!listing || !user) {
          set({ isLoading: false, error: 'Listing not found' });
          return;
        }
        const purchase: EmotionPurchase = {
          id: Math.random().toString(36).substring(7),
          listingId,
          buyerId: user.id,
          sellerId: listing.sellerId,
          emotion: listing.emotion.type,
          duration: listing.durationOffered,
          price: listing.price,
          transactionHash: `${Math.random().toString(36).substring(2)}`,
          purchasedAt: new Date(),
          expiresAt: new Date(Date.now() + listing.durationOffered * 60 * 1000),
          status: 'active',
        };
        set((state) => ({
          purchases: [purchase, ...state.purchases],
          listings: state.listings.map(l =>
            l.id === listingId
              ? { ...l, availableSlots: l.availableSlots - 1 }
              : l
          ),
          isLoading: false,
        }));
      },

      toggleFavorite: (listingId) => {
        set((state) => ({
          favorites: state.favorites.includes(listingId)
            ? state.favorites.filter(id => id !== listingId)
            : [...state.favorites, listingId],
        }));
      },

      setSelectedEmotion: (emotion) => set({ selectedEmotion: emotion }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'sentiswap-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        emotionHistory: state.emotionHistory,
      }),
    }
  )
);
