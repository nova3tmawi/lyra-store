"use client";

import { useEffect } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';
import { useExitIntent } from '@/hooks/useExitIntent';
import { useSocialProof } from '@/hooks/useSocialProof';
import LoginPromptModal from '@/components/auth/LoginPromptModal';
import CartDrawer from '@/components/cart/CartDrawer';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import ExitIntentModal from '@/components/marketing/ExitIntentModal';
import FlashSaleBanner from '@/components/marketing/FlashSaleBanner';
import WheelOfFortune from '@/components/marketing/WheelOfFortune';
import SocialProofToast from '@/components/marketing/SocialProofToast';
import QuickView from '@/components/products/QuickView';
import PageTransition from '@/components/ui/PageTransition';
import { useUIStore } from '@/store/uiStore';
import { Toaster } from 'react-hot-toast';
import MetaPixel from '@/components/analytics/MetaPixel';
import FlyingImage from '@/components/ui/FlyingImage';
import { QueryProvider } from '@/lib/providers/QueryProvider';


const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isWheelOpen, openWheel, closeWheel } = useUIStore();

  useExitIntent();
  useSocialProof();

  useEffect(() => {
    const hasSeenWheel = sessionStorage.getItem('hasSeenWheel');
    if (!hasSeenWheel) {
      const timer = setTimeout(() => {
        openWheel();
        sessionStorage.setItem('hasSeenWheel', 'true');
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [openWheel]);

  return (
    <html lang="ar" dir="rtl">
      <head>
        <title>LYRA Store</title>
        <meta name="description" content="Your destination for beauty and care" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#111111" />
      </head>
      <body className="bg-[var(--background)]">
        <QueryProvider>
          <FlyingImage />
          <MetaPixel />
          <Toaster 
            position="bottom-center"
            toastOptions={{
              style: {
                background: '#333',
                color: '#fff',
              },
            }}
          />
          <SocialProofToast />
          <WheelOfFortune isOpen={isWheelOpen} onClose={closeWheel} />
          <QuickView />
          <LoginPromptModal />
          <ExitIntentModal />
          <CartDrawer />
          <div className="flex flex-col min-h-screen">
            <FlashSaleBanner />
            <Navbar />
            <main className="flex-grow">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}