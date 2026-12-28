import { getTotalPrice, getTotalQuantity } from '../cart/cartReducer.js';
import { useCartStore } from '../store/cartStore.js';

// The single way components read and change the cart.
export function useCart() {
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  return {
    items,
    totalQuantity: getTotalQuantity(items),
    totalPrice: getTotalPrice(items),
    addItem,
    setQuantity,
    removeItem,
    clearCart,
  };
}
