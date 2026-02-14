import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SaverStore } from '../../core/store/saver.store';

@Component({
    selector: 'app-burger-stack',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="relative w-full h-full flex items-center justify-center bg-orange-50 overflow-hidden">
      <!-- Background / Table -->
      <div class="absolute bottom-0 w-full h-32 bg-amber-100 border-t-4 border-amber-200"></div>

      <!-- The Stack Container -->
      <div class="relative w-64 h-[500px] flex flex-col-reverse items-center justify-start pb-10 transition-all duration-500 ease-in-out">
        
        <!-- Empty State -->
        <div *ngIf="store.burgerLayers().length === 0" class="text-center text-amber-800 opacity-60 mb-4 animate-pulse">
            <p>Start saving to build<br>your burger!</p>
        </div>

        <!-- Layers -->
        @for (layer of store.burgerLayers(); track layer.id) {
            <div 
                class="absolute w-48 transition-all duration-500 ease-bounce"
                [style.bottom.px]="layer.offsetY"
                [style.z-index]="layer.zIndex"
                (click)="showDetails(layer)"
            >
                <!-- Render Layer based on Type -->
                <ng-container [ngSwitch]="layer.type">
                    
                    <!-- Bun Bottom -->
                    <div *ngSwitchCase="'bun-bottom'" class="h-12 bg-burger-bun rounded-b-xl border-b-4 border-orange-600 shadow-lg relative cursor-pointer transform hover:scale-105 transition-transform">
                         <div class="absolute top-1 left-2 w-full h-2 bg-orange-300 opacity-20 rounded-full"></div>
                    </div>

                    <!-- Meat -->
                    <div *ngSwitchCase="'meat'" class="h-10 bg-burger-meat rounded-xl border-l-4 border-r-4 border-red-900 shadow-xl mx-1 relative cursor-pointer transform hover:scale-105 transition-transform">
                        <div class="absolute top-1 left-2 w-8 h-1 bg-white opacity-10 rounded-full"></div>
                    </div>

                    <!-- Cheese -->
                    <div *ngSwitchCase="'cheese'" class="h-4 bg-burger-cheese -mx-2 rounded-sm shadow-md relative cursor-pointer transform hover:scale-105 transition-transform">
                         <div class="absolute -bottom-2 right-4 w-0 h-0 border-l-[10px] border-l-transparent border-t-[15px] border-t-burger-cheese border-r-[10px] border-r-transparent"></div>
                    </div>

                    <!-- Lettuce -->
                    <div *ngSwitchCase="'lettuce'" class="h-6 bg-burger-lettuce rounded-lg shadow-sm mx-1 wavy-edge relative cursor-pointer transform hover:scale-105 transition-transform"></div>

                    <!-- Tomato -->
                    <div *ngSwitchCase="'tomato'" class="h-5 bg-burger-tomato rounded-lg shadow-sm mx-3 border-2 border-red-600 relative cursor-pointer transform hover:scale-105 transition-transform"></div>

                    <!-- Bun Top -->
                    <div *ngSwitchCase="'bun-top'" class="h-14 bg-burger-bun rounded-t-full border-b-2 border-orange-700 shadow-xl relative cursor-pointer transform hover:scale-105 transition-transform -mb-2">
                        <!-- Sesame Seeds -->
                         <div class="absolute top-3 left-10 w-1 h-2 bg-yellow-100 rounded-full rotate-45 opacity-70"></div>
                         <div class="absolute top-5 right-12 w-1 h-2 bg-yellow-100 rounded-full -rotate-12 opacity-70"></div>
                         <div class="absolute top-2 right-20 w-1 h-2 bg-yellow-100 rounded-full rotate-12 opacity-70"></div>
                    </div>

                </ng-container>
            </div>
        }
      </div>

      <!-- Details Popover (Simple implementation) -->
      @if (selectedLayer) {
        <div class="absolute top-20 bg-white/95 backdrop-blur shadow-2xl rounded-xl p-4 border border-orange-100 text-sm max-w-[200px] animate-fade-in z-50">
            <h4 class="font-bold text-orange-900 uppercase text-xs mb-1">{{selectedLayer.type.replace('-', ' ')}}</h4>
            <p class="text-slate-600">Saved: <span class="font-mono font-bold text-slate-800">\${{selectedLayer.amount}}</span></p>
            <p class="text-xs text-slate-400 mt-1">ID: {{selectedLayer.transactionId.substring(0,6)}}...</p>
            <button (click)="selectedLayer = null" class="absolute -top-2 -right-2 bg-red-100 text-red-800 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-red-200">&times;</button>
        </div>
      }
    </div>
  `,
    styles: [`
    .wavy-edge {
        mask-image: linear-gradient(to bottom, transparent, black 10px), radial-gradient(circle at 10px 100%, black 10px, transparent 0) repeat-x;
    }
    .ease-bounce {
        transition-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
  `],

})
export class BurgerStackComponent {
    store = inject(SaverStore);
    selectedLayer: any = null;

    showDetails(layer: any) {
        this.selectedLayer = layer;
    }
}

