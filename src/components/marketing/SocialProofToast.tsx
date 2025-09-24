// src/components/marketing/SocialProofToast.tsx
"use client";

import { useUIStore, SocialProofData } from "@/store/uiStore";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";

export default function SocialProofToast() {
  const { socialProof, hideSocialProof } = useUIStore();

  useEffect(() => {
    if (socialProof) {
      const timer = setTimeout(() => {
        hideSocialProof();
      }, 5000); // إخفاء الإشعار بعد 5 ثوانٍ

      return () => clearTimeout(timer);
    }
  }, [socialProof, hideSocialProof]);

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <AnimatePresence>
        {socialProof && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex items-center space-x-4 rtl:space-x-reverse bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-gray-200"
          >
            <Image 
              src={socialProof.productImage} 
              alt={socialProof.productName} 
              width={60} 
              height={60} 
              className="rounded-lg object-cover"
            />
            <div className="text-gray-800 text-sm">
              <p>
                <span className="font-bold">{socialProof.name}</span> من {socialProof.city}
              </p>
              <p className="text-gray-600 mt-1">اشترت للتو {socialProof.productName}!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}