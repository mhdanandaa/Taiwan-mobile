export const MAX_QUANTITY = 99;

export const clampQuantity = (value) => Math.min(Math.max(Math.trunc(value), 1), MAX_QUANTITY);

export function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const { product, quantity } = action;
      if (!items.some((item) => item.id === product.id)) {
        return [...items, { ...product, quantity: clampQuantity(quantity) }];
      }
      return items.map((item) =>
        item.id === product.id
          ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
          : item,
      );
    }
    case 'setQuantity':
      return items.map((item) =>
        item.id === action.id ? { ...item, quantity: clampQuantity(action.quantity) } : item,
      );
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'clear':
      return [];
    default:
      return items;
  }
}

export const getTotalQuantity = (items) => items.reduce((sum, item) => sum + item.quantity, 0);

export const getTotalPrice = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);
