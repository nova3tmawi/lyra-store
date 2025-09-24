// src/components/ui/Carousel.tsx
"use client";

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

type CarouselProps = {
  children: React.ReactNode[];
};

export function Carousel({ children }: CarouselProps) {
  // align: 'center' هو مفتاح الحل هنا
  const [emblaRef] = useEmblaCarousel({
    align: 'center', // This will snap the slides to the center
    containScroll: 'trimSnaps',
    direction: 'rtl',
    loop: true, // Makes the carousel loop infinitely
  });

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex -ml-4">
        {children.map((child, index) => (
          // قمنا بتعديل العرض ليكون أفضل في المنتصف
          <div className="relative flex-grow-0 flex-shrink-0 w-4/5 pl-4" key={index}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}