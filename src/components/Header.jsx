export default function Header({ totalQuantity, onOpenCart }) {
  return (
    <header className="sticky top-0 z-30 bg-stone-800 text-white shadow">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <h1 className="text-xl font-bold sm:text-2xl">精品商店</h1>
        <button
          type="button"
          onClick={onOpenCart}
          className="relative rounded-lg bg-rose-500 px-4 py-2 font-medium hover:bg-rose-600"
        >
          🛒 購物車
          <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-rose-500 shadow">
            {totalQuantity}
          </span>
        </button>
      </div>
    </header>
  );
}
