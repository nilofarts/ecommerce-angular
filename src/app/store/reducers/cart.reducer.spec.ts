import { cartReducer, initialState } from './cart.reducer';
import * as CartActions from '../actions/cart.actions';
import { Product } from '../../models/product.model';

describe('CartReducer', () => {
  const product: Product = {
    id: 1,
    name: 'Test',
    price: 10,
    description: 'Test',
    image: 'test.jpg',
    category: 'Test'
  };

  it('should return initial state', () => {
    expect(cartReducer(undefined, { type: 'Unknown' })).toEqual(initialState);
  });

  it('should add product to cart', () => {
    const action = CartActions.addToCart({ product });
    const state = cartReducer(initialState, action);
    expect(state.items.length).toBe(1);
    expect(state.items[0].product.id).toBe(1);
    expect(state.total).toBe(10);
  });

  it('should remove product from cart', () => {
    const addAction = CartActions.addToCart({ product });
    const state1 = cartReducer(initialState, addAction);
    const removeAction = CartActions.removeFromCart({ productId: 1 });
    const state2 = cartReducer(state1, removeAction);
    expect(state2.items.length).toBe(0);
    expect(state2.total).toBe(0);
  });

  it('should clear cart', () => {
    const addAction = CartActions.addToCart({ product });
    const state1 = cartReducer(initialState, addAction);
    const clearAction = CartActions.clearCart();
    const state2 = cartReducer(state1, clearAction);
    expect(state2).toEqual(initialState);
  });
});

