
# 🚨 تقرير الأخطاء - LYRA STOREFRONT
**التاريخ:** 2025-09-26T07:11:37.191Z
**إجمالي الأخطاء:** 103

---

## 📊 ملخص الأخطاء:
- **TypeScript**: 103 خطأ ❌
- **ESLint**: 0 خطأ ❌
- **Next.js Build**: 0 خطأ ❌
- **Dependencies**: 0 خطأ ❌
- **Outdated Packages**: 0 خطأ ❌

---


## 🔍 TypeScript
**عدد الأخطاء:** 103
**الحالة:** يحتاج إصلاح ❌

```
src/app/checkout/page.tsx(13,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/app/checkout/page.tsx(149,26): error TS2322: Type 'string | undefined' is not assignable to type 'string | StaticImport'.
  Type 'undefined' is not assignable to type 'string | StaticImport'.
src/app/layout.tsx(7,36): error TS2307: Cannot find module '@tanstack/react-query-devtools' or its corresponding type declarations.
src/app/layout.tsx(10,31): error TS2307: Cannot find module 'react-error-boundary' or its corresponding type declarations.
src/app/layout.tsx(11,10): error TS2459: Module '"@/lib/providers/QueryProvider"' declares 'queryClient' locally, but it is not exported.
src/app/layout.tsx(17,8): error TS2307: Cannot find module './globals.css' or its corresponding type declarations.
src/app/layout.tsx(140,13): error TS7030: Not all code paths return a value.
src/app/layout.tsx(315,29): error TS7006: Parameter 'error' implicitly has an 'any' type.
src/app/layout.tsx(323,34): error TS7031: Binding element 'error' implicitly has an 'any' type.
src/app/layout.tsx(323,41): error TS7031: Binding element 'resetError' implicitly has an 'any' type.
src/app/layout.tsx(326,31): error TS7006: Parameter 'error' implicitly has an 'any' type.
src/app/layout.tsx(326,38): error TS7006: Parameter 'errorInfo' implicitly has an 'any' type.
src/app/products/[id]/page.tsx(4,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/app/quiz/page.tsx(53,14): error TS18048: 'currentQuestion' is possibly 'undefined'.
src/app/quiz/page.tsx(56,14): error TS18048: 'currentQuestion' is possibly 'undefined'.
src/app/quiz/results/page.tsx(6,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/app/shop/[categorySlug]/page.tsx(37,73): error TS2532: Object is possibly 'undefined'.
src/app/shop/[categorySlug]/page.tsx(43,18): error TS18048: 'selectedValues' is possibly 'undefined'.
src/app/shop/[categorySlug]/page.tsx(127,19): error TS2322: Type 'string | undefined' is not assignable to type 'string | StaticImport'.
  Type 'undefined' is not assignable to type 'string | StaticImport'.
src/components/account/OrderHistoryItem.tsx(8,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/cart/CartDrawer.tsx(41,26): error TS2322: Type 'string | undefined' is not assignable to type 'string | StaticImport'.
  Type 'undefined' is not assignable to type 'string | StaticImport'.
src/components/error/GlobalErrorBoundary.tsx(4,28): error TS1484: 'ErrorInfo' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/error/GlobalErrorBoundary.tsx(4,39): error TS1484: 'ReactNode' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/error/GlobalErrorBoundary.tsx(63,26): error TS2379: Argument of type '{ error: Error; errorInfo: React.ErrorInfo; errorId: string; timestamp: number; userAgent: string; url: string; userId: string | undefined; }' is not assignable to parameter of type '{ error: Error; errorInfo: ErrorInfo; errorId: string; timestamp: number; userAgent: string; url: string; userId?: string; }' with 'exactOptionalPropertyTypes: true'. Consider adding 'undefined' to the types of the target's properties.
  Types of property 'userId' are incompatible.
    Type 'string | undefined' is not assignable to type 'string'.
      Type 'undefined' is not assignable to type 'string'.
src/components/error/GlobalErrorBoundary.tsx(251,3): error TS4114: This member must have an 'override' modifier because it overrides a member in the base class 'Component<ErrorBoundaryProps, ErrorBoundaryState, any>'.
src/components/error/GlobalErrorBoundary.tsx(267,3): error TS4114: This member must have an 'override' modifier because it overrides a member in the base class 'Component<ErrorBoundaryProps, ErrorBoundaryState, any>'.
src/components/error/GlobalErrorBoundary.tsx(297,3): error TS4114: This member must have an 'override' modifier because it overrides a member in the base class 'Component<ErrorBoundaryProps, ErrorBoundaryState, any>'.
src/components/layout/Navbar.tsx(9,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/layout/Navbar.tsx(21,12): error TS2322: Type 'string | undefined' is not assignable to type 'string | StaticImport'.
  Type 'undefined' is not assignable to type 'string | StaticImport'.
src/components/marketing/SocialProofToast.tsx(4,22): error TS1484: 'SocialProofData' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/marketing/SocialProofToast.tsx(12,13): error TS7030: Not all code paths return a value.
src/components/marketing/WheelOfFortune.tsx(48,21): error TS18048: 'prize' is possibly 'undefined'.
src/components/products/FilterSidebar.tsx(4,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/products/ProductCard.tsx(3,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/products/ProductCard.tsx(56,20): error TS2345: Argument of type 'string | undefined' is not assignable to parameter of type 'string'.
  Type 'undefined' is not assignable to type 'string'.
src/components/products/ProductCard.tsx(91,13): error TS2322: Type 'string | undefined' is not assignable to type 'string | StaticImport'.
  Type 'undefined' is not assignable to type 'string | StaticImport'.
src/components/products/QuickView.tsx(30,17): error TS2322: Type 'string | undefined' is not assignable to type 'string | StaticImport'.
  Type 'undefined' is not assignable to type 'string | StaticImport'.
src/components/ui/Button.tsx(4,29): error TS1484: 'ButtonHTMLAttributes' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/hooks/performance/index.ts(10,3): error TS1484: 'DependencyList' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/hooks/performance/index.ts(36,22): error TS2554: Expected 1 arguments, but got 0.
src/hooks/performance/index.ts(90,13): error TS7030: Not all code paths return a value.
src/hooks/performance/index.ts(123,16): error TS2345: Argument of type 'IntersectionObserverEntry | undefined' is not assignable to parameter of type 'SetStateAction<IntersectionObserverEntry | null>'.
  Type 'undefined' is not assignable to type 'SetStateAction<IntersectionObserverEntry | null>'.
src/hooks/performance/index.ts(162,41): error TS2345: Argument of type 'RefObject<HTMLImageElement | null>' is not assignable to parameter of type 'RefObject<Element>'.
  Type 'HTMLImageElement | null' is not assignable to type 'Element'.
    Type 'null' is not assignable to type 'Element'.
src/hooks/performance/index.ts(308,24): error TS2554: Expected 1 arguments, but got 0.
src/hooks/useSocialProof.ts(7,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/hooks/useSocialProof.ts(13,44): error TS2322: Type 'T | undefined' is not assignable to type 'T'.
  'T' could be instantiated with an arbitrary type which could be unrelated to 'T | undefined'.
src/hooks/useSocialProof.ts(33,17): error TS2322: Type 'string | undefined' is not assignable to type 'string'.
  Type 'undefined' is not assignable to type 'string'.
src/lib/api/account.ts(1,10): error TS1484: 'Address' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/lib/api/account.ts(2,10): error TS1484: 'Order' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/lib/api/products.ts(2,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/lib/api/products.ts(76,3): error TS2322: Type '{ src: string; productId: number; productName: string; productImage: string | undefined; }[]' is not assignable to type 'CustomerImage[]'.
  Type '{ src: string; productId: number; productName: string; productImage: string | undefined; }' is not assignable to type 'CustomerImage'.
    Types of property 'productImage' are incompatible.
      Type 'string | undefined' is not assignable to type 'string'.
        Type 'undefined' is not assignable to type 'string'.
src/lib/security/index.ts(4,27): error TS2307: Cannot find module 'express-rate-limit' or its corresponding type declarations.
src/lib/security/index.ts(197,34): error TS2345: Argument of type 'string | undefined' is not assignable to parameter of type 'string'.
  Type 'undefined' is not assignable to type 'string'.
src/lib/security/index.ts(325,30): error TS2769: No overload matches this call.
  Overload 1 of 2, '(data: string): string', gave the following error.
    Argument of type 'string | undefined' is not assignable to parameter of type 'string'.
      Type 'undefined' is not assignable to type 'string'.
  Overload 2 of 2, '(data: string): string', gave the following error.
    Argument of type 'string | undefined' is not assignable to parameter of type 'string'.
      Type 'undefined' is not assignable to type 'string'.
src/lib/utils.ts(32,18): error TS2322: Type 'T' is not assignable to type 'object'.
src/lib/utils.ts(92,8): error TS2322: Type 'T | undefined' is not assignable to type 'T'.
  'T' could be instantiated with an arbitrary type which could be unrelated to 'T | undefined'.
src/lib/utils.ts(92,21): error TS2322: Type 'T | undefined' is not assignable to type 'T'.
  'T' could be instantiated with an arbitrary type which could be unrelated to 'T | undefined'.
src/store/cartStore.ts(3,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/store/loyaltyStore.ts(31,5): error TS2322: Type 'string | undefined' is not assignable to type 'string | null'.
  Type 'undefined' is not assignable to type 'string | null'.
src/store/loyaltyStore.ts(98,9): error TS2345: Argument of type '(state: LoyaltyState) => { availablePoints: number; dailyCheckin: { lastCheckinDate: string | undefined; currentStreak: number; }; }' is not assignable to parameter of type 'LoyaltyState | Partial<LoyaltyState> | ((state: LoyaltyState) => LoyaltyState | Partial<LoyaltyState>)'.
  Type '(state: LoyaltyState) => { availablePoints: number; dailyCheckin: { lastCheckinDate: string | undefined; currentStreak: number; }; }' is not assignable to type '(state: LoyaltyState) => LoyaltyState | Partial<LoyaltyState>'.
    Type '{ availablePoints: number; dailyCheckin: { lastCheckinDate: string | undefined; currentStreak: number; }; }' is not assignable to type 'LoyaltyState | Partial<LoyaltyState>'.
      Type '{ availablePoints: number; dailyCheckin: { lastCheckinDate: string | undefined; currentStreak: number; }; }' is not assignable to type 'Partial<LoyaltyState>'.
        The types of 'dailyCheckin.lastCheckinDate' are incompatible between these types.
          Type 'string | undefined' is not assignable to type 'string | null'.
            Type 'undefined' is not assignable to type 'string | null'.
src/store/loyaltyStore.ts(116,50): error TS18048: 'rewardPoints' is possibly 'undefined'.
src/store/quickViewStore.ts(3,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/store/wishlistStore.ts(3,10): error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
tailwind.config.ts(3,10): error TS2614: Module '"tailwindcss/defaultTheme"' has no exported member 'fontFamily'. Did you mean to use 'import fontFamily from "tailwindcss/defaultTheme"' instead?
tailwind.config.ts(244,16): error TS7031: Binding element 'addUtilities' implicitly has an 'any' type.
tailwind.config.ts(272,16): error TS7031: Binding element 'addComponents' implicitly has an 'any' type.

```

