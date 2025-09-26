// eslint.config.mjs - LYRA STOREFRONT Final Working Configuration
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Base Next.js configurations
  ...compat.extends("next/core-web-vitals"),
  
  // Global ignores
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "public/**",
      "next-env.d.ts",
      "*.config.js",
      "*.config.mjs",
      "coverage/**",
      "collect-errors.js",
      "error-report.*"
    ],
  },

  // Rules for all files
  {
    files: ["**/*.js", "**/*.jsx", "**/*.ts", "**/*.tsx"],
    rules: {
      // 🔥 Console rules - Allow in development
      "no-console": process.env.NODE_ENV === 'production' ? "error" : "warn",
      
      // 🔥 React specific - Relaxed rules
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
      "react/display-name": "warn",
      "react/no-unescaped-entities": "off", // Allow quotes in JSX
      
      // 🔥 React Hooks - Relaxed dependencies checking
      "react-hooks/exhaustive-deps": "off", // Too strict for our use case
      
      // 🔥 Import rules - Relaxed
      "import/no-anonymous-default-export": "off",
      
      // 🔥 Next.js specific  
      "@next/next/no-img-element": "error",
      "@next/next/no-html-link-for-pages": "error",
      
      // 🔥 TypeScript rules
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "off", // Too strict for rapid development
      
      // 🔥 General quality rules
      "prefer-const": "error",
      "no-debugger": "error",
      "no-duplicate-imports": "error",
    },
  },

  // Special rules for development/utility files
  {
    files: ["src/lib/**/*.ts", "src/utils/**/*.ts", "collect-errors.js"],
    rules: {
      "no-console": "off", // Allow console in utility files
      "import/no-anonymous-default-export": "off",
    },
  },

  // Special rules for hooks
  {
    files: ["src/hooks/**/*.ts", "src/hooks/**/*.tsx"],
    rules: {
      "react-hooks/exhaustive-deps": "off", // Hooks often need custom dependency management
    },
  },
];

export default eslintConfig;