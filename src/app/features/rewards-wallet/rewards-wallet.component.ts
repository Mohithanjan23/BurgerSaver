import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SaverStore } from '../../core/store/saver.store';

@Component({
  selector: 'app-rewards-wallet',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-full bg-slate-50 p-4 overflow-y-auto no-scrollbar pb-20">
      <h2 class="text-xl font-bold text-slate-800 mb-4 px-1">My Vouchers</h2>
      
      <div class="space-y-4">
        @for (reward of store.rewards(); track reward.id) {
          <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-4 relative overflow-hidden group hover:shadow-md transition-shadow">
            
            <!-- Progress Bar Background (if locked) -->
            <div *ngIf="reward.status === 'locked'" 
                 class="absolute bottom-0 left-0 h-1 bg-amber-100 w-full">
              <div class="h-full bg-amber-500 transition-all duration-1000" [style.width.%]="reward.progress"></div>
            </div>

            <div class="flex items-center gap-4 relative z-10">
              <!-- Icon/Logo -->
              <div class="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-2xl border border-orange-100 shadow-inner">
                🍔
              </div>

              <!-- Content -->
              <div class="flex-1">
                <p class="text-xs font-bold text-amber-600 uppercase tracking-wide">{{ reward.partnerName }}</p>
                <h3 class="font-bold text-slate-800">{{ reward.offerTitle }}</h3>
                
                @if (reward.status === 'locked') {
                    <p class="text-xs text-slate-400 mt-1">
                        Save <span class="font-semibold text-slate-600">\${{ reward.threshold - store.currentBalance() }}</span> more to unlock
                    </p>
                } @else if (reward.status === 'unlocked') {
                    <div class="mt-2 flex items-center gap-2">
                        <span class="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-mono border border-green-200 border-dashed">{{ reward.couponCode }}</span>
                        <button class="text-xs bg-slate-800 text-white px-3 py-1 rounded-full shadow hover:bg-slate-700 active:scale-95 transition-transform">Redeem</button>
                    </div>
                }
              </div>

              <!-- Status Icon -->
              <div class="text-xl">
                 @if (reward.status === 'locked') {
                    <span class="text-slate-300">🔒</span>
                 } @else {
                    <span class="text-green-500 animate-bounce">🔓</span>
                 }
              </div>
            </div>

            <!-- Overlay for completed/unlocked glow -->
            <div *ngIf="reward.status === 'unlocked'" class="absolute inset-0 bg-yellow-500/5 pointer-events-none"></div>

          </div>
        }
      </div>

      <!-- Empty State for redeemed (mock) -->
      <div class="mt-8 text-center p-6 border-2 border-dashed border-slate-200 rounded-xl">
        <p class="text-slate-400 text-sm">Past rewards will appear here.</p>
      </div>
    </div>
  `
})
export class RewardsWalletComponent {
  store = inject(SaverStore);
}

