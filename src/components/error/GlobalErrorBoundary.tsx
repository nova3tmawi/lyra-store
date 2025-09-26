'use client';

// src/components/error/GlobalErrorBoundary.tsx
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

// 🔥 Enhanced Error Types
interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  errorId: string | null;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: (props: ErrorFallbackProps) => ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo, errorId: string) => void;
  resetOnPropsChange?: boolean;
  resetKeys?: Array<string | number>;
}

interface ErrorFallbackProps {
  error: Error;
  errorInfo: ErrorInfo;
  resetError: () => void;
  errorId: string;
}

// 🔥 Enhanced Error Logging Service
class ErrorLoggingService {
  private static instance: ErrorLoggingService;
  private errorQueue: Array<{
    error: Error;
    errorInfo: ErrorInfo;
    errorId: string;
    timestamp: number;
    userAgent: string;
    url: string;
    userId?: string;
  }> = [];

  static getInstance(): ErrorLoggingService {
    if (!ErrorLoggingService.instance) {
      ErrorLoggingService.instance = new ErrorLoggingService();
    }
    return ErrorLoggingService.instance;
  }

  logError(error: Error, errorInfo: ErrorInfo, errorId: string): void {
    const errorData = {
      error,
      errorInfo,
      errorId,
      timestamp: Date.now(),
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'SSR',
      url: typeof window !== 'undefined' ? window.location.href : 'SSR',
      userId: this.getCurrentUserId(),
    };

    // Add to queue for batch processing
    this.errorQueue.push(errorData);
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.group(`🚨 Error Boundary Caught Error [${errorId}]`);
      console.error('Error:', error);
      console.error('Error Info:', errorInfo);
      console.error('Stack Trace:', error.stack);
      console.groupEnd();
    }

    // Send to monitoring service in production
    if (process.env.NODE_ENV === 'production') {
      this.sendToMonitoringService(errorData);
    }

    // Show user-friendly notification
    toast.error('حدث خطأ غير متوقع. تم الإبلاغ عن المشكلة تلقائياً.', {
      id: errorId,
      duration: 5000,
    });
  }

  private getCurrentUserId(): string | undefined {
    // Get user ID from your auth store
    try {
      const authData = localStorage.getItem('auth-storage');
      if (authData) {
        const parsed = JSON.parse(authData);
        return parsed?.state?.user?.id;
      }
    } catch {
      // Ignore localStorage errors
    }
    return undefined;
  }

  private async sendToMonitoringService(errorData: any): Promise<void> {
    try {
      // Replace with your actual monitoring service
      // Examples: Sentry, LogRocket, Bugsnag, etc.
      
      // For now, we'll send to a custom endpoint
      await fetch('/api/errors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: errorData.error.message,
          stack: errorData.error.stack,
          componentStack: errorData.errorInfo.componentStack,
          errorId: errorData.errorId,
          timestamp: errorData.timestamp,
          url: errorData.url,
          userAgent: errorData.userAgent,
          userId: errorData.userId,
        }),
      });
    } catch (loggingError) {
      console.error('Failed to log error to monitoring service:', loggingError);
    }
  }
}

// 🔥 Default Error Fallback Component
const DefaultErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  resetError,
  errorId,
}) => {
  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <div className="min-h-[400px] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-red-100 p-8 text-center">
        {/* Error Icon */}
        <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
          <svg
            className="w-8 h-8 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>

        {/* Error Content */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          عذراً، حدث خطأ!
        </h2>
        <p className="text-gray-600 mb-6">
          حدث خطأ غير متوقع. تم الإبلاغ عن المشكلة تلقائياً وسيتم حلها قريباً.
        </p>

        {/* Development Error Details */}
        {isDevelopment && (
          <div className="mb-6 p-4 bg-red-50 rounded-lg text-left">
            <p className="text-sm text-red-700 mb-2">
              <strong>Error ID:</strong> {errorId}
            </p>
            <p className="text-sm text-red-700 mb-2">
              <strong>Error:</strong> {error.message}
            </p>
            {error.stack && (
              <details className="text-xs text-red-600">
                <summary className="cursor-pointer mb-2">Stack Trace</summary>
                <pre className="overflow-x-auto whitespace-pre-wrap">
                  {error.stack}
                </pre>
              </details>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={resetError}
            className="w-full bg-primary-500 text-white hover:bg-primary-600"
          >
            المحاولة مرة أخرى
          </Button>
          
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="w-full"
          >
            إعادة تحميل الصفحة
          </Button>

          <Button
            onClick={() => (window.location.href = '/')}
            variant="ghost"
            className="w-full text-sm"
          >
            العودة للصفحة الرئيسية
          </Button>
        </div>

        {/* Error ID for Support */}
        <p className="text-xs text-gray-500 mt-4">
          رقم المرجع: {errorId}
        </p>
      </div>
    </div>
  );
};

// 🔥 Main Error Boundary Component
export class GlobalErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  private resetTimeoutId: number | null = null;
  private errorLogger = ErrorLoggingService.getInstance();

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null,
    };
  }

  static generateErrorId(): string {
    return `err_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    const errorId = GlobalErrorBoundary.generateErrorId();
    return {
      hasError: true,
      error,
      errorId,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    const errorId = this.state.errorId || GlobalErrorBoundary.generateErrorId();
    
    this.setState({
      error,
      errorInfo,
      errorId,
    });

    // Log the error
    this.errorLogger.logError(error, errorInfo, errorId);
    
    // Call custom error handler if provided
    this.props.onError?.(error, errorInfo, errorId);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    const { resetKeys } = this.props;
    const prevResetKeys = prevProps.resetKeys || [];
    const currentResetKeys = resetKeys || [];

    // Reset error if resetKeys changed
    if (
      this.state.hasError &&
      prevResetKeys.length !== currentResetKeys.length &&
      currentResetKeys.some((key, idx) => prevResetKeys[idx] !== key)
    ) {
      this.resetError();
    }
  }

  resetError = (): void => {
    if (this.resetTimeoutId) {
      clearTimeout(this.resetTimeoutId);
    }

    this.resetTimeoutId = window.setTimeout(() => {
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null,
        errorId: null,
      });
    }, 100);
  };

  render(): ReactNode {
    if (this.state.hasError && this.state.error && this.state.errorId) {
      const errorFallbackProps: ErrorFallbackProps = {
        error: this.state.error,
        errorInfo: this.state.errorInfo!,
        resetError: this.resetError,
        errorId: this.state.errorId,
      };

      // Use custom fallback or default fallback
      if (this.props.fallback) {
        return this.props.fallback(errorFallbackProps);
      }

      return <DefaultErrorFallback {...errorFallbackProps} />;
    }

    return this.props.children;
  }
}

// 🔥 HOC for wrapping components with error boundary
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<ErrorBoundaryProps, 'children'>
) {
  const WrappedComponent = (props: P) => (
    <GlobalErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </GlobalErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;

  return WrappedComponent;
}

// 🔥 Hook for programmatic error handling
export function useErrorHandler() {
  return React.useCallback((error: Error, errorInfo?: Partial<ErrorInfo>) => {
    const errorId = GlobalErrorBoundary.generateErrorId();
    const logger = ErrorLoggingService.getInstance();
    
    logger.logError(
      error,
      errorInfo as ErrorInfo || { componentStack: '' },
      errorId
    );
  }, []);
}

export default GlobalErrorBoundary;