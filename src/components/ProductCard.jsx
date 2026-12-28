import { useState } from 'react';
import { formatPrice } from '../format.js';
import QuantityStepper from './QuantityStepper.jsx';

export default function ProductCard({ product, onAdd }) {
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    onAdd(product, quantity);
    setQuantity(1);
  };

  return (
    <li className="flex flex-col rounded-xl border border-stone-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-4">
      <div aria-hidden="true" className="flex aspect-square items-center justify-center rounded-lg bg-stone-100 text-6xl">
        {product.icon}
      </div>
      <h2 className="mt-3 font-bold sm:text-lg">{product.name}</h2>
      <p className="mt-1 text-lg font-bold text-rose-500 sm:text-xl">{formatPrice(product.price)}</p>
      <div className="mt-auto flex flex-col items-center gap-2 pt-3">
        <QuantityStepper value={quantity} label={product.name} onChange={setQuantity} />
        <button
          type="button"
          onClick={handleAdd}
          className="w-full rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          加入購物車
        </button>
      </div>
    </li>
  );
}
