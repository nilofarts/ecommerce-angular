import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/products';
  
  private productsSignal = signal<Product[]>([]);
  products = this.productsSignal.asReadonly();
  
  categories = computed(() => 
    [...new Set(this.productsSignal().map(p => p.category))]
  );

  constructor() {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.http.get<Product[]>(this.apiUrl).subscribe({
      next: (products) => this.productsSignal.set(products),
      error: (err) => {
        console.error('Error loading products from API, using mock data:', err);
        this.loadMockProducts();
      }
    });
  }

  private loadMockProducts(): void {
    const mockProducts: Product[] = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `Product ${i + 1}`,
      price: Math.floor(Math.random() * 500) + 10,
      description: `Description for product ${i + 1}`,
      image: `https://picsum.photos/200/200?random=${i + 1}`,
      category: ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'][i % 5]
    }));
    this.productsSignal.set(mockProducts);
  }

  getProductById(id: number): Observable<Product | undefined> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      map(p => p || undefined)
    );
  }

  getProductsByCategory(category: string): Product[] {
    return this.productsSignal().filter(p => p.category === category);
  }
}