---


## 🔍 ESLint
**عدد الأخطاء:** 0
**الحالة:** يحتاج إصلاح ❌

```

Oops! Something went wrong! :(

ESLint: 9.36.0

ESLint couldn't find the config "@typescript-eslint/recommended" to extend from. Please check that the name of the config is correct.

The config "@typescript-eslint/recommended" was referenced from the config file in "".

If you still have problems, please stop by https://eslint.org/chat/help to chat with the team.


```

---


## 🔍 Next.js Build
**عدد الأخطاء:** 0
**الحالة:** يحتاج إصلاح ❌

```

> lyra-storefront@1.0.0 build
> next build

   ▲ Next.js 15.5.3
   - Environments: .env.local
   - Experiments (use with caution):
     ✓ turbopack
     · optimizePackageImports
     · serverComponentsExternalPackages

   Creating an optimized production build ...
 ✓ (pwa) Compiling for server...
 ✓ (pwa) Compiling for server...
 ✓ (pwa) Compiling for client (static)...
 ○ (pwa) Service worker: C:\Users\Hp\Desktop\lyra-storefront\public\sw.js
 ○ (pwa)   URL: /sw.js
 ○ (pwa)   Scope: /
 ○ (pwa) Custom runtimeCaching array found, using it instead of the default one.

```

