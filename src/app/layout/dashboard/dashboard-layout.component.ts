import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SaverStore } from '../../core/store/saver.store';
import { BurgerStackComponent } from '../../features/burger-stack/burger-stack.component';
import { RewardsWalletComponent } from '../../features/rewards-wallet/rewards-wallet.component';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-dashboard-layout',
    standalone: true,
    imports: [CommonModule, FormsModule, BurgerStackComponent, RewardsWalletComponent],
    template: `
    <div class="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl relative">
      
      <!-- Header -->
      <header class="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 z-20 shrink-0">
        <button class="w-8 h-8 flex items-center justify-center text-slate-400 hover:bg-slate-50 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        
        <div class="flex flex-col items-center">
            <h1 class="text-sm font-bold text-slate-800 tracking-tight">BURGER SAVER</h1>
            <div class="flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                <span>🍔</span> {{ store.burgerPoints() }} BP
            </div>
        </div>

        <div class="w-8 h-8 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
             <img *ngIf="store.user()?.avatarUrl; else noAvatar" [src]="store.user()?.avatarUrl" class="w-full h-full object-cover">
             <ng-template #noAvatar><div class="w-full h-full bg-slate-300"></div></ng-template>
        </div>
      </header>

      <!-- Main Content Area -->
      <main class="flex-1 relative overflow-hidden scroll-smooth">
         
         <!-- View Switcher (Tabs) -->
         <div class="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-white/80 backdrop-blur rounded-full p-1 border border-slate-200 shadow-sm flex gap-1">
            <button 
                (click)="activeTab.set('stack')"
                [class.bg-slate-800]="activeTab() === 'stack'"
                [class.text-white]="activeTab() === 'stack'"
                [class.text-slate-500]="activeTab() !== 'stack'"
                class="px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300">
                Stack
            </button>
            <button 
                (click)="activeTab.set('wallet')"
                [class.bg-slate-800]="activeTab() === 'wallet'"
                [class.text-white]="activeTab() === 'wallet'"
                [class.text-slate-500]="activeTab() !== 'wallet'"
                class="px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300">
                Wallet
            </button>
         </div>

         <!-- Content Views -->
         <div class="w-full h-full">
            @if (activeTab() === 'stack') {
                <app-burger-stack class="w-full h-full block"/>
            } @else {
                <app-rewards-wallet class="w-full h-full block"/>
            }
         </div>

      </main>

      <!-- Footer / Quick Save -->
      <footer class="bg-white border-t border-slate-100 p-4 pb-6 z-30 shrink-0">
        <div class="flex items-center gap-3">
            <div class="relative flex-1">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                <input 
                    type="number" 
                    [(ngModel)]="saveAmount" 
                    placeholder="0"
                    class="w-full pl-7 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-lg font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                >
            </div>
            
            <button 
                (click)="onAddMoney()" 
                [disabled]="store.isLoading() || !saveAmount || saveAmount <= 0"
                class="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all flex items-center gap-2 shadow-lg shadow-slate-200">
                
                @if (store.isLoading()) {
                    <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                } @else {
                    <span>Save</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                }
            </button>
        </div>
        <p class="text-[10px] text-center text-slate-400 mt-2">Current Balance: \${{ store.currentBalance() }}</p>
      </footer>

    </div>
  `
})
export class DashboardLayoutComponent {
    store = inject(SaverStore);
    activeTab = signal<'stack' | 'wallet'>('stack');
    saveAmount: number | null = null;

    constructor() {
        this.store.loadUserData();
        this.store.syncTransactions();
    }

    onAddMoney() {
        if (this.saveAmount && this.saveAmount > 0) {
            this.store.addMoney(Number(this.saveAmount));
            this.saveAmount = null; // Reset input
        }
    }
}
