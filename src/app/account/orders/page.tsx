"use client";

import OrderHistoryItem from "@/components/account/OrderHistoryItem";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getUserOrders } from "@/lib/api/account";

export default function OrderHistoryPage() {
    const { data: orders, isLoading, isError } = useQuery({
        queryKey: ['userOrders'],
        queryFn: getUserOrders,
    });

    if (isLoading) {
        return <div className="container mx-auto text-center py-20">جاري تحميل سجل الطلبات...</div>;
    }

    if (isError || !orders) {
        return <div className="container mx-auto text-center py-20">حدث خطأ أثناء تحميل سجل الطلبات.</div>;
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-8">
                <Link href="/account" className="text-sm text-gray-500 hover:text-[var(--primary)]">&larr; العودة للحساب</Link>
                <h1 className="text-3xl font-bold mt-2">سجل الطلبات</h1>
            </div>

            {orders.length > 0 ? (
                <div className="space-y-8">
                    {orders.map(order => (
                        <OrderHistoryItem key={order.id} order={order} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-lg shadow-sm">
                    <p className="text-xl text-gray-500">لم تقومي بأي طلبات بعد.</p>
                </div>
            )}
        </div>
    );
}