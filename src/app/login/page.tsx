// src/app/login/page.tsx
"use client";

import { useAuthStore } from "@/store/authStore";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState('customer@example.com'); // بيانات وهمية للتسهيل
  const [password, setPassword] = useState('password123');
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة تسجيل دخول ناجح
    login({ name: "سارة", email: email });
    router.push('/account'); // توجيه إلى صفحة الحساب
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">تسجيل الدخول</h1>
          <p className="mt-2 text-sm text-gray-600">
            أو{' '}
            <Link href="/register" className="font-medium text-pink-600 hover:text-pink-500">
              أنشئي حسابًا جديدًا
            </Link>
          </p>
        </div>
        
        {/* Social Login Buttons */}
        <div className="grid grid-cols-2 gap-4">
            <button className="w-full flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
              Google
            </button>
            <button className="w-full flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
              Facebook
            </button>
        </div>

        <div className="relative flex items-center">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-sm text-gray-500">أو</span>
            <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">البريد الإلكتروني</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">كلمة المرور</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
              required
            />
          </div>
          <button type="submit" className="w-full py-3 px-4 bg-gray-900 text-white font-semibold rounded-md hover:bg-pink-600 transition-colors">
            دخول
          </button>
        </form>
      </div>
    </div>
  );
}