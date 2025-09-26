'use client';

// src/components/ui/Button.tsx
import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// 🔥 Button Variants & Sizes
const buttonVariants = {
  variant: {
    default: 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-200',
    outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 focus:ring-primary-200',
    ghost: 'text-primary-500 hover:bg-primary-50 focus:ring-primary-200',
    secondary: 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200 focus:ring-neutral-200',
    destructive: 'bg-error-500 text-white hover:bg-error-600 focus:ring-error-200',
    success: 'bg-success-500 text-white hover:bg-success-600 focus:ring-success-200',
  },
  size: {
    sm: 'px-3 py-1.5 text-sm font-medium',
    default: 'px-6 py-3 text-base font-semibold',
    lg: 'px-8 py-4 text-lg font-semibold',
    xl: 'px-10 py-5 text-xl font-bold',
    icon: 'p-3',
  },
} as const;

type ButtonVariant = keyof typeof buttonVariants.variant;
type ButtonSize = keyof typeof buttonVariants.size;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  asChild?: boolean;
}

// 🔥 Loading Spinner Component
const LoadingSpinner: React.FC<{ size?: 'sm' | 'default' | 'lg' }> = ({ size = 'default' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    default: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <svg
      className={cn('animate-spin text-current', sizeClasses[size])}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
};

// 🔥 Main Button Component
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    // Determine if button should be disabled
    const isDisabled = disabled || isLoading;

    // Get spinner size based on button size
    const spinnerSize = size === 'sm' ? 'sm' : size === 'lg' || size === 'xl' ? 'lg' : 'default';

    return (
      <button
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center',
          'rounded-lg border-0 transition-all duration-200',
          'focus:outline-none focus:ring-4 focus:ring-offset-0',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.98] transform',
          
          // Variant styles
          buttonVariants.variant[variant],
          
          // Size styles
          buttonVariants.size[size],
          
          // Full width
          fullWidth && 'w-full',
          
          // Loading state
          isLoading && 'cursor-wait',
          
          // Custom className
          className
        )}
        disabled={isDisabled}
        {...props}
      >
        {/* Loading Spinner */}
        {isLoading && (
          <LoadingSpinner size={spinnerSize} />
        )}

        {/* Left Icon */}
        {!isLoading && leftIcon && (
          <span className="mr-2 flex-shrink-0">
            {leftIcon}
          </span>
        )}

        {/* Button Content */}
        <span className={cn(
          isLoading && 'opacity-0',
          'flex-1 truncate'
        )}>
          {children}
        </span>

        {/* Right Icon */}
        {!isLoading && rightIcon && (
          <span className="ml-2 flex-shrink-0">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

// 🔥 Icon Button Component
export const IconButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'leftIcon' | 'rightIcon'> & { icon: React.ReactNode }>(
  ({ icon, className, size = 'default', ...props }, ref) => {
    return (
      <Button
        ref={ref}
        size="icon"
        className={cn(
          // Icon button specific styles
          'aspect-square flex-shrink-0',
          size === 'sm' && 'p-2',
          size === 'default' && 'p-3',
          size === 'lg' && 'p-4',
          className
        )}
        {...props}
      >
        {icon}
      </Button>
    );
  }
);

IconButton.displayName = 'IconButton';

// 🔥 Button Group Component
export interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  className,
  orientation = 'horizontal',
  spacing = 'sm',
}) => {
  const spacingClasses = {
    none: '',
    sm: orientation === 'horizontal' ? 'space-x-2' : 'space-y-2',
    md: orientation === 'horizontal' ? 'space-x-4' : 'space-y-4',
    lg: orientation === 'horizontal' ? 'space-x-6' : 'space-y-6',
  };

  return (
    <div
      className={cn(
        'flex',
        orientation === 'horizontal' ? 'flex-row' : 'flex-col',
        spacingClasses[spacing],
        className
      )}
    >
      {children}
    </div>
  );
};

ButtonGroup.displayName = 'ButtonGroup';

export default Button;