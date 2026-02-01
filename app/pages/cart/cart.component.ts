
import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  constructor(public cartService: CartService, private router: Router) {}

  goBack() {
    this.router.navigate(['/home']);
  }

  get items() {
    return this.cartService.cartItems$;
  }
}
