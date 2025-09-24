// src/app/thank-you/page.tsx
import Link from 'next/link';

export default function ThankYouPage() {
  return (
    <div className="container mx-auto text-center py-20 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-4xl font-bold text-pink-600 mb-4">شكرًا لكِ!</h1>
        <p className="text-lg text-gray-700 mb-8">
          لقد تم استلام طلبكِ بنجاح وسيقوم فريقنا بتجهيزه للشحن في أقرب وقت.
        </p>
        
        {/* Lazy Registration Section */}
        <div className="bg-gray-100 p-8 rounded-lg border border-gray-200">
          <h2 className="text-xl font-bold mb-4">هل ترغبين بحفظ معلوماتك؟</h2>
          <p className="text-gray-600 mb-6">
            لتتبع طلبك بسهولة في المرات القادمة، فقط اختاري كلمة مرور.
          </p>
          <div className="space-y-4">
            <div>
              <input 
                type="password" 
                placeholder="اختاري كلمة مرور" 
                className="block w-full border border-gray-300 rounded-md shadow-sm p-3 text-center"
              />
            </div>
            <button className="w-full bg-gray-900 text-white py-3 rounded-md hover:bg-pink-600 transition-colors">
              حفظ وإنشاء حساب
            </button>
          </div>
        </div>

        <Link href="/" className="inline-block mt-8 text-gray-600 hover:text-pink-600">
          العودة إلى الصفحة الرئيسية &rarr;
        </Link>
      </div>
    </div>
  );
}