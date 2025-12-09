import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState } from '../reducers/cart.reducer';
import { CartItem } from '../../models/product.model';

export const selectCartState = createFeatureSelector<CartState>('cart');
export const selectCartItems = createSelector(selectCartState, (state: CartState) => state.items);
export const selectCartTotal = createSelector(selectCartState, (state: CartState) => state.total);
export const selectCartItemCount = createSelector(selectCartItems, (items: CartItem[]) =>
  items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0)
);

