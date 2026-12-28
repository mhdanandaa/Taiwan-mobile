import { useDeferredValue, useState } from 'react';
import { useProducts } from '../hooks/useProducts.js';
import ProductCard from './ProductCard.jsx';

const normalize = (text) => text.normalize('NFKC').trim().toLowerCase();

export default function ProductList({ query, onAdd }) {
  const { products, status, retry } = useProducts();
  // Held here so a chosen quantity survives the card being filtered out by search.
  const [quantities, setQuantities] = useState({});

  const keyword = normalize(useDeferredValue(query));
  const visibleProducts = products.filter((product) => normalize(product.name).includes(keyword));

  const setQuantity = (id, quantity) =>
    setQuantities((current) => ({ ...current, [id]: quantity }));

  if (status === 'loading') {
    return <p className="py-16 text-center text-stone-400">載入中...</p>;
  }

  if (status === 'error') {
    return (
      <div role="alert" className="py-16 text-center">
        <p>商品載入失敗。</p>
        <button type="button" onClick={retry} className="mt-3 rounded-lg bg-stone-800 px-4 py-2 text-white">
          重新載入
        </button>
      </div>
    );
  }

  if (visibleProducts.length === 0) {
    return <p className="py-16 text-center text-stone-500">找不到符合「{query.trim()}」的商品</p>;
  }

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {visibleProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          quantity={quantities[product.id] ?? 1}
          onQuantityChange={setQuantity}
          onAdd={onAdd}
        />
      ))}
    </ul>
  );
}
