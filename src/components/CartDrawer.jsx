import { useEffect, useRef } from 'react';
import { getTotalPrice, getTotalQuantity } from '../cart/cartReducer.js';
import { formatPrice } from '../format.js';
import QuantityStepper from './QuantityStepper.jsx';

export default function CartDrawer({ open, items, onClose, onQuantityChange, onRemove, onCheckout }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    closeRef.current.focus();
    const handleKeyDown = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/30" onClick={onClose} />}
      <aside
        aria-label="購物車"
        inert={!open}
        className={`fixed right-0 top-0 z-40 flex h-dvh w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-stone-200 p-5">
          <h2 className="text-xl font-bold">購物車</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="關閉購物車"
            className="text-2xl text-stone-400 hover:text-stone-700"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="flex-1 pt-12 text-center text-stone-400">購物車是空的</p>
        ) : (
          <ul className="flex-1 divide-y divide-stone-100 overflow-y-auto px-5">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 py-4">
                <div aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-3xl">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2">
                    <h3 className="text-sm font-medium">{item.name}</h3>
                    <button
                      type="button"
                      onClick={() => onRemove(item)}
                      aria-label={`移除${item.name}`}
                      className="shrink-0 text-xs text-stone-400 hover:text-rose-600"
                    >
                      移除
                    </button>
                  </div>
                  <p className="text-sm text-stone-500">{formatPrice(item.price)}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <QuantityStepper
                      value={item.quantity}
                      label={item.name}
                      onChange={(quantity) => onQuantityChange(item.id, quantity)}
                      onZero={() => onRemove(item)}
                    />
                    <span className="font-bold text-rose-500">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="border-t-2 border-stone-200 p-5">
          <div className="flex justify-between text-sm text-stone-500">
            <span>商品總數量</span>
            <span>{getTotalQuantity(items)} 件</span>
          </div>
          <div className="mt-1 flex justify-between text-2xl font-bold">
            <span>總計</span>
            <span>{formatPrice(getTotalPrice(items))}</span>
          </div>
          <button
            type="button"
            onClick={onCheckout}
            disabled={items.length === 0}
            className="mt-4 w-full rounded-lg bg-rose-500 py-3 font-bold text-white hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            結帳
          </button>
        </div>
      </aside>
    </>
  );
}
