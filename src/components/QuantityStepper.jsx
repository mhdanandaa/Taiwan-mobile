import { useState } from 'react';
import { clampQuantity, MAX_QUANTITY } from '../cart/cartReducer.js';

const buttonClass = 'h-8 w-8 text-lg leading-none hover:bg-stone-100 disabled:opacity-30';

// Buttons step by one; the input accepts any amount directly.
// When onZero is given, going below 1 asks to remove instead.
export default function QuantityStepper({ value, label, onChange, onZero }) {
  // null means "not being edited", so the input mirrors `value`.
  const [draft, setDraft] = useState(null);

  const commit = () => {
    if (draft === null) return;
    setDraft(null);
    if (draft === '') return;
    const next = Number(draft);
    if (next === 0 && onZero) onZero();
    else onChange(clampQuantity(next));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      // Otherwise the same keypress activates the button focused by a newly opened dialog.
      event.preventDefault();
      commit();
    } else if (event.key === 'Escape' && draft !== null) {
      event.stopPropagation();
      setDraft(null);
    }
  };

  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-stone-300 bg-white">
      <button
        type="button"
        className={buttonClass}
        aria-label={`減少${label}數量`}
        disabled={value <= 1 && !onZero}
        onClick={() => (value <= 1 ? onZero() : onChange(value - 1))}
      >
        −
      </button>
      <input
        type="text"
        inputMode="numeric"
        aria-label={`${label}數量`}
        value={draft ?? value}
        // NFKC turns full-width digits from Chinese input methods into ASCII ones.
        onChange={(event) =>
          setDraft(event.target.value.normalize('NFKC').replace(/\D/g, '').slice(0, 2))
        }
        onFocus={(event) => event.target.select()}
        onBlur={commit}
        onKeyDown={handleKeyDown}
        className="h-8 w-11 border-x border-stone-300 text-center text-sm font-bold"
      />
      <button
        type="button"
        className={buttonClass}
        aria-label={`增加${label}數量`}
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
