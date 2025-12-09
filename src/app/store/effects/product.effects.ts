import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, map, tap } from 'rxjs/operators';
import * as ProductActions from '../actions/product.actions';

/**
 * OLD RXJS APPROACH (Commented - Previously used directly in HeaderComponent)
 * 
 * // In HeaderComponent:
 * private searchSubject = new Subject<string>();
 * 
 * constructor() {
 *   this.searchSubject.pipe(
 *     debounceTime(300),
 *     distinctUntilChanged()
 *   ).subscribe(searchTerm => {
 *     const queryParams: any = { ...this.router.parseUrl(this.router.url).queryParams };
 *     if (searchTerm && searchTerm.trim()) {
 *       queryParams['search'] = searchTerm.trim();
 *     } else {
 *       delete queryParams['search'];
 *     }
 *     this.router.navigate(['/'], { queryParams });
 *   });
 * }
 * 
 * onSearchInput(event: Event): void {
 *   const value = (event.target as HTMLInputElement).value;
 *   this.inputValue.set(value);
 *   this.searchSubject.next(value); // Direct RxJS Subject usage
 * }
 * 
 * PROBLEMS WITH OLD APPROACH:
 * - Business logic mixed with component
 * - Hard to test
 * - No centralized state management
 * - Difficult to track/search actions
 * 
 * NEW APPROACH: Using NGRX Effects
 * - Centralized side effects
 * - Testable
 * - Trackable via Redux DevTools
 * - Reusable across components
 */

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private router = inject(Router);

  // Effect to handle search with debounce
  searchProducts$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(ProductActions.searchProducts),
        debounceTime(300),
        distinctUntilChanged((prev, curr) => prev.searchTerm === curr.searchTerm),
        tap(({ searchTerm }) => {
          const currentUrl = this.router.parseUrl(this.router.url);
          const queryParams: any = { ...currentUrl.queryParams };
          
          if (searchTerm && searchTerm.trim()) {
            queryParams['search'] = searchTerm.trim();
          } else {
            delete queryParams['search'];
          }
          
          this.router.navigate(['/'], { queryParams });
        })
      ),
    { dispatch: false }
  );

  // Effect to handle category filter
  filterByCategory$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(ProductActions.filterByCategory),
        tap(({ category }) => {
          const currentUrl = this.router.parseUrl(this.router.url);
          const queryParams: any = { ...currentUrl.queryParams };
          
          if (category) {
            queryParams['category'] = category;
          } else {
            delete queryParams['category'];
          }
          
          this.router.navigate(['/'], { queryParams });
        })
      ),
    { dispatch: false }
  );

  // Effect to load products from API
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      debounceTime(100),
      map(() => {
        // In a real app, this would call a service
        return ProductActions.loadProductsSuccess({ products: [] });
      })
    )
  );
}

