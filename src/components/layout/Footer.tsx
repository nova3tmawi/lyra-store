// src/components/layout/Footer.tsx
import Link from 'next/link';
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[var(--dark-background)] text-[var(--dark-foreground)] mt-16">
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">LYRA</h3>
          <p className="text-gray-300">
            وجهتك الأولى للجمال والعناية. نقدم لكِ منتجات مختارة بعناية من خبراء التجميل.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">روابط سريعة</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="text-gray-300 hover:text-white">من نحن</Link></li>
            <li><Link href="/contact" className="text-gray-300 hover:text-white">تواصل معنا</Link></li>
            <li><Link href="/faq" className="text-gray-300 hover:text-white">الأسئلة الشائعة</Link></li>
            <li><Link href="/privacy-policy" className="text-gray-300 hover:text-white">سياسة الخصوصية</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">تسوق</h4>
          <ul className="space-y-2">
            <li><Link href="/offers" className="text-gray-300 hover:text-white">العروض الحصرية</Link></li>
            <li><Link href="/categories/best-sellers" className="text-gray-300 hover:text-white">الأكثر مبيعًا</Link></li>
            <li><Link href="/new-arrivals" className="text-gray-300 hover:text-white">وصل حديثًا</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">تابعينا</h4>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-300 hover:text-white text-2xl">Instagram</a>
            <a href="#" className="text-gray-300 hover:text-white text-2xl">TikTok</a>
            <a href="#" className="text-gray-300 hover:text-white text-2xl">Snapchat</a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4">
        <p className="text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} LYRA. كل الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
};

export default Footer;