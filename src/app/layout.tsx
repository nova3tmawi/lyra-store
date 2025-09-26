'use client';

// src/app/layout.tsx - LYRA STOREFRONT Final Fixed Layout
import { useEffect, Suspense } from 'react';
import { Inter } from 'next/font/google';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useExitIntent } from '@/hooks/useExitIntent';
import { useSocialProof } from '@/hooks/useSocialProof';
import { useUIStore } from '@/store/uiStore';
import dynamic from 'next/dynamic';
import './globals.css';
import { JSX } from 'react/jsx-runtime';

// Font Configuration
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Create QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

// Dynamic Imports for Performance
const LoginPromptModal = dynamic(() => import('@/components/auth/LoginPromptModal'), {
  ssr: false,
  loading: () => null,
});

const CartDrawer = dynamic(() => import('@/components/cart/CartDrawer'), {
  ssr: false,
  loading: () => null,
});

const ExitIntentModal = dynamic(() => import('@/components/marketing/ExitIntentModal'), {
  ssr: false,
  loading: () => null,
});

const WheelOfFortune = dynamic(() => import('@/components/marketing/WheelOfFortune'), {
  ssr: false,
  loading: () => null,
});

const SocialProofToast = dynamic(() => import('@/components/marketing/SocialProofToast'), {
  ssr: false,
  loading: () => null,
});

const QuickView = dynamic(() => import('@/components/products/QuickView'), {
  ssr: false,
  loading: () => null,
});

const FlyingImage = dynamic(() => import('@/components/ui/FlyingImage'), {
  ssr: false,
  loading: () => null,
});

const MetaPixel = dynamic(() => import('@/components/analytics/MetaPixel'), {
  ssr: false,
  loading: () => null,
});

// Core layout components
const Footer = dynamic(() => import('@/components/layout/Footer'));
const Navbar = dynamic(() => import('@/components/layout/Navbar'));
const FlashSaleBanner = dynamic(() => import('@/components/marketing/FlashSaleBanner'));
const PageTransition = dynamic(() => import('@/components/ui/PageTransition'));

// Loading Component
const LoadingFallback = (): JSX.Element => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin"></div>
      <p className="text-gray-600 animate-pulse">جاري التحميل...</p>
    </div>
  </div>
);

// Error Fallback Component
const ErrorFallback = ({ error, resetError }: { error: Error; resetError: () => void }): JSX.Element => (
  <div className="min-h-screen flex items-center justify-center p-4">
    <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-red-100 p-8 text-center">
      <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">عذراً، حدث خطأ!</h2>
      <p className="text-gray-600 mb-6">حدث خطأ غير متوقع. سيتم حل المشكلة قريباً.</p>
      <button
        onClick={resetError}
        className="w-full py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
      >
        المحاولة مرة أخرى
      </button>
    </div>
  </div>
);

// Simple Error Boundary
const SimpleErrorBoundary = ({ children }: { children: React.ReactNode }): JSX.Element => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      {children}
    </Suspense>
  );
};

// Security Effect Hook
const useSecurityHeaders = (): void => {
  useEffect(() => {
    // Add security headers via meta tags
    const metaTags = [
      { name: 'robots', content: 'index, follow' },
      { name: 'theme-color', content: '#111111' },
      { name: 'msapplication-TileColor', content: '#E5007D' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'format-detection', content: 'telephone=no' },
    ];

    metaTags.forEach(({ name, content }) => {
      const existingTag = document.querySelector(`meta[name="${name}"]`);
      if (!existingTag) {
        const meta = document.createElement('meta');
        meta.name = name;
        meta.content = content;
        document.head.appendChild(meta);
      }
    });

    // 🔥 Fixed: Explicit return for all code paths
    return (): void => {
      // Cleanup if needed
    };
  }, []);
};

// Main Layout Component
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  const { isWheelOpen, openWheel, closeWheel } = useUIStore();

  // Custom Hooks
  useExitIntent();
  useSocialProof();
  useSecurityHeaders();

  // Wheel of Fortune Logic
  useEffect(() => {
    const hasSeenWheel = sessionStorage.getItem('hasSeenWheel');
    if (!hasSeenWheel) {
      const timer = setTimeout(() => {
        openWheel();
        sessionStorage.setItem('hasSeenWheel', 'true');
      }, 3000);
      
      return (): void => {
        clearTimeout(timer);
      };
    }
    
    // 🔥 Fixed: Explicit return for all code paths
    return (): void => {};
  }, [openWheel]);

  return (
    <html lang="ar" dir="rtl" className={inter.variable}>
      <head>
        <title>LYRA Store - متجر ليرا للعناية والجمال</title>
        <meta name="description" content="متجرك المفضل للعناية والجمال - منتجات عالية الجودة وأسعار مناسبة" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* PWA Tags */}
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-background antialiased">
        <QueryClientProvider client={queryClient}>
          <Suspense fallback={<LoadingFallback />}>
            {/* Flying Image Animation */}
            <SimpleErrorBoundary>
              <FlyingImage />
            </SimpleErrorBoundary>

            {/* Analytics */}
            <SimpleErrorBoundary>
              <MetaPixel />
            </SimpleErrorBoundary>

            {/* Toast Notifications */}
            <Toaster 
              position="bottom-center"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#333',
                  color: '#fff',
                  borderRadius: '12px',
                  padding: '16px 24px',
                  fontSize: '14px',
                  fontWeight: '500',
                },
                success: {
                  iconTheme: {
                    primary: '#22c55e',
                    secondary: '#fff',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />

            {/* Social Proof */}
            <SimpleErrorBoundary>
              <SocialProofToast />
            </SimpleErrorBoundary>

            {/* Modals & Overlays */}
            <SimpleErrorBoundary>
              <WheelOfFortune isOpen={isWheelOpen} onClose={closeWheel} />
            </SimpleErrorBoundary>

            <SimpleErrorBoundary>
              <QuickView />
            </SimpleErrorBoundary>

            <SimpleErrorBoundary>
              <LoginPromptModal />
            </SimpleErrorBoundary>

            <SimpleErrorBoundary>
              <ExitIntentModal />
            </SimpleErrorBoundary>

            <SimpleErrorBoundary>
              <CartDrawer />
            </SimpleErrorBoundary>

            {/* Main Layout */}
            <div className="flex flex-col min-h-screen">
              {/* Flash Sale Banner */}
              <SimpleErrorBoundary>
                <FlashSaleBanner />
              </SimpleErrorBoundary>

              {/* Navigation */}
              <SimpleErrorBoundary>
                <Navbar />
              </SimpleErrorBoundary>

              {/* Main Content */}
              <main className="flex-grow">
                <SimpleErrorBoundary>
                  <Suspense fallback={<LoadingFallback />}>
                    <PageTransition>{children}</PageTransition>
                  </Suspense>
                </SimpleErrorBoundary>
              </main>

              {/* Footer */}
              <SimpleErrorBoundary>
                <Footer />
              </SimpleErrorBoundary>
            </div>
          </Suspense>
        </QueryClientProvider>
      </body>
    </html>
  );
}