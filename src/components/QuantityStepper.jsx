const buttonClass = 'h-8 w-8 text-lg leading-none hover:bg-stone-100';

export default function QuantityStepper({ value, label, onChange, onZero }) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-stone-300 bg-white">
      <button
        type="button"
        className={buttonClass}
        aria-label={`減少${label}數量`}
        onClick={() => (value <= 1 ? onZero() : onChange(value - 1))}
      >
        −
      </button>
      <span className="w-11 border-x border-stone-300 text-center text-sm font-bold leading-8">{value}</span>
      <button type="button" className={buttonClass} aria-label={`增加${label}數量`} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
