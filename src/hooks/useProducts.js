import { useCallback, useEffect, useState } from 'react';
import { fetchProducts } from '../data/products.js';

export function useProducts() {
  const [state, setState] = useState({ products: [], status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    fetchProducts().then(
      (products) => !ignore && setState({ products, status: 'ready' }),
      () => !ignore && setState({ products: [], status: 'error' }),
    );
    return () => {
      ignore = true;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setState({ products: [], status: 'loading' });
    setAttempt((n) => n + 1);
  }, []);

  return { ...state, retry };
}
