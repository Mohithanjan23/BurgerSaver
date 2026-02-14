import { Injectable, computed, inject, signal } from '@angular/core';
import { HostBridgeService } from '../services/host-bridge.service';
import { AppState, HostUser, RewardTier, SavingsTransaction, BurgerLayer } from '../models/burger-saver.models';

@Injectable({
    providedIn: 'root'
})
export class SaverStore {
    private bridge = inject(HostBridgeService);

    // State Signals
    user = signal<HostUser | null>(null);
    currentBalance = signal<number>(0);
    burgerPoints = signal<number>(0);
    transactions = signal<SavingsTransaction[]>([]);
    rewards = signal<RewardTier[]>([
        {
            id: 'r1',
            threshold: 100,
            partnerName: 'McDowell\'s',
            offerTitle: 'Free Large Fries',
            couponCode: 'FRIES-4-LIFE',
            logoUrl: 'assets/fries.png', // Placeholder
            status: 'locked',
            progress: 0
        },
        {
            id: 'r2',
            threshold: 250,
            partnerName: 'King Burger',
            offerTitle: 'BOGO Whopper',
            couponCode: 'KING-BOGO',
            logoUrl: 'assets/burger.png', // Placeholder
            status: 'locked',
            progress: 0
        },
        {
            id: 'r3',
            threshold: 500,
            partnerName: 'Shake Shack',
            offerTitle: '$10 Gift Card',
            couponCode: 'SHAKE-IT-UP',
            logoUrl: 'assets/shake.png', // Placeholder
            status: 'locked',
            progress: 0
        }
    ]);
    isLoading = signal<boolean>(false);
    error = signal<string | null>(null);

    // Computed Signals
    burgerLayers = computed(() => {
        // Logic to convert transactions/balance into visual layers
        const currentTx = this.transactions();
        const balance = this.currentBalance();

        const layers: BurgerLayer[] = [];
        let layerCount = 0;

        // Sort transactions by date
        const sortedTx = [...currentTx].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

        sortedTx.forEach(tx => {
            layers.push({
                id: `layer_${tx.id}`,
                type: tx.ingredientType,
                amount: tx.amount,
                offsetY: layerCount * 12, // 12px stack height
                zIndex: 10 + layerCount,
                transactionId: tx.id
            });
            layerCount++;
        });

        // Add top bun if user has > $500 (Master Burger)
        if (balance >= 500) {
            layers.push({
                id: 'layer_top_bun',
                type: 'bun-top',
                amount: 0,
                offsetY: layerCount * 12,
                zIndex: 10 + layerCount,
                transactionId: 'system_top'
            });
        }

        return layers;
    });

    rewardsProgress = computed(() => {
        const bal = this.currentBalance();
        return this.rewards().map(reward => {
            const progress = Math.min(100, (bal / reward.threshold) * 100);
            let status = reward.status;
            if (status === 'locked' && progress >= 100) {
                status = 'unlocked';
            }
            return { ...reward, progress, status };
        });
    });

    // Methods
    loadUserData() {
        this.isLoading.set(true);
        this.bridge.getUserInfo().subscribe({
            next: (user) => {
                this.user.set(user);
                this.isLoading.set(false);
            },
            error: (err) => {
                this.error.set('Failed to load user');
                this.isLoading.set(false);
            }
        });
    }

    syncTransactions() {
        this.isLoading.set(true);
        this.bridge.syncData().subscribe({
            next: (data) => {
                this.currentBalance.set(data.balance);
                this.burgerPoints.set(data.points);
                this.transactions.set(data.transactions);
                this.isLoading.set(false);
            },
            error: (err) => {
                this.error.set('Failed to sync data');
                this.isLoading.set(false);
            }
        });
    }

    async addMoney(amount: number) {
        this.isLoading.set(true);
        try {
            const success = await this.bridge.initiatePayment(amount);
            if (success) {
                // Optimistic update using mock helper
                const newTx = this.bridge.addMockTransaction(amount);

                this.currentBalance.update(bal => bal + amount);
                this.burgerPoints.update(pts => pts + (newTx.earnedPoints || 0));
                this.transactions.update(txs => [...txs, newTx]);
                this.isLoading.set(false);
            } else {
                this.isLoading.set(false);
                this.error.set('Payment failed');
            }
        } catch (e) {
            this.isLoading.set(false);
            this.error.set('System error');
        }
    }
}
