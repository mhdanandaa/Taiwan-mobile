export default function Toasts({ toasts, raised, onDismiss }) {
  return (
    <div
      role="status"
      aria-live="polite"
      // While the cart is open on narrow screens, stay above its checkout button.
      className={`pointer-events-none fixed inset-x-4 z-50 flex flex-col items-center gap-2 sm:left-4 sm:right-auto sm:items-start ${
        raised ? 'bottom-44 lg:bottom-4' : 'bottom-4'
      }`}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-lg bg-stone-900 px-4 py-3 text-sm text-white shadow-lg"
        >
          <span aria-hidden="true" className="text-emerald-400">✓</span>
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="關閉通知"
            className="text-stone-400 hover:text-white"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
