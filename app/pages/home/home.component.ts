
import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CartService } from '../../services/cart.service';
import { Product, Category } from '../../../types';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  searchQuery = '';
  loading = true;
  selectedCategory: string | null = null;

  constructor(
    private dataService: DataService,
    public cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.dataService.getProducts().subscribe({
      next: (res) => {
        this.products = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('HomeComponent: Error loading products', err);
        this.loading = false;
      }
    });
    
    this.dataService.getCategories().subscribe({
      next: (res) => {
        this.categories = res;
      },
      error: (err) => console.error('HomeComponent: Error loading categories', err)
    });
  }

  get filteredProducts() {
    return this.products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory ? p.category === this.selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }

  selectCategory(categoryName: string) {
    if (this.selectedCategory === categoryName) {
      this.selectedCategory = null;
    } else {
      this.selectedCategory = categoryName;
    }
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  get cartCount() {
    return this.cartService.totalItems;
  }
}
