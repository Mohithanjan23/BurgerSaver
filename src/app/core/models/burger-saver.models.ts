export interface HostUser {
    id: string;
    name: string;
    primaryPaymentMethod: string;
    avatarUrl?: string;
}

export interface SavingsTransaction {
    id: string;
    amount: number;
    timestamp: Date;
    ingredientType: 'bun-bottom' | 'meat' | 'cheese' | 'lettuce' | 'tomato' | 'bun-top';
    earnedPoints: number;
    description?: string;
}

export interface RewardTier {
    id: string;
    threshold: number; // Amount needed to unlock
    partnerName: string;
    offerTitle: string;
    couponCode: string;
    logoUrl: string;
    status: 'locked' | 'unlocked' | 'redeemed';
    progress: number; // 0 to 100 percentage
}

export interface BurgerLayer {
    id: string;
    type: SavingsTransaction['ingredientType'];
    amount: number; // The chunk value this layer represents
    offsetY: number; // For visual stacking
    zIndex: number;
    transactionId: string;
}

export interface AppState {
    user: HostUser | null;
    currentBalance: number;
    burgerPoints: number;
    transactions: SavingsTransaction[];
    rewards: RewardTier[];
    isLoading: boolean;
    error: string | null;
}
