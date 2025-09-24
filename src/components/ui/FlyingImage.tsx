// src/components/ui/FlyingImage.tsx
"use client";

import { useAnimationStore } from "@/store/animationStore";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function FlyingImage() {
  const { isFlying, imageSrc, startPosition, resetFly } = useAnimationStore();
  const [cartPosition, setCartPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const cartIcon = document.getElementById('cart-icon');
    if (cartIcon) {
      const rect = cartIcon.getBoundingClientRect();
      setCartPosition({ 
        x: rect.left + rect.width / 2, 
        y: rect.top + rect.height / 2 
      });
    }
  }, []);

  if (!isFlying || !startPosition || !imageSrc) {
    return null;
  }

  return (
    <motion.div
      className="fixed z-[100] rounded-lg overflow-hidden"
      initial={{
        top: startPosition.top,
        left: startPosition.left,
        width: startPosition.width,
        height: startPosition.height,
        opacity: 1,
      }}
      animate={{
        top: cartPosition.y,
        left: cartPosition.x,
        width: 0,
        height: 0,
        opacity: 0.5,
      }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      onAnimationComplete={resetFly}
    >
      <Image src={imageSrc} alt="Flying product" fill sizes="10vw" className="object-cover"/>
    </motion.div>
  );
}