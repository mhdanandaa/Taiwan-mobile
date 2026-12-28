import { useCallback, useState } from 'react';
import { MAX_QUANTITY } from './cart/cartReducer.js';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutDialog from './components/CheckoutDialog.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import Toasts from './components/Toasts.jsx';
import { useCart } from './hooks/useCart.js';
import { useToasts } from './hooks/useToasts.js';

export default function App() {
  const { addItem, removeItem } = useCart();
  const { toasts, notify, dismiss } = useToasts();
  const [query, setQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  // null | { type: 'checkout' } | { type: 'remove', item }
  const [dialog, setDialog] = useState(null);

  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeDialog = () => setDialog(null);

  const addToCart = (product, quantity) => {
    const added = addItem(product, quantity);
    if (added <= 0) {
      notify(`${product.name}已達數量上限（${MAX_QUANTITY}）`);
      return;
    }
    const limitNote = added < quantity ? `（已達數量上限 ${MAX_QUANTITY}）` : '';
    notify(`已將 ${product.name} × ${added} 加入購物車${limitNote}`);
  };

  const confirmRemove = () => {
    removeItem(dialog.item.id);
    notify(`已移除 ${dialog.item.name}`);
    closeDialog();
  };

  const handleOrderPlaced = () => {
    setCartOpen(false);
    notify('結帳成功！感謝您的購買。');
  };

  return (
    <div className="min-h-screen">
      {/* Keeps Tab focus inside the cart while it is open. */}
      <div inert={cartOpen}>
        <Header query={query} onQueryChange={setQuery} onOpenCart={() => setCartOpen(true)} />
        <main className="mx-auto max-w-6xl px-4 py-8">
          <ProductList query={query} onAdd={addToCart} />
        </main>
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={closeCart}
        onRemove={(item) => setDialog({ type: 'remove', item })}
        onCheckout={() => setDialog({ type: 'checkout' })}
      />

      {dialog?.type === 'remove' && (
        <ConfirmDialog title="移除商品" confirmLabel="確認移除" onConfirm={confirmRemove} onCancel={closeDialog}>
          確定要將「{dialog.item.name}」從購物車移除嗎？
        </ConfirmDialog>
      )}

      {dialog?.type === 'checkout' && (
        <CheckoutDialog
          onSuccess={handleOrderPlaced}
          onError={() => notify('結帳失敗，請稍後再試。')}
          onClose={closeDialog}
        />
      )}

      <Toasts toasts={toasts} raised={cartOpen} onDismiss={dismiss} />
    </div>
  );
}
