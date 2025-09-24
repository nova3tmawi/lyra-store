"use client";

import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from 'react-hot-toast';
import DailyCheckin from "@/components/account/DailyCheckin";

const userRewards = {
  points: 75,
  referralCode: "SARA123",
};

const lastPurchasedProduct = {
  name: "كريم العناية الفائقة للمناطق الحساسة",
  link: "/products/1"
};

export default function AccountPage() {
  const { user, logout } = useAuthStore();
  const { isFlashSaleActive, toggleFlashSale } = useUIStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(userRewards.referralCode);
    toast.success("تم نسخ الكود بنجاح!");
  };

  if (!user) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-2xl">يرجى تسجيل الدخول لعرض هذه الصفحة.</h1>
        <Link href="/login" className="mt-4 inline-block text-[var(--primary)] font-bold">
            الذهاب لصفحة تسجيل الدخول
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4">
      
      {process.env.NODE_ENV === 'development' && (
        <div className="bg-yellow-900/50 border border-yellow-700 text-white p-4 rounded-lg mb-8">
            <h3 className="font-bold text-lg">Developer Tools 🛠️</h3>
            <p className="text-sm text-yellow-300 mb-4">This panel is visible only in development mode.</p>
            <button 
                onClick={toggleFlashSale}
                className="bg-yellow-500 text-yellow-900 font-bold px-4 py-2 rounded-md"
            >
                {isFlashSaleActive ? "إيقاف" : "تشغيل"} حملة الخميس الذهبي
            </button>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold">أهلاً بعودتك، {user.name}!</h1>
        {lastPurchasedProduct && (
          <p className="mt-2 text-[var(--muted)]">
            هل استمتعتِ بـ <Link href={lastPurchasedProduct.link} className="text-[var(--primary)] hover:underline font-semibold">{lastPurchasedProduct.name}</Link>؟
          </p>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">

          <DailyCheckin />
          
          <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center">
            <h2 className="text-2xl font-bold text-white mb-2">ادعي صديقة واربحي! 🎁</h2>
            <p className="text-gray-300 mb-6">
              صديقتك ستحصل على خصم 10% على طلبها الأول، وأنتِ ستحصلين على 25 نقطة!
            </p>
            <p className="text-gray-400 mb-2">شاركي كود الإحالة الخاص بكِ:</p>
            <div className="bg-gray-900 border-2 border-dashed border-gray-600 text-white text-2xl font-bold p-4 rounded-lg">
              {userRewards.referralCode}
            </div>
            <div className="mt-4 flex gap-4">
                <button 
                  onClick={handleCopyCode}
                  className="w-full bg-white text-gray-900 font-bold py-2 rounded-md hover:bg-gray-200 transition-colors"
                >
                    نسخ الكود
                </button>
                <a 
                  href={`https://api.whatsapp.com/send?text=استخدمي كود الخصم ${userRewards.referralCode} للحصول على خصم 10% من متجر LYRA!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 text-white font-bold py-2 rounded-md hover:bg-green-600 transition-colors flex items-center justify-center"
                >
                    واتساب
                </a>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-md text-gray-800">
            <h2 className="text-xl font-bold mb-4">آخر طلباتك</h2>
            <p className="text-gray-500">لا توجد طلبات لعرضها حاليًا.</p>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-gray-800 text-center">
                <h3 className="text-lg font-bold mb-2">رصيد نقاطك</h3>
                <p className="text-5xl font-extrabold text-[var(--primary)] mb-4">{userRewards.points}</p>
                <p className="text-gray-500 text-sm mb-4">كل 50 نقطة = 5 شيكل رصيد</p>
                <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-yellow-400 h-4 rounded-full" style={{width: `${userRewards.points}%`}}></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                    {100 - userRewards.points} نقطة متبقية للحصول على هديتك الغامضة!
                </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-gray-800">
                <ul className="space-y-4">
                    <li><Link href="/account/orders" className="hover:text-[var(--primary)]">سجل الطلبات</Link></li>
                    <li><Link href="/account/wishlist" className="hover:text-[var(--primary)]">قائمة المفضلة</Link></li>
                    <li><Link href="/account/addresses" className="hover:text-[var(--primary)]">العناوين المحفوظة</Link></li>
                    <li><a href="#" className="hover:text-[var(--primary)]">تفاصيل الحساب</a></li>
                </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-gray-800">
                <ul className="space-y-4">
                    <li><Link href="/account/orders" className="hover:text-[var(--primary)]">سجل الطلبات</Link></li>
                    <li><Link href="/account/wishlist" className="hover:text-[var(--primary)]">قائمة المفضلة</Link></li>
                    <li><Link href="/account/addresses" className="hover:text-[var(--primary)]">العناوين المحفوظة</Link></li>
                    <li><Link href="/account/coupons" className="hover:text-[var(--primary)]">محفظة الكوبونات</Link></li>
                    <li><a href="#" className="hover:text-[var(--primary)]">تفاصيل الحساب</a></li>
                </ul>
            </div>
        </div>
      </div>

      <div className="text-center mt-12">
        <button onClick={handleLogout} className="text-sm text-[var(--muted)] hover:text-red-500 font-semibold">
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
}