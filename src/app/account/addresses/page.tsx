"use client";

import { useState } from "react";
import Link from "next/link";
import AddressCard, { type Address } from "@/components/account/AddressCard";
import Modal from "@/components/ui/Modal";
import toast from 'react-hot-toast';
import { useQuery } from "@tanstack/react-query";
import { getUserAddresses } from "@/lib/api/account";

export default function AddressesPage() {
  // استخدام TanStack Query لجلب البيانات
  const { data: addresses, isLoading, isError } = useQuery({
    queryKey: ['userAddresses'],
    queryFn: getUserAddresses
  });

  // بقية الحالات تبقى كما هي لإدارة الواجهة (فتح وإغلاق النموذج)
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  // الدوال لإدارة النموذج (تبقى كما هي)
  const handleOpenForm = (addressId?: number) => {
    if (addressId && addresses) {
        setEditingAddress(addresses.find(a => a.id === addressId) || null);
    } else {
        setEditingAddress(null);
    }
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingAddress(null);
  };

  const handleDeleteAddress = (id: number) => {
    // في التطبيق الحقيقي، هنا ستقوم باستدعاء دالة لحذف العنوان من الباك-إند
    // حاليًا، سنكتفي بعرض رسالة مؤقتة
    toast.success("تم حذف العنوان بنجاح (محاكاة).");
  };

  const handleSaveAddress = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // في التطبيق الحقيقي، هنا ستقوم باستدعاء دالة لإضافة/تعديل العنوان في الباك-إند
    
    if (editingAddress) {
      toast.success("تم تعديل العنوان بنجاح (محاكاة)!");
    } else {
      toast.success("تمت إضافة العنوان الجديد بنجاح (محاكاة)!");
    }

    handleCloseForm();
  };

  if (isLoading) {
    return <div className="container mx-auto text-center py-20">جاري تحميل العناوين...</div>;
  }

  if (isError || !addresses) {
    return <div className="container mx-auto text-center py-20">حدث خطأ أثناء تحميل العناوين.</div>;
  }

  return (
    <>
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link href="/account" className="text-sm text-gray-400 hover:text-white">&larr; العودة للحساب</Link>
            <h1 className="text-3xl font-bold mt-2">العناوين المحفوظة</h1>
          </div>
          <button 
            onClick={() => handleOpenForm()}
            className="bg-[var(--primary)] text-white font-bold py-2 px-5 rounded-md hover:opacity-90 transition-opacity"
          >
            إضافة عنوان جديد
          </button>
        </div>

        {addresses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addresses.map(address => (
              <AddressCard 
                key={address.id} 
                address={address} 
                onEdit={() => handleOpenForm(address.id)} 
                onDelete={handleDeleteAddress}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <p className="text-xl text-gray-500">لا توجد لديكِ عناوين محفوظة.</p>
          </div>
        )}
      </div>

      <Modal isOpen={isFormOpen} onClose={handleCloseForm}>
        <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-lg text-gray-800">
          <h2 className="text-2xl font-bold mb-6">{editingAddress ? 'تعديل العنوان' : 'إضافة عنوان جديد'}</h2>
          <form onSubmit={handleSaveAddress} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium">اسم العنوان (مثال: المنزل)</label>
              <input type="text" id="name" name="name" defaultValue={editingAddress?.name} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium">رقم الهاتف</label>
              <input type="tel" id="phone" name="phone" defaultValue={editingAddress?.phone} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-medium">المدينة</label>
              <input type="text" id="city" name="city" defaultValue={editingAddress?.city} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
            </div>
            <div>
              <label htmlFor="details" className="block text-sm font-medium">العنوان التفصيلي</label>
              <textarea id="details" name="details" rows={3} defaultValue={editingAddress?.details} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required></textarea>
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={handleCloseForm} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-md">إلغاء</button>
                <button type="submit" className="bg-[var(--foreground)] text-[var(--background)] font-bold py-2 px-4 rounded-md hover:bg-[var(--primary)] hover:text-white">
                    {editingAddress ? 'حفظ التعديلات' : 'حفظ العنوان'}
                </button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
}