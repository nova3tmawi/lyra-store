// src/components/account/MissionsCard.tsx
"use client";

import { useLoyaltyStore } from "@/store/loyaltyStore";
import toast from "react-hot-toast";

// أيقونة بسيطة
const CheckIcon = () => <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>;

export default function MissionsCard() {
  const { missions, completedMissionIds, claimMissionReward } = useLoyaltyStore();

  const handleClaim = (missionId: number) => {
    // في التطبيق الحقيقي، سيتحقق الـ Backend أولاً من إكمال المهمة
    // حاليًا، سنقوم بمحاكاة النجاح مباشرة
    const mission = missions.find(m => m.id === missionId);
    if (mission) {
      claimMissionReward(missionId);
      toast.success(`✅ مهمة مكتملة! +${mission.points} نقطة`);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold text-white mb-4">🌟 مهمات LYRA</h2>
      <div className="space-y-4">
        {missions.map(mission => {
          const isCompleted = completedMissionIds.includes(mission.id);
          
          return (
            <div key={mission.id} className={`flex items-center justify-between p-4 rounded-md ${isCompleted ? 'bg-gray-900/50' : 'bg-gray-700'}`}>
              <div>
                <h3 className={`font-bold ${isCompleted ? 'text-gray-500' : 'text-white'}`}>{mission.title}</h3>
                <p className={`text-sm ${isCompleted ? 'text-gray-600' : 'text-gray-400'}`}>{mission.description}</p>
                {!isCompleted && <p className="text-xs font-bold text-yellow-400 mt-1">+ {mission.points} نقطة</p>}
              </div>
              {isCompleted ? (
                <CheckIcon />
              ) : (
                <button 
                  onClick={() => handleClaim(mission.id)}
                  className="bg-[var(--primary)] text-white font-bold text-sm py-2 px-4 rounded-md hover:opacity-90 transition-opacity"
                >
                  إنجاز
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}