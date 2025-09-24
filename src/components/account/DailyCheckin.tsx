// src/components/account/DailyCheckin.tsx
"use client";

import { useLoyaltyStore } from "@/store/loyaltyStore";
import toast from "react-hot-toast";

const daysOfWeek = ["ح", "ن", "ث", "ر", "خ", "ج", "س"]; // الأحد، الاثنين...
const rewards = [5, 5, 5, 10, 10, 15, 25];

export default function DailyCheckin() {
  const { dailyCheckin, canClaimReward, claimDailyReward } = useLoyaltyStore();
  const { currentStreak } = dailyCheckin;
  
  const todayIndex = new Date().getDay(); // 0 = Sunday, 1 = Monday...

  const handleClaim = () => {
    if (canClaimReward()) {
        const pointsToEarn = rewards[currentStreak]; // النقاط التي سيكسبها اليوم
        claimDailyReward();
        toast.success(`🎉 رائع! لقد حصلتِ على ${pointsToEarn} نقطة!`);
    } else {
        toast.error("لقد قمتِ بالمطالبة بمكافأتكِ لهذا اليوم بالفعل.");
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg text-center">
      <h2 className="text-xl font-bold text-white mb-2">تسجيل الدخول اليومي</h2>
      <p className="text-gray-400 mb-6">سجلي دخولكِ كل يوم لكسب المزيد من النقاط!</p>
      
      <div className="flex justify-center items-end gap-2 md:gap-3 mb-6">
        {daysOfWeek.map((day, index) => {
          const isClaimed = index < currentStreak;
          const isToday = index === currentStreak && canClaimReward();

          return (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex flex-col items-center justify-center border-2
                  ${isClaimed ? 'bg-[var(--primary)] border-[var(--primary)]' : 'bg-gray-700 border-gray-600'}
                  ${isToday ? 'border-yellow-400 animate-pulse' : ''}
                `}
              >
                <span className="font-bold text-white text-sm">{day}</span>
              </div>
              <span className="text-xs text-yellow-400 font-bold mt-2">+{rewards[index]}</span>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleClaim}
        disabled={!canClaimReward()}
        className="w-full bg-white text-gray-900 font-bold py-3 rounded-md transition-all
         disabled:bg-gray-500 disabled:text-gray-300 disabled:cursor-not-allowed
         hover:enabled:bg-[var(--accent)] hover:enabled:text-gray-900"
      >
        {canClaimReward() ? 'طالبي بمكافأة اليوم!' : 'عودي غدًا!'}
      </button>
    </div>
  );
}