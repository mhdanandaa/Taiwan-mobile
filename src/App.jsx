import { useCallback, useReducer, useState } from 'react';
import {
  cartReducer,
} from './cart/cartReducer.js';
import CartDrawer from './components/CartDrawer.jsx';
import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';
import { submitOrder } from './data/products.js';
import { useProducts } from './hooks/useProducts.js';

export default function App() {
  const { products, status, retry } = useProducts();
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [cartOpen, setCartOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const closeCart = useCallback(() => setCartOpen(false), []);

  const addToCart = (product, quantity) => {
    dispatch({ type: 'add', product, quantity });
  };

  const checkout = async () => {
    setSubmitting(true);
    try {
      await submitOrder();
      dispatch({ type: 'clear' });
      setCartOpen(false);
      window.alert('結帳成功！感謝您的購買。');
    } catch {
      window.alert('結帳失敗，請稍後再試。');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="mx-auto max-w-6xl px-4 py-8">
        {status === 'loading' && <p className="py-16 text-center text-stone-400">載入中...</p>}

        {status === 'error' && (
          <div role="alert" className="py-16 text-center">
            <p>商品載入失敗。</p>
            <button type="button" onClick={retry} className="mt-3 rounded-lg bg-stone-800 px-4 py-2 text-white">
              重新載入
            </button>
          </div>
        )}

        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </ul>
      </main>

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={closeCart}
        onQuantityChange={(id, quantity) => dispatch({ type: 'setQuantity', id, quantity })}
        onRemove={(item) => dispatch({ type: 'remove', id: item.id })}
        onCheckout={checkout}
        submitting={submitting}
      />
    </div>
  );
}
