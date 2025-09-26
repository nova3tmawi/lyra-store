// src/lib/utils.ts - LYRA STOREFRONT Fixed Utilities
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// 🔥 Enhanced className merger with Tailwind CSS conflict resolution
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// 🔥 Type-safe object utilities
export const objectUtils = {
  /**
   * Type-safe object keys with proper typing
   */
  keys: <T extends Record<string, any>>(obj: T): Array<keyof T> => {
    return Object.keys(obj) as Array<keyof T>;
  },

  /**
   * Type-safe object entries
   */
  entries: <T extends Record<string, any>>(obj: T): Array<[keyof T, T[keyof T]]> => {
    return Object.entries(obj) as Array<[keyof T, T[keyof T]]>;
  },

  /**
   * Pick specific keys from object
   */
  pick: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
    const result = {} as Pick<T, K>;
    keys.forEach(key => {
      if (key in obj) {
        result[key] = obj[key];
      }
    });
    return result;
  },

  /**
   * Omit specific keys from object
   */
  omit: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
    const result = { ...obj };
    keys.forEach(key => {
      delete result[key];
    });
    return result;
  },
};

// 🔥 Array utilities with proper typing
export const arrayUtils = {
  /**
   * Remove duplicates from array
   */
  unique: <T>(array: T[]): T[] => {
    return Array.from(new Set(array));
  },

  /**
   * Group array items by key
   */
  groupBy: <T extends Record<string, any>, K extends keyof T>(array: T[], key: K): Record<string, T[]> => {
    return array.reduce((groups, item) => {
      const groupKey = String(item[key]);
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(item);
      return groups;
    }, {} as Record<string, T[]>);
  },

  /**
   * Chunk array into smaller arrays
   */
  chunk: <T>(array: T[], size: number): T[][] => {
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  },

  /**
   * Shuffle array using Fisher-Yates algorithm
   */
  shuffle: <T>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      // Fixed: Use explicit type assertion to handle the swap safely
      const temp = shuffled[i];
      shuffled[i] = shuffled[j] as T;
      shuffled[j] = temp as T;
    }
    return shuffled;
  },
};

// 🔥 String utilities
export const stringUtils = {
  /**
   * Truncate string with ellipsis
   */
  truncate: (str: string, length: number, suffix = '...'): string => {
    if (str.length <= length) return str;
    return str.substring(0, length) + suffix;
  },

  /**
   * Convert string to slug
   */
  slugify: (str: string): string => {
    return str
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  },

  /**
   * Capitalize first letter
   */
  capitalize: (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  /**
   * Convert camelCase to kebab-case
   */
  kebabCase: (str: string): string => {
    return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  },
};

// 🔥 Number utilities
export const numberUtils = {
  /**
   * Format number as currency
   */
  formatCurrency: (
    amount: number, 
    currency = 'ILS', 
    locale = 'ar-PS'
  ): string => {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  },

  /**
   * Format number with thousands separator
   */
  formatNumber: (num: number, locale = 'ar-PS'): string => {
    return new Intl.NumberFormat(locale).format(num);
  },

  /**
   * Calculate percentage
   */
  percentage: (value: number, total: number, precision = 0): number => {
    if (total === 0) return 0;
    return Number(((value / total) * 100).toFixed(precision));
  },

  /**
   * Clamp number between min and max
   */
  clamp: (value: number, min: number, max: number): number => {
    return Math.min(Math.max(value, min), max);
  },

  /**
   * Generate random number between min and max
   */
  random: (min: number, max: number): number => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
};

// 🔥 Date utilities
export const dateUtils = {
  /**
   * Format date with Arabic locale
   */
  formatDate: (date: Date | string | number, options?: Intl.DateTimeFormatOptions): string => {
    const dateObj = new Date(date);
    return new Intl.DateTimeFormat('ar-PS', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...options,
    }).format(dateObj);
  },

  /**
   * Format relative time (e.g., "منذ 5 دقائق")
   */
  formatRelativeTime: (date: Date | string | number): string => {
    const now = new Date().getTime();
    const past = new Date(date).getTime();
    const diffInSeconds = Math.floor((now - past) / 1000);

    if (diffInSeconds < 60) return 'منذ لحظات';
    if (diffInSeconds < 3600) return `منذ ${Math.floor(diffInSeconds / 60)} دقيقة`;
    if (diffInSeconds < 86400) return `منذ ${Math.floor(diffInSeconds / 3600)} ساعة`;
    if (diffInSeconds < 2592000) return `منذ ${Math.floor(diffInSeconds / 86400)} يوم`;
    if (diffInSeconds < 31536000) return `منذ ${Math.floor(diffInSeconds / 2592000)} شهر`;
    return `منذ ${Math.floor(diffInSeconds / 31536000)} سنة`;
  },

  /**
   * Check if date is today
   */
  isToday: (date: Date | string | number): boolean => {
    const today = new Date();
    const checkDate = new Date(date);
    return (
      checkDate.getDate() === today.getDate() &&
      checkDate.getMonth() === today.getMonth() &&
      checkDate.getFullYear() === today.getFullYear()
    );
  },

  /**
   * Add days to date
   */
  addDays: (date: Date | string | number, days: number): Date => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  },
};

