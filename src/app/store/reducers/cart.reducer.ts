import { createReducer, on } from '@ngrx/store';
import { CartItem } from '../../models/product.model';
import * as CartActions from '../actions/cart.actions';

export interface CartState {
  items: CartItem[];
  total: number;
}

export const initialState: CartState = {
  items: [],
  total: 0
};

const calculateTotal = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

export const cartReducer = createReducer(
  initialState,
  on(CartActions.addToCart, (state: CartState, { product }) => {
    const existingItem = state.items.find((item: CartItem) => item.product.id === product.id);
    const items = existingItem
      ? state.items.map((item: CartItem) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [...state.items, { product, quantity: 1 }];
    return { items, total: calculateTotal(items) };
  }),
  on(CartActions.removeFromCart, (state: CartState, { productId }) => {
    const items = state.items.filter((item: CartItem) => item.product.id !== productId);
    return { items, total: calculateTotal(items) };
  }),
  on(CartActions.updateQuantity, (state: CartState, { productId, quantity }) => {
    const items = quantity <= 0
      ? state.items.filter((item: CartItem) => item.product.id !== productId)
      : state.items.map((item: CartItem) =>
          item.product.id === productId ? { ...item, quantity } : item
        );
    return { items, total: calculateTotal(items) };
  }),
  on(CartActions.clearCart, () => initialState)
);

