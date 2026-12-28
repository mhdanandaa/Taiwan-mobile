import { useCallback, useEffect, useRef, useState } from 'react';

const DURATION = 3000;
const MAX_VISIBLE = 3;

export function useToasts() {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);
  const timers = useRef(new Set());

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message) => {
      const id = nextId.current++;
      setToasts((list) => [...list, { id, message }].slice(-MAX_VISIBLE));
      const timer = setTimeout(() => {
        timers.current.delete(timer);
        dismiss(id);
      }, DURATION);
      timers.current.add(timer);
    },
    [dismiss],
  );

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  return { toasts, notify, dismiss };
}
