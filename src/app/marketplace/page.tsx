'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Grid, List, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { EmotionCard, EmotionFilter } from '@/components/emotion';
import { Button, Card, Input } from '@/components/ui';
import { useStore } from '@/store/useStore';
import { EmotionType, EmotionListing } from '@/types';
import { cn } from '@/lib/utils';

type SortOption = 'trending' | 'newest' | 'price_low' | 'price_high' | 'rating';
type ViewMode = 'grid' | 'list';

export default function MarketplacePage() {
  const { listings, favorites, toggleFavorite, purchaseEmotion, isLoading } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('trending');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1]);
  const [verificationFilter, setVerificationFilter] = useState<string[]>([]);

  // Filter and sort listings
  const filteredListings = useMemo(() => {
    let result = [...listings];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          l.description.toLowerCase().includes(query) ||
          l.sellerName.toLowerCase().includes(query) ||
          l.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

    // Emotion filter
    if (selectedEmotion) {
      result = result.filter((l) => l.emotion.type === selectedEmotion);
    }

    // Price filter
    result = result.filter((l) => l.price >= priceRange[0] && l.price <= priceRange[1]);

    // Verification filter
    if (verificationFilter.length > 0) {
      result = result.filter((l) => verificationFilter.includes(l.verificationLevel));
    }

    // Sort
    switch (sortBy) {
      case 'trending':
        result.sort((a, b) => b.sellerTotalSales - a.sellerTotalSales);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'price_low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.sellerRating - a.sellerRating);
        break;
    }

    return result;
  }, [listings, searchQuery, selectedEmotion, sortBy, priceRange, verificationFilter]);

  const handlePurchase = async (listingId: string) => {
    await purchaseEmotion(listingId);
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Header */}
      <div className="bg-white border-b border-surface-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="space-y-4">
            {/* Title and search */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-surface-900">Emotion Marketplace</h1>
                <p className="text-surface-500">{filteredListings.length} emotional states available</p>
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                <Input
                  placeholder="Search emotions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  leftIcon={<Search className="w-4 h-4" />}
                  className="flex-1 sm:w-64"
                />
                <Button
                  variant={showFilters ? 'primary' : 'secondary'}
                  onClick={() => setShowFilters(!showFilters)}
                  leftIcon={<SlidersHorizontal className="w-4 h-4" />}
                >
                  Filters
                </Button>
              </div>
            </div>

            {/* Emotion filter tabs */}
            <EmotionFilter selected={selectedEmotion} onSelect={setSelectedEmotion} />

            {/* Sort and view options */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {[
                  { value: 'trending', label: 'Trending', icon: TrendingUp },
                  { value: 'newest', label: 'Newest', icon: Clock },
                  { value: 'price_low', label: 'Price: Low', icon: DollarSign },
                  { value: 'price_high', label: 'Price: High', icon: DollarSign },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value as SortOption)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5',
                      sortBy === option.value
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-surface-600 hover:bg-surface-100'
                    )}
                  >
                    <option.icon className="w-3.5 h-3.5" />
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-1 bg-surface-100 p-1 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'p-2 rounded-md transition-colors',
                    viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-surface-200'
                  )}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'p-2 rounded-md transition-colors',
                    viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-surface-200'
                  )}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white border-b border-surface-100 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Price range */}
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-2">
                    Price Range (SOL)
                  </label>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-24"
                    />
                    <span className="text-surface-400">-</span>
                    <Input
                      type="number"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-24"
                    />
                  </div>
                </div>

                {/* Verification level */}
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-2">
                    Verification Level
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['basic', 'biometric', 'neural', 'premium'].map((level) => (
                      <button
                        key={level}
                        onClick={() =>
                          setVerificationFilter((prev) =>
                            prev.includes(level)
                              ? prev.filter((v) => v !== level)
                              : [...prev, level]
                          )
                        }
                        className={cn(
                          'px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors',
                          verificationFilter.includes(level)
                            ? 'bg-primary-500 text-white'
                            : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
                        )}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reset */}
                <div className="flex items-end">
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedEmotion(null);
                      setPriceRange([0, 1]);
                      setVerificationFilter([]);
                    }}
                  >
                    Reset Filters
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Listings grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredListings.length === 0 ? (
          <Card variant="bordered" padding="lg" className="text-center">
            <div className="py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-surface-900 mb-2">No emotions found</h3>
              <p className="text-surface-500 mb-6">
                Try adjusting your filters or search query
              </p>
              <Button
                variant="primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedEmotion(null);
                  setPriceRange([0, 1]);
                  setVerificationFilter([]);
                }}
              >
                Clear Filters
              </Button>
            </div>
          </Card>
        ) : (
          <div
            className={cn(
              viewMode === 'grid'
                ? 'grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                : 'space-y-4'
            )}
          >
            {filteredListings.map((listing, index) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <EmotionCard
                  listing={listing}
                  onPurchase={handlePurchase}
                  onFavorite={toggleFavorite}
                  isFavorite={favorites.includes(listing.id)}
                  compact={viewMode === 'list'}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
