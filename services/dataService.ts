
import { Product, Category } from '../types';

/**
 * Simulating HttpClient behavior to load data from JSON files.
 * In a real production environment, this would use fetch or axios 
 * to hit static assets or API endpoints.
 */
export const dataService = {
  getProducts: async (): Promise<Product[]> => {
    try {
      // In this environment we serve files directly. 
      // We manually construct the response to mimic an HTTP call.
      const response = await fetch('./data/products.json');
      if (!response.ok) throw new Error('Failed to load products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  getCategories: async (): Promise<Category[]> => {
    try {
      const response = await fetch('./data/categories.json');
      if (!response.ok) throw new Error('Failed to load categories');
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  }
};
