// src/components/account/AddressCard.tsx
"use client";

import toast from "react-hot-toast";

export type Address = {
  id: number;
  name: string;
  phone: string;
  city: string;
  details: string;
  isDefault?: boolean;
};

type AddressCardProps = {
  address: Address;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

// أيقونات للتوضيح
const EditIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" /></svg>;
const DeleteIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;

export default function AddressCard({ address, onEdit, onDelete }: AddressCardProps) {
    
  const handleDelete = () => {
    // سنقوم بتأكيد الحذف قبل التنفيذ الفعلي
    if (window.confirm("هل أنت متأكد من رغبتك في حذف هذا العنوان؟")) {
      onDelete(address.id);
      toast.success("تم حذف العنوان بنجاح.");
    }
  };

  return (
    <div className={`bg-gray-800 rounded-lg p-6 relative border-2 ${address.isDefault ? 'border-[var(--primary)]' : 'border-gray-700'}`}>
      {address.isDefault && (
        <div className="absolute top-2 right-2 bg-[var(--primary)] text-white text-xs font-bold px-2 py-1 rounded-full">
          الأساسي
        </div>
      )}
      <p className="font-bold text-lg text-white mb-2">{address.name}</p>
      <p className="text-gray-300">{address.details}</p>
      <p className="text-gray-400">{address.city}</p>
      <p className="text-gray-400 mt-1">{address.phone}</p>
      <div className="flex space-x-2 mt-4">
        <button onClick={() => onEdit(address.id)} className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white">
          <EditIcon />
          <span>تعديل</span>
        </button>
        <button onClick={handleDelete} className="flex items-center space-x-2 text-sm text-red-400 hover:text-red-300">
          <DeleteIcon />
          <span>حذف</span>
        </button>
      </div>
    </div>
  );
}