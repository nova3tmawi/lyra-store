// src/store/loyaltyStore.ts
import { create } from 'zustand';

const MOCK_USER_POINTS = 250; 
const POINTS_TO_ILS_RATE = 0.1;

export type Mission = {
    id: number;
    title: string;
    description: string;
    points: number;
    actionType: 'ADD_TO_WISHLIST' | 'SHARE_PRODUCT' | 'WRITE_REVIEW'; 
};

const allMissions: Mission[] = [
    { id: 1, title: "مهمة المستكشفة", description: "أضيفي 3 منتجات لقائمة مفضلتكِ", points: 15, actionType: 'ADD_TO_WISHLIST' },
    { id: 2, title: "مهمة الاجتماعية", description: "شاركي منتجًا واحدًا مع صديقة", points: 10, actionType: 'SHARE_PRODUCT' },
    { id: 3, title: "مهمة الخبيرة", description: "اكتبي أول مراجعة لكِ على منتج اشتريتيه", points: 25, actionType: 'WRITE_REVIEW' },
];

const MOCK_COMPLETED_MISSIONS = [2];

const DAILY_REWARDS = [5, 5, 5, 10, 10, 15, 25];

type DailyCheckinState = {
  lastCheckinDate: string | null;
  currentStreak: number;
};

const MOCK_DAILY_CHECKIN: DailyCheckinState = {
    lastCheckinDate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0],
    currentStreak: 3,
};

type LoyaltyState = {
  availablePoints: number;
  pointsToRedeem: number;
  pointsDiscount: number;
  dailyCheckin: DailyCheckinState;
  missions: Mission[];
  completedMissionIds: number[];
  setPointsToRedeem: (points: number) => void;
  applyPoints: () => void;
  removePoints: () => void;
  getPointsAsCurrency: (points: number) => number;
  getCurrencyAsPoints: (currency: number) => number; // <-- دالة جديدة
  claimDailyReward: () => void;
  canClaimReward: () => boolean;
  claimMissionReward: (missionId: number) => void;
};

export const useLoyaltyStore = create<LoyaltyState>((set, get) => ({
  availablePoints: MOCK_USER_POINTS,
  pointsToRedeem: 0,
  pointsDiscount: 0,
  dailyCheckin: MOCK_DAILY_CHECKIN,
  missions: allMissions,
  completedMissionIds: MOCK_COMPLETED_MISSIONS,
  
  getPointsAsCurrency: (points) => {
    return points * POINTS_TO_ILS_RATE;
  },
  
  // --- دالة جديدة لتحويل العملة إلى نقاط ---
  getCurrencyAsPoints: (currency) => {
    return Math.ceil(currency / POINTS_TO_ILS_RATE);
  },
  // --- نهاية الدالة الجديدة ---

  setPointsToRedeem: (points) => {
    const { availablePoints } = get();
    const validPoints = Math.max(0, Math.min(points, availablePoints));
    set({ pointsToRedeem: validPoints });
  },

  applyPoints: () => {
    const { pointsToRedeem, getPointsAsCurrency } = get();
    const discount = getPointsAsCurrency(pointsToRedeem);
    set({ pointsDiscount: discount });
  },
  
  removePoints: () => {
    set({ pointsToRedeem: 0, pointsDiscount: 0 });
  },
  
  canClaimReward: () => {
    const { lastCheckinDate } = get().dailyCheckin;
    const today = new Date().toISOString().split('T')[0];
    return lastCheckinDate !== today;
  },

  claimDailyReward: () => {
    const { canClaimReward } = get();
    if (!canClaimReward()) {
      return;
    }

    set(state => {
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      
      const lastCheckin = state.dailyCheckin.lastCheckinDate ? new Date(state.dailyCheckin.lastCheckinDate) : null;

      let newStreak = state.dailyCheckin.currentStreak;

      if (lastCheckin && lastCheckin.toDateString() === yesterday.toDateString()) {
        newStreak = (newStreak + 1) % 7;
      } else {
        newStreak = 1;
      }
      
      const rewardPoints = DAILY_REWARDS[newStreak - 1] || DAILY_REWARDS[0];

      return {
        availablePoints: state.availablePoints + rewardPoints,
        dailyCheckin: {
          lastCheckinDate: today.toISOString().split('T')[0],
          currentStreak: newStreak
        }
      };
    });
  },

  claimMissionReward: (missionId: number) => {
    set(state => {
      if (state.completedMissionIds.includes(missionId)) {
        return state;
      }
      
      const mission = state.missions.find(m => m.id === missionId);
      if (!mission) {
        return state;
      }

      return {
        availablePoints: state.availablePoints + mission.points,
        completedMissionIds: [...state.completedMissionIds, missionId]
      };
    });
  }
}));