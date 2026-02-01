
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [IonicModule, CommonModule],
  template: `
    <ion-content class="ion-padding">
      <div class="pt-12">
        <h1 class="text-2xl font-bold mb-8 text-gray-800">Account</h1>
        <div class="space-y-4">
          <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div class="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-gray-800">JD</div>
            <div>
              <p class="font-bold">John Doe</p>
              <p class="text-sm text-gray-500">john@example.com</p>
            </div>
          </div>
          <button 
            (click)="logout()"
            class="w-full py-4 text-red-500 font-bold bg-red-50 rounded-2xl"
          >
            Log Out
          </button>
        </div>
      </div>
    </ion-content>
  `
})
export class AccountComponent {
  constructor(private router: Router) {}
  logout() { this.router.navigate(['/login']); }
}
