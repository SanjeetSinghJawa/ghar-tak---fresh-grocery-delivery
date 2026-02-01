
import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { IonicModule } from '@ionic/angular';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./app/pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'signup', loadComponent: () => import('./app/pages/signup/signup.component').then(m => m.SignupComponent) },
  { path: 'home', loadComponent: () => import('./app/pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'cart', loadComponent: () => import('./app/pages/cart/cart.component').then(m => m.CartComponent) },
  { path: 'account', loadComponent: () => import('./app/pages/account/account.component').then(m => m.AccountComponent) },
  { path: 'orders', loadComponent: () => import('./app/pages/orders/orders.component').then(m => m.OrdersComponent) }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
    importProvidersFrom(IonicModule.forRoot({
      mode: 'md' // Ensure consistent material design feel across platforms
    }))
  ]
}).catch(err => console.error(err));
