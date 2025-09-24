// src/hooks/useSocialProof.ts
"use client";

import { useEffect } from "react";
import { useUIStore } from "@/store/uiStore";
import productsData from "@/_data/products.json";
import { Product } from "@/types";

// بيانات وهمية
const names = ["سارة", "فاطمة", "نور", "مريم", "آية", "حلا"];
const cities = ["نابلس", "رام الله", "الخليل", "جنين", "طولكرم", "بيت لحم"];

const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const useSocialProof = () => {
    const { showSocialProof, socialProof } = useUIStore();

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        const triggerNotification = () => {
            // لا تظهر إشعاراً جديداً إذا كان هناك واحد معروض حالياً
            if (socialProof) return;

            const randomName = getRandomItem(names);
            const randomCity = getRandomItem(cities);
            const randomProduct = getRandomItem(productsData as Product[]);

            showSocialProof({
                name: randomName,
                city: randomCity,
                productName: randomProduct.name,
                productImage: randomProduct.imageUrls[0],
            });

            // تحديد وقت عشوائي لظهور الإشعار التالي (بين 10 و 25 ثانية)
            const randomInterval = Math.random() * (25000 - 10000) + 10000;
            timeoutId = setTimeout(triggerNotification, randomInterval);
        };

        // بدء أول إشعار بعد فترة وجيزة من تحميل الصفحة
        timeoutId = setTimeout(triggerNotification, 7000);

        return () => clearTimeout(timeoutId);
    }, [showSocialProof, socialProof]); // الاعتماد على socialProof يضمن عدم تداخل الإشعارات
};