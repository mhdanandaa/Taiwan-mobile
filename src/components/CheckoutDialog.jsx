import { useState } from 'react';
import { submitOrder } from '../data/products.js';
import { formatPrice } from '../format.js';
import { useCart } from '../hooks/useCart.js';
import ConfirmDialog from './ConfirmDialog.jsx';

export default function CheckoutDialog({ onSuccess, onError, onClose }) {
  const { items, totalQuantity, totalPrice, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);

  const confirm = async () => {
    setSubmitting(true);
    try {
      await submitOrder();
      clearCart();
      onSuccess();
    } catch {
      onError();
    } finally {
      onClose();
    }
  };

  return (
    <ConfirmDialog
      title="確認結帳"
      confirmLabel="確認結帳"
      busy={submitting}
      onConfirm={confirm}
      onCancel={onClose}
    >
      <ul className="max-h-48 space-y-1 overflow-y-auto">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-3">
            <span>{item.name} × {item.quantity}</span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex justify-between border-t border-stone-200 pt-3 text-base font-bold text-stone-800">
        <span>共 {totalQuantity} 件</span>
        <span>{formatPrice(totalPrice)}</span>
      </p>
    </ConfirmDialog>
  );
}
