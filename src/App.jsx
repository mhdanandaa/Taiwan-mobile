import { useCallback, useReducer, useState } from 'react';
import {
  cartReducer,
  getTotalPrice,
} from './cart/cartReducer.js';
import CartDrawer from './components/CartDrawer.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';
import { submitOrder } from './data/products.js';
import { formatPrice } from './format.js';
import { useProducts } from './hooks/useProducts.js';

export default function App() {
  const { products, status, retry } = useProducts();
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [cartOpen, setCartOpen] = useState(false);
  // null | { type: 'checkout' } | { type: 'remove', item }
  const [dialog, setDialog] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeDialog = () => setDialog(null);

  const addToCart = (product, quantity) => {
    dispatch({ type: 'add', product, quantity });
  };

  const confirmRemove = () => {
    dispatch({ type: 'remove', id: dialog.item.id });
    closeDialog();
  };

  const confirmCheckout = async () => {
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
      closeDialog();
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
        onRemove={(item) => setDialog({ type: 'remove', item })}
        onCheckout={() => setDialog({ type: 'checkout' })}
      />

      {dialog?.type === 'remove' && (
        <ConfirmDialog title="移除商品" confirmLabel="確認移除" onConfirm={confirmRemove} onCancel={closeDialog}>
          確定要將「{dialog.item.name}」從購物車移除嗎？
        </ConfirmDialog>
      )}

      {dialog?.type === 'checkout' && (
        <ConfirmDialog
          title="確認結帳"
          confirmLabel="確認結帳"
          busy={submitting}
          onConfirm={confirmCheckout}
          onCancel={closeDialog}
        >
          <ul className="max-h-48 space-y-1 overflow-y-auto">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between gap-3">
                <span>{item.name} × {item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t border-stone-200 pt-3 text-base font-bold text-stone-800">
            <span>總計</span>
            <span>{formatPrice(getTotalPrice(cart))}</span>
          </p>
        </ConfirmDialog>
      )}
    </div>
  );
}
