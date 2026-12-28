import { useEffect, useRef } from 'react';

export default function ConfirmDialog({ title, confirmLabel, busy, onConfirm, onCancel, children }) {
  const ref = useRef(null);

  // showModal() gives a focus trap and an inert background for free.
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  // Listen on window: disabled buttons lose focus, so Escape may not come from inside the dialog.
  // Capture phase also keeps the cart drawer from closing underneath.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      if (!busy) onCancel();
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [busy, onCancel]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => event.preventDefault()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-6 shadow-2xl backdrop:bg-black/50"
    >
      <h2 id="dialog-title" className="text-lg font-bold">{title}</h2>
      <div className="mt-3 text-sm text-stone-600">{children}</div>
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          autoFocus
          disabled={busy}
          onClick={onCancel}
          className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-100 disabled:opacity-50"
        >
          取消
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onConfirm}
          className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-bold text-white hover:bg-rose-600 disabled:opacity-60"
        >
          {busy ? '處理中...' : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