---


## 🔍 Dependencies
**عدد الأخطاء:** 0
**الحالة:** يحتاج إصلاح ❌

```
lyra-storefront@1.0.0 C:\Users\Hp\Desktop\lyra-storefront
├── @ducanh2912/next-pwa@10.2.9
├── @emnapi/core@1.5.0 extraneous
├── @emnapi/runtime@1.5.0 extraneous
├── @emnapi/wasi-threads@1.1.0 extraneous
├── @eslint/eslintrc@3.3.1
├── @napi-rs/wasm-runtime@0.2.12 extraneous
├── @tailwindcss/postcss@4.1.13
├── @tanstack/react-query@5.90.2
├── @tybys/wasm-util@0.10.1 extraneous
├── @types/node@20.19.17
├── @types/react-dom@19.1.9
├── @types/react@19.1.13
├── @typescript-eslint/eslint-plugin@8.44.1
├── @typescript-eslint/parser@8.44.1
├── autoprefixer@10.4.21
├── clsx@2.1.1
├── embla-carousel-react@8.6.0
├── embla-carousel@8.6.0
├── eslint-config-next@15.5.3
├── eslint-plugin-import@2.32.0
├── eslint-plugin-jsx-a11y@6.10.2
├── eslint-plugin-react-hooks@5.2.0
├── eslint-plugin-react@7.37.5
├── eslint@9.36.0
├── framer-motion@12.23.22
├── next@15.5.3
├── postcss@8.5.6
├── prettier-plugin-tailwindcss@0.6.14
├── prettier@3.6.2
├── react-dom@19.1.0
├── react-hot-toast@2.6.0
├── react@19.1.0
├── tailwind-merge@2.6.0
├── tailwindcss@4.1.13
├── typescript@5.9.2
├── zod@3.25.76
└── zustand@5.0.8


```

---


## 🔍 Outdated Packages
**عدد الأخطاء:** 0
**الحالة:** يحتاج إصلاح ❌

```
Package              Current    Wanted  Latest  Location                         Depended by
@types/node         20.19.17  20.19.17  24.5.2  node_modules/@types/node         lyra-storefront
eslint-config-next    15.5.3    15.5.3  15.5.4  node_modules/eslint-config-next  lyra-storefront
next                  15.5.3    15.5.3  15.5.4  node_modules/next                lyra-storefront
react                 19.1.0    19.1.0  19.1.1  node_modules/react               lyra-storefront
react-dom             19.1.0    19.1.0  19.1.1  node_modules/react-dom           lyra-storefront
tailwind-merge         2.6.0     2.6.0   3.3.1  node_modules/tailwind-merge      lyra-storefront
zod                  3.25.76   3.25.76  4.1.11  node_modules/zod                 lyra-storefront

```

---


## 💡 الخطوات المقترحة:
1. إصلاح أخطاء TypeScript أولاً
2. إصلاح أخطاء ESLint  
3. حل مشاكل Dependencies
4. اختبار Build النهائي

**تم إنشاء هذا التقرير تلقائياً بواسطة collect-errors.js**
