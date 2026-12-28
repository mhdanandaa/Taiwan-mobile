import { create } from 'zustand';
import { cartReducer, MAX_QUANTITY } from '../cart/cartReducer.js';

// The reducer holds the pure cart rules; the store owns the state and exposes actions.
export const useCartStore = create((set, get) => {
  const dispatch = (action) => set((state) => ({ items: cartReducer(state.items, action) }));

  return {
    items: [],
    // Returns how many units were actually added, which is lower when the limit is hit.
    addItem: (product, quantity) => {
      const inCart = get().items.find((item) => item.id === product.id)?.quantity ?? 0;
      const added = Math.min(quantity, MAX_QUANTITY - inCart);
      if (added > 0) dispatch({ type: 'add', product, quantity: added });
      return added;
    },
    setQuantity: (id, quantity) => dispatch({ type: 'setQuantity', id, quantity }),
    removeItem: (id) => dispatch({ type: 'remove', id }),
    clearCart: () => dispatch({ type: 'clear' }),
  };
});