// 🔥 URL utilities
export const urlUtils = {
  /**
   * Build query string from object
   */
  buildQuery: (params: Record<string, any>): string => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        query.append(key, String(value));
      }
    });
    return query.toString();
  },

  /**
   * Parse query string to object
   */
  parseQuery: (queryString: string): Record<string, string> => {
    const params = new URLSearchParams(queryString);
    const result: Record<string, string> = {};
    params.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  },

  /**
   * Check if URL is valid
   */
  isValidUrl: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },
};

// 🔥 Storage utilities with error handling
export const storageUtils = {
  /**
   * Set item in localStorage with error handling
   */
  setItem: (key: string, value: any): boolean => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(`Failed to set localStorage item "${key}":`, error);
      return false;
    }
  },

  /**
   * Get item from localStorage with error handling
   */
  getItem: <T>(key: string, fallback?: T): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : (fallback ?? null);
    } catch (error) {
      console.warn(`Failed to get localStorage item "${key}":`, error);
      return fallback ?? null;
    }
  },

  /**
   * Remove item from localStorage
   */
  removeItem: (key: string): boolean => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn(`Failed to remove localStorage item "${key}":`, error);
      return false;
    }
  },

  /**
   * Clear all localStorage items
   */
  clear: (): boolean => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
      return false;
    }
  },
};

// 🔥 Performance utilities
export const performanceUtils = {
  /**
   * Debounce function calls
   */
  debounce: <T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): ((...args: Parameters<T>) => void) => {
    let timeoutId: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  },

  /**
   * Throttle function calls
   */
  throttle: <T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): ((...args: Parameters<T>) => void) => {
    let lastCallTime = 0;
    return (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastCallTime >= delay) {
        lastCallTime = now;
        func(...args);
      }
    };
  },

  /**
   * Measure execution time
   */
  measureTime: async <T>(label: string, fn: () => T | Promise<T>): Promise<T> => {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();
    console.warn(`⏱️ ${label}: ${(end - start).toFixed(2)}ms`);
    return result;
  },
};

// 🔥 Validation utilities
export const validationUtils = {
  /**
   * Validate email address
   */
  isEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate phone number (Palestinian format)
   */
  isPhone: (phone: string): boolean => {
    const phoneRegex = /^(\+970|0)(5[0-9]|2\d)\d{7}$/;
    return phoneRegex.test(phone.replace(/\s|-/g, ''));
  },

  /**
   * Check if string is not empty after trimming
   */
  isNotEmpty: (str: string): boolean => {
    return str.trim().length > 0;
  },

  /**
   * Validate minimum length
   */
  minLength: (str: string, min: number): boolean => {
    return str.length >= min;
  },

  /**
   * Validate maximum length
   */
  maxLength: (str: string, max: number): boolean => {
    return str.length <= max;
  },
};

// 🔥 Error handling utilities
export const errorUtils = {
  /**
   * Create a safe error message for users
   */
  getSafeErrorMessage: (error: unknown): string => {
    if (error instanceof Error) {
      return error.message;
    }
    if (typeof error === 'string') {
      return error;
    }
    return 'حدث خطأ غير متوقع';
  },

  /**
   * Log error with context
   */
  logError: (error: unknown, context?: string): void => {
    const message = context ? `${context}: ${errorUtils.getSafeErrorMessage(error)}` : errorUtils.getSafeErrorMessage(error);
    console.error(message, error);
  },
};

// 🔥 Export all utilities as properly typed object
const UtilityFunctions = {
  cn,
  object: objectUtils,
  array: arrayUtils,
  string: stringUtils,
  number: numberUtils,
  date: dateUtils,
  url: urlUtils,
  storage: storageUtils,
  performance: performanceUtils,
  validation: validationUtils,
  error: errorUtils,
} as const;

export default UtilityFunctions;