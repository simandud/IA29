'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Store,
  Radio,
  LayoutDashboard,
  User,
  Wallet,
  Bell,
  Menu,
  X,
  LogOut,
  Settings,
} from 'lucide-react';
import { Button, Avatar, Badge } from '@/components/ui';
import { useStore } from '@/store/useStore';
import { truncateAddress, formatSOL, cn } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/marketplace', label: 'Marketplace', icon: Store },
  { href: '/record', label: 'Record', icon: Radio },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, walletConnected, walletAddress, disconnectWallet } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-surface-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <span className="text-2xl">🧠</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-all',
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button className="relative p-2 rounded-xl hover:bg-surface-100 transition-colors">
              <Bell className="w-5 h-5 text-surface-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Wallet / Profile */}
            {walletConnected && user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-3 p-2 pr-4 rounded-xl hover:bg-surface-100 transition-colors"
                >
                  <Avatar src={user.avatar} alt={user.displayName} size="sm" status="online" />
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-surface-900">{user.displayName}</p>
                    <p className="text-xs text-surface-500">
                      {truncateAddress(walletAddress || '')}
                    </p>
                  </div>
                </button>

                {/* Profile dropdown */}
                <AnimatePresence>
                  {profileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-surface-100 overflow-hidden"
                    >
                      <div className="p-4 border-b border-surface-100">
                        <div className="flex items-center gap-3">
                          <Avatar src={user.avatar} alt={user.displayName} size="lg" />
                          <div>
                            <p className="font-semibold text-surface-900">{user.displayName}</p>
                            <p className="text-sm text-surface-500">@{user.username}</p>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-surface-50 rounded-xl">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-surface-500">Balance</span>
                            <span className="font-bold text-surface-900">
                              {formatSOL(user.stats.totalEarnings)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-2">
                        <Link
                          href="/profile"
                          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-100 transition-colors"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          <User className="w-4 h-4 text-surface-500" />
                          <span className="text-sm text-surface-700">Profile</span>
                        </Link>
                        <Link
                          href="/wallet"
                          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-100 transition-colors"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          <Wallet className="w-4 h-4 text-surface-500" />
                          <span className="text-sm text-surface-700">Wallet</span>
                        </Link>
                        <Link
                          href="/settings"
                          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-100 transition-colors"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          <Settings className="w-4 h-4 text-surface-500" />
                          <span className="text-sm text-surface-700">Settings</span>
                        </Link>
                        <button
                          onClick={() => {
                            disconnectWallet();
                            setProfileMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-red-50 transition-colors text-red-600"
                        >
                          <LogOut className="w-4 h-4" />
                          <span className="text-sm">Disconnect</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Button variant="primary" size="md" leftIcon={<Wallet className="w-4 h-4" />}>
                Connect Wallet
              </Button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-surface-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-surface-600" />
              ) : (
                <Menu className="w-6 h-6 text-surface-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-surface-100 bg-white"
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl transition-colors',
                      isActive
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-surface-600 hover:bg-surface-100'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
