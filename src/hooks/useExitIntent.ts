// src/hooks/useExitIntent.ts
"use client";

import { useEffect, useRef } from 'react';
import { useUIStore } from '@/store/uiStore';

export const useExitIntent = () => {
  const { openExitIntent } = useUIStore();
  const hasTriggered = useRef(false); // للتأكد من أن النافذة تظهر مرة واحدة فقط

  useEffect(() => {
    // التأكد من أننا في بيئة المتصفح فقط
    if (typeof window === 'undefined') {
      return;
    }

    const handleMouseLeave = (event: MouseEvent) => {
      // إذا كانت النافذة قد ظهرت بالفعل، أو إذا كان الماوس لم يخرج من أعلى الصفحة، لا تفعل شيئًا
      if (hasTriggered.current || event.clientY > 0) {
        return;
      }

      // التأكد من عدم عرض النافذة مرة أخرى في نفس الجلسة
      if (!sessionStorage.getItem('exitIntentShown')) {
        openExitIntent();
        sessionStorage.setItem('exitIntentShown', 'true');
        hasTriggered.current = true; // ضع علامة بأنها ظهرت
      }
    };

    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [openExitIntent]);
};