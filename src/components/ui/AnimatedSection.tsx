// src/components/ui/AnimatedSection.tsx
"use client";

import { motion } from 'framer-motion';

const AnimatedSection = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }} // يبدأ شفافًا ومتحركًا للأسفل
      whileInView={{ opacity: 1, y: 0 }} // يصبح ظاهرًا وفي مكانه عند ظهوره في الشاشة
      viewport={{ once: true }} // تعمل الحركة مرة واحدة فقط
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
};

export default AnimatedSection;