// src/lib/security/index.ts - LYRA STOREFRONT Fixed Security System
import { z } from 'zod';

// 🔥 Input Sanitization & Validation
export class SecurityValidator {
  // Basic string sanitization
  static sanitizeString(input: string): string {
    return input
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
      .replace(/javascript:/gi, '') // Remove javascript: URLs
      .replace(/on\w+\s*=/gi, '') // Remove event handlers
      .trim();
  }

  // HTML sanitization (basic)
  static sanitizeHtml(input: string): string {
    const allowedTags = ['b', 'i', 'em', 'strong', 'p', 'br'];
    const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g;
    
    return input.replace(tagRegex, (match, tagName) => {
      return allowedTags.includes(tagName.toLowerCase()) ? match : '';
    });
  }

  // SQL Injection protection
  static preventSqlInjection(input: string): boolean {
    const sqlPatterns = [
      /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|SCRIPT)\b)/i,
      /(--|\/\*|\*\/|;|'|"|`)/,
      /(\bOR\b|\bAND\b).*?[=<>]/i
    ];
    
    return !sqlPatterns.some(pattern => pattern.test(input));
  }

  // XSS protection
  static preventXss(input: string): boolean {
    const xssPatterns = [
      /<script[^>]*>.*?<\/script>/gi,
      /javascript:/gi,
      /on\w+\s*=/gi,
      /<iframe[^>]*>.*?<\/iframe>/gi,
      /<object[^>]*>.*?<\/object>/gi,
      /<embed[^>]*>/gi,
      /eval\s*\(/gi,
      /expression\s*\(/gi
    ];
    
    return !xssPatterns.some(pattern => pattern.test(input));
  }
}

// 🔥 Zod Validation Schemas
export const ValidationSchemas = {
  // User validation
  userRegistration: z.object({
    firstName: z.string()
      .min(2, 'الاسم الأول يجب أن يكون على الأقل حرفين')
      .max(50, 'الاسم الأول لا يجب أن يتجاوز 50 حرفاً')
      .regex(/^[a-zA-Zأ-ي\s]+$/, 'الاسم يجب أن يحتوي على حروف فقط'),
    
    lastName: z.string()
      .min(2, 'اسم العائلة يجب أن يكون على الأقل حرفين')
      .max(50, 'اسم العائلة لا يجب أن يتجاوز 50 حرفاً')
      .regex(/^[a-zA-Zأ-ي\s]+$/, 'اسم العائلة يجب أن يحتوي على حروف فقط'),
    
    email: z.string()
      .email('البريد الإلكتروني غير صالح')
      .max(254, 'البريد الإلكتروني طويل جداً')
      .toLowerCase(),
    
    phone: z.string()
      .regex(/^(\+970|0)(5[0-9]|2\d)\d{7}$/, 'رقم الهاتف غير صالح')
      .transform(val => val.replace(/\s|-/g, '')),
    
    password: z.string()
      .min(8, 'كلمة المرور يجب أن تكون على الأقل 8 أحرف')
      .max(128, 'كلمة المرور طويلة جداً')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
        'كلمة المرور يجب أن تحتوي على حرف كبير وصغير ورقم ورمز خاص'),
  }),

  // Login validation
  userLogin: z.object({
    email: z.string().email('البريد الإلكتروني غير صالح').toLowerCase(),
    password: z.string().min(1, 'كلمة المرور مطلوبة'),
    rememberMe: z.boolean().optional(),
  }),

  // Address validation
  address: z.object({
    firstName: z.string().min(2).max(50),
    lastName: z.string().min(2).max(50),
    addressLine1: z.string().min(5, 'العنوان قصير جداً').max(100),
    addressLine2: z.string().max(100).optional(),
    city: z.string().min(2).max(50),
    postalCode: z.string().regex(/^\d{5}$/, 'الرمز البريدي يجب أن يكون 5 أرقام'),
    phone: z.string().regex(/^(\+970|0)(5[0-9]|2\d)\d{7}$/),
    instructions: z.string().max(500).optional(),
  }),

  // Product review validation
  productReview: z.object({
    productId: z.number().int().positive(),
    rating: z.number().int().min(1).max(5),
    title: z.string().min(3).max(100).optional(),
    comment: z.string().min(10, 'التعليق قصير جداً').max(1000),
    images: z.array(z.string().url()).max(5, 'لا يمكن إرفاق أكثر من 5 صور').optional(),
  }),

  // Contact form validation
  contactForm: z.object({
    name: z.string().min(2).max(100),
    email: z.string().email().toLowerCase(),
    phone: z.string().regex(/^(\+970|0)(5[0-9]|2\d)\d{7}$/).optional(),
    subject: z.string().min(5).max(200),
    message: z.string().min(10).max(2000),
  }),

  // Search validation
  search: z.object({
    query: z.string().max(100).optional(),
    category: z.string().max(50).optional(),
    minPrice: z.number().min(0).optional(),
    maxPrice: z.number().min(0).optional(),
    sortBy: z.enum(['price', 'rating', 'popularity', 'newest', 'name']).optional(),
    sortOrder: z.enum(['asc', 'desc']).optional(),
    page: z.number().int().min(1).optional(),
    limit: z.number().int().min(1).max(100).optional(),
  }),

  // Coupon validation
  coupon: z.object({
    code: z.string()
      .min(3, 'كود الكوبون قصير جداً')
      .max(20, 'كود الكوبون طويل جداً')
      .regex(/^[A-Z0-9]+$/, 'كود الكوبون يجب أن يحتوي على حروف كبيرة وأرقام فقط')
      .toUpperCase(),
  }),
};

