'use client';

import Link from 'next/link';
import { Github, Twitter, MessageCircle } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-surface-50 border-t border-surface-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <span className="text-2xl">🧠</span>
              </div>
              <span className="text-xl font-bold text-surface-900">{APP_NAME}</span>
            </div>
            <p className="text-surface-600 max-w-md">
              The world's first marketplace for trading emotional states.
              Monetize your well-being and access emotions when you need them most.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="p-2 rounded-xl bg-surface-100 hover:bg-surface-200 transition-colors"
              >
                <Twitter className="w-5 h-5 text-surface-600" />
              </a>
              <a
                href="#"
                className="p-2 rounded-xl bg-surface-100 hover:bg-surface-200 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-surface-600" />
              </a>
              <a
                href="#"
                className="p-2 rounded-xl bg-surface-100 hover:bg-surface-200 transition-colors"
              >
                <Github className="w-5 h-5 text-surface-600" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-surface-900 mb-4">Product</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/marketplace" className="text-surface-600 hover:text-primary-600 transition-colors">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/record" className="text-surface-600 hover:text-primary-600 transition-colors">
                  Record Emotions
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-surface-600 hover:text-primary-600 transition-colors">
                  Analytics
                </Link>
              </li>
              <li>
                <Link href="/devices" className="text-surface-600 hover:text-primary-600 transition-colors">
                  Wearables
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-surface-900 mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-surface-600 hover:text-primary-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-surface-600 hover:text-primary-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-surface-600 hover:text-primary-600 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-surface-600 hover:text-primary-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-surface-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-surface-500">
            © 2024 {APP_NAME}. All rights reserved.
          </p>
          <p className="text-sm text-surface-500">
            Built on Solana • Powered by AI
          </p>
        </div>
      </div>
    </footer>
  );
}
