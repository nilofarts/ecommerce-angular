import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product.model';

export const addToCart = createAction('[Cart] Add', props<{ product: Product }>());
export const removeFromCart = createAction('[Cart] Remove', props<{ productId: number }>());
export const updateQuantity = createAction('[Cart] Update Quantity', props<{ productId: number; quantity: number }>());
export const clearCart = createAction('[Cart] Clear');