// 🔥 CSRF Protection
export class CSRFProtection {
  private static readonly SECRET = process.env.CSRF_SECRET || 'default-secret-change-in-production';

  static generateToken(sessionId: string): string {
    const timestamp = Date.now().toString();
    const payload = `${sessionId}-${timestamp}`;
    
    // In production, use a proper HMAC implementation
    return btoa(payload);
  }

  static validateToken(token: string, sessionId: string, maxAge = 3600000): boolean {
    try {
      const decoded = atob(token);
      const [tokenSessionId, timestamp] = decoded.split('-');
      
      if (tokenSessionId !== sessionId) return false;
      
      const tokenTime = parseInt(timestamp);
      const currentTime = Date.now();
      
      return currentTime - tokenTime <= maxAge;
    } catch {
      return false;
    }
  }
}

// 🔥 Content Security Policy (CSP) Helper
export const CSPConfig = {
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: [
      "'self'",
      "'unsafe-inline'", // For Next.js inline scripts
      'https://connect.facebook.net', // Meta Pixel
      'https://www.googletagmanager.com', // Google Analytics
    ],
    styleSrc: [
      "'self'",
      "'unsafe-inline'", // For Tailwind CSS
      'https://fonts.googleapis.com',
    ],
    imgSrc: [
      "'self'",
      'data:',
      'https://via.placeholder.com',
      'https://images.unsplash.com',
      '*.cloudfront.net',
    ],
    fontSrc: [
      "'self'",
      'https://fonts.gstatic.com',
    ],
    connectSrc: [
      "'self'",
      'https://api.lyra-store.com',
      'https://www.facebook.com', // Meta Pixel
    ],
    frameSrc: ["'none'"],
    objectSrc: ["'none'"],
    mediaSrc: ["'self'"],
    manifestSrc: ["'self'"],
    workerSrc: ["'self'"],
  },
  
  generateHeader(): string {
    return Object.entries(this.directives)
      .map(([key, values]) => {
        const directive = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `${directive} ${values.join(' ')}`;
      })
      .join('; ');
  },
};

// 🔥 Password Security Helper
export class PasswordSecurity {
  static async hash(password: string): Promise<string> {
    // In a real app, use bcrypt or argon2
    // This is just for demonstration
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'salt');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  static async verify(password: string, hash: string): Promise<boolean> {
    const passwordHash = await this.hash(password);
    return passwordHash === hash;
  }

