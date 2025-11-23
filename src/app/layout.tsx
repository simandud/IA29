import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { APP_NAME, APP_DESCRIPTION } from '@/lib/constants';
import './globals.css';

export const metadata: Metadata = {
  title: `${APP_NAME} - Emotion Marketplace`,
  description: APP_DESCRIPTION,
  keywords: ['emotions', 'marketplace', 'mental health', 'wellbeing', 'solana', 'blockchain'],
  authors: [{ name: 'SENTISWAP Team' }],
  openGraph: {
    title: `${APP_NAME} - Emotion Marketplace`,
    description: APP_DESCRIPTION,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-surface-50 flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
