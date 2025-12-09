import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product.model';

// Search actions
export const searchProducts = createAction(
  '[Product] Search Products',
  props<{ searchTerm: string }>()
);

// Category filter actions
export const filterByCategory = createAction(
  '[Product] Filter By Category',
  props<{ category: string }>()
);

// Load products actions
export const loadProducts = createAction('[Product] Load Products');
export const loadProductsSuccess = createAction(
  '[Product] Load Products Success',
  props<{ products: Product[] }>()
);
export const loadProductsFailure = createAction(
  '[Product] Load Products Failure',
  props<{ error: string }>()
);