  static checkStrength(password: string): {
    score: number;
    feedback: string[];
  } {
    let score = 0;
    const feedback: string[] = [];

    // Length check
    if (password.length >= 8) score += 1;
    else feedback.push('يجب أن تكون كلمة المرور على الأقل 8 أحرف');

    if (password.length >= 12) score += 1;

    // Character variety checks
    if (/[a-z]/.test(password)) score += 1;
    else feedback.push('أضف حروفاً صغيرة');

    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push('أضف حروفاً كبيرة');

    if (/\d/.test(password)) score += 1;
    else feedback.push('أضف أرقاماً');

    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    else feedback.push('أضف رموزاً خاصة (!@#$%^&*)');

    // Common patterns check
    if (!/(.)\1{2,}/.test(password)) score += 1;
    else feedback.push('تجنب تكرار الأحرف');

    return { score, feedback };
  }
}

// 🔥 JWT Helper for Client-Side Token Management
export class JWTHelper {
  static isExpired(token: string): boolean {
    try {
      const payload = this.decode(token);
      const now = Date.now() / 1000;
      return payload.exp < now;
    } catch {
      return true;
    }
  }

  static decode(token: string): any {
    try {
      const [, payload] = token.split('.');
      return JSON.parse(atob(payload));
    } catch {
      throw new Error('Invalid token');
    }
  }

  static getTimeUntilExpiry(token: string): number {
    try {
      const payload = this.decode(token);
      const now = Date.now() / 1000;
      return Math.max(0, payload.exp - now);
    } catch {
      return 0;
    }
  }
}

// 🔥 Security Headers
export const securityHeaders = {
  'X-DNS-Prefetch-Control': 'on',
  'X-XSS-Protection': '1; mode=block',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy': CSPConfig.generateHeader(),
};

// 🔥 Request Validation Middleware
export function validateRequest<T>(schema: z.ZodSchema<T>) {
  return (data: unknown): T => {
    try {
      return schema.parse(data);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const messages = error.errors.map(err => `${err.path.join('.')}: ${err.message}`);
        throw new Error(`Validation failed: ${messages.join(', ')}`);
      }
      throw error;
    }
  };
}

// 🔥 File Upload Security
export class FileUploadSecurity {
  private static readonly ALLOWED_TYPES = [
    'image/jpeg',
    'image/jpg', 
    'image/png',
    'image/webp',
    'image/gif'
  ];
  
  private static readonly MAX_SIZE = 5 * 1024 * 1024; // 5MB
  private static readonly MAX_FILES = 10;

  static validateFile(file: File): { isValid: boolean; error?: string } {
    // Check file type
    if (!this.ALLOWED_TYPES.includes(file.type)) {
      return { 
        isValid: false, 
        error: `نوع الملف غير مدعوم. الأنواع المسموحة: ${this.ALLOWED_TYPES.join(', ')}` 
      };
    }

    // Check file size
    if (file.size > this.MAX_SIZE) {
      return { 
        isValid: false, 
        error: `حجم الملف كبير جداً. الحد الأقصى: ${this.MAX_SIZE / (1024 * 1024)}MB` 
      };
    }

    // Check file name for malicious content
    if (!/^[a-zA-Z0-9._-]+$/.test(file.name)) {
      return { 
        isValid: false, 
        error: 'اسم الملف يحتوي على أحرف غير مسموحة' 
      };
    }

    return { isValid: true };
  }

  static validateFiles(files: FileList): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (files.length > this.MAX_FILES) {
      errors.push(`عدد الملفات كبير جداً. الحد الأقصى: ${this.MAX_FILES}`);
    }

    Array.from(files).forEach((file, index) => {
      const validation = this.validateFile(file);
      if (!validation.isValid && validation.error) {
        errors.push(`ملف ${index + 1}: ${validation.error}`);
      }
    });

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// 🔥 Export all security utilities with proper typing
const SecuritySystem = {
  SecurityValidator,
  ValidationSchemas,
  CSRFProtection,
  PasswordSecurity,
  JWTHelper,
  FileUploadSecurity,
  validateRequest,
  securityHeaders,
} as const;

export default SecuritySystem;