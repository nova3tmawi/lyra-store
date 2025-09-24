import { Address } from '@/components/account/AddressCard';
import { Order } from '@/components/account/OrderHistoryItem';

// بيانات وهمية للعناوين
const mockAddresses: Address[] = [
  { id: 1, name: "المنزل", phone: "0590000000", city: "نابلس", details: "شارع الجامعة - عمارة الأندلس - الطابق 3", isDefault: true },
  { id: 2, name: "العمل", phone: "0560000000", city: "رام الله", details: "مجمع النجمة التجاري - الطابق 5 - مكتب 12" }
];

// --- البيانات الوهمية للطلبات التي تم نقلها هنا ---
const mockOrders: Order[] = [
    {
      id: "LYRA-1024",
      date: "2024-08-15",
      status: "تم التوصيل",
      total: 165,
      items: [
        { id: 1, name: "كريم العناية الفائقة للمناطق الحساسة", price: 95, quantity: 1, imageUrl: "/images/product-1.png" },
        { id: 4, name: "غسول الوجه بحمض الهيالورونيك", price: 65, quantity: 1, imageUrl: "/images/product-2.png" }
      ],
    },
    {
      id: "LYRA-1011",
      date: "2024-07-22",
      status: "تم الشحن",
      total: 150,
      items: [
        { id: 5, name: "مجموعة علاج جلد الأوزة", price: 150, quantity: 1, imageUrl: "/images/product-3.png" }
      ]
    }
];
// --- نهاية البيانات الوهمية ---

// دالة وهمية لجلب عناوين المستخدم
export const getUserAddresses = async (): Promise<Address[]> => {
  console.log('Fetching user addresses');
  await new Promise(resolve => setTimeout(resolve, 500)); 
  return mockAddresses;
};

// --- الدالة الجديدة التي تمت إضافتها ---
// دالة وهمية لجلب سجل طلبات المستخدم
export const getUserOrders = async (): Promise<Order[]> => {
    console.log('Fetching user orders');
    await new Promise(resolve => setTimeout(resolve, 600));
    return mockOrders;
}
// --- نهاية الدالة الجديدة ---