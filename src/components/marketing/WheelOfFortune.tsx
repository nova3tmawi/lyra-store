// src/components/marketing/WheelOfFortune.tsx
"use client";

import { useState } from "react";
import Modal from "../ui/Modal";
import toast from "react-hot-toast";

type WheelOfFortuneProps = {
  isOpen: boolean;
  onClose: () => void;
};

// قائمة الجوائز المحتملة مع ألوان لكل قسم
const prizes = [
  { text: "خصم 10%", color: "#FFC0CB", message: "مبروك! لقد ربحتِ خصم 10%", coupon: "LUCKY10" },
  { text: "لا حظ لكِ", color: "#F0F0F0", message: "حظًا أفضل في المرة القادمة!", coupon: null },
  { text: "خصم 25 شيكل", color: "#FDE2EE", message: "حظكِ رائع! خصم 25 شيكل", coupon: "WINNER25" },
  { text: "شحن مجاني", color: "#FFC0CB", message: "رائع! حصلتِ على شحن مجاني", coupon: "FREEBIE" },
  { text: "خصم 15%", color: "#FDE2EE", message: "ممتاز! خصم 15% بانتظارك", coupon: "SPIN15" },
  { text: "لا حظ لكِ", color: "#F0F0F0", message: "حاولي مرة أخرى قريبًا!", coupon: null },
];

const segmentAngle = 360 / prizes.length;

export default function WheelOfFortune({ isOpen, onClose }: WheelOfFortuneProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [email, setEmail] = useState('');
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (!email || !email.includes('@')) {
      toast.error("الرجاء إدخال بريد إلكتروني صالح.");
      return;
    }

    setIsSpinning(true);
    const winningSegmentIndex = Math.floor(Math.random() * prizes.length);
    const prize = prizes[winningSegmentIndex];
    
    // حساب زاوية التوقف النهائية + إضافة دورات عشوائية لمزيد من الإثارة
    const randomSpins = 3 + Math.floor(Math.random() * 3); // 3 to 5 full spins
    const finalAngle = (randomSpins * 360) + (winningSegmentIndex * -segmentAngle) - (segmentAngle / 2);

    setRotation(finalAngle);

    setTimeout(() => {
      setIsSpinning(false);
      toast.success(prize.message, { duration: 4000 });
      setTimeout(() => onClose(), 1500);
    }, 4000); // مدة الدوران 4 ثوانٍ
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full text-center text-gray-800">
        <h2 className="text-3xl font-bold text-[var(--primary)] mb-2">جرّبي حظكِ!</h2>
        <p className="text-gray-600 mb-6">أدخلي بريدك الإلكتروني لتدوير العجلة وربح هدية مميزة!</p>
        
        {/* The SVG Wheel */}
        <div className="relative w-80 h-80 mx-auto my-4">
          <div 
            className="absolute w-full h-full transition-transform duration-[4000ms] ease-out"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {prizes.map((prize, index) => {
                const angle = segmentAngle * index;
                const startX = 50 + 50 * Math.cos(Math.PI / 180 * (angle - 90));
                const startY = 50 + 50 * Math.sin(Math.PI / 180 * (angle - 90));
                const endX = 50 + 50 * Math.cos(Math.PI / 180 * (angle + segmentAngle - 90));
                const endY = 50 + 50 * Math.sin(Math.PI / 180 * (angle + segmentAngle - 90));
                
                // Calculate position for the text
                const textAngle = angle + segmentAngle / 2;
                const textX = 50 + 35 * Math.cos(Math.PI / 180 * (textAngle - 90));
                const textY = 50 + 35 * Math.sin(Math.PI / 180 * (textAngle - 90));

                return (
                  <g key={index}>
                    <path d={`M50,50 L${startX},${startY} A50,50 0 0,1 ${endX},${endY} z`} fill={prize.color} />
                    <text x={textX} y={textY} transform={`rotate(${textAngle}, ${textX}, ${textY})`} fill="#333" fontSize="5" textAnchor="middle" dominantBaseline="middle">
                      {prize.text}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          {/* Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-0 h-0 
            border-x-8 border-x-transparent 
            border-t-[16px] border-t-red-500 z-10"></div>
        </div>

        <div className="space-y-4">
          <input 
            type="email"
            placeholder="بريدك الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md"
            disabled={isSpinning}
          />
          <button
            type="button"
            onClick={handleSpin}
            disabled={isSpinning}
            className="w-full py-3 bg-gray-900 text-white font-bold rounded-md hover:bg-[var(--primary)] transition-colors disabled:bg-gray-400"
          >
            {isSpinning ? '...حظًا موفقًا' : 'دوّر العجلة!'}
          </button>
        </div>
        {!isSpinning && (
            <button onClick={onClose} className="text-sm text-gray-400 mt-4 hover:underline">
                لا، شكرًا
            </button>
        )}
      </div>
    </Modal>
  );
}