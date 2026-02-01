
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product, Category } from '../../types';

// Import directly from the same folder
// @ts-ignore
import productsData from '../../data/products.json';
// @ts-ignore
import categoriesData from '../../data/categories.json';

@Injectable({ providedIn: 'root' })
export class DataService {
  getProducts(): Observable<Product[]> {
    return of(productsData as Product[]);
  }

  getCategories(): Observable<Category[]> {
    return of(categoriesData as Category[]);
  }
}
