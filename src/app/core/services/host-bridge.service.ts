import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { HostUser, SavingsTransaction, RewardTier } from '../models/burger-saver.models';

@Injectable({
    providedIn: 'root'
})
export class HostBridgeService {

    private mockUser: HostUser = {
        id: 'user_123',
        name: 'Alex BurgerLover',
        primaryPaymentMethod: 'Visa Ending in 4242',
        avatarUrl: 'https://ui-avatars.com/api/?name=Alex+B&background=random'
    };

    private mockTransactions: SavingsTransaction[] = [
        {
            id: 'tx_1',
            amount: 50,
            timestamp: new Date(Date.now() - 86400000 * 2), // 2 days ago
            ingredientType: 'bun-bottom',
            earnedPoints: 50
        },
        {
            id: 'tx_2',
            amount: 20,
            timestamp: new Date(Date.now() - 86400000), // 1 day ago
            ingredientType: 'lettuce',
            earnedPoints: 20
        }
    ];

    constructor() { }

    /**
     * Simulates fetching user info from the host app
     */
    getUserInfo(): Observable<HostUser> {
        return of(this.mockUser).pipe(delay(800)); // Simulate network latency
    }

    /**
     * Simulates a payment/transfer to the savings pot
     */
    initiatePayment(amount: number): Promise<boolean> {
        return new Promise((resolve, reject) => {
            console.log(`[HostBridge] Initiating payment of $${amount}...`);

            setTimeout(() => {
                if (amount > 0) {
                    console.log('[HostBridge] Payment successful!');
                    resolve(true);
                } else {
                    console.error('[HostBridge] Payment failed: Invalid amount');
                    resolve(false); // Or reject based on error handling policy
                }
            }, 1500); // Simulate processing time
        });
    }

    /**
     * Simulates syncing the latest savings ledger
     */
    syncData(): Observable<{ balance: number; points: number; transactions: SavingsTransaction[] }> {
        const totalBalance = this.mockTransactions.reduce((acc, curr) => acc + curr.amount, 0);
        const totalPoints = this.mockTransactions.reduce((acc, curr) => acc + curr.earnedPoints, 0);

        return of({
            balance: totalBalance,
            points: totalPoints,
            transactions: [...this.mockTransactions]
        }).pipe(delay(1000));
    }

    // Helper to add mock transaction locally for demo purposes
    addMockTransaction(amount: number): SavingsTransaction {
        const types: SavingsTransaction['ingredientType'][] = ['meat', 'cheese', 'lettuce', 'tomato'];
        const randomType = types[Math.floor(Math.random() * types.length)];

        // Logic: First 50 is bun-bottom. 
        // This is simple mock logic, the store will handle the real visualization logic

        const newTx: SavingsTransaction = {
            id: `tx_${Date.now()}`,
            amount: amount,
            timestamp: new Date(),
            ingredientType: amount >= 50 ? 'meat' : randomType,
            earnedPoints: Math.floor(amount)
        };

        this.mockTransactions.push(newTx);
        return newTx;
    }
}
