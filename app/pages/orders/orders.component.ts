
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [IonicModule],
  template: `
    <ion-content class="ion-padding">
      <div class="pt-12">
        <h1 class="text-2xl font-bold mb-4 text-gray-800">Your Orders</h1>
        <div class="flex flex-col items-center justify-center h-64 text-gray-400">
          <i class="fa-solid fa-box-open text-5xl mb-4"></i>
          <p class="font-medium">No orders yet</p>
        </div>
      </div>
    </ion-content>
  `
})
export class OrdersComponent {}
