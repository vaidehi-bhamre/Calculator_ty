import type { CalculatorButtonType } from "../../types/calculator";

interface CalculatorButtonProps {
  label: string;
  type?: CalculatorButtonType;
  onClick?: (value: string) => void;
  ariaLabel?: string;
  className?: string;
  disabled?: boolean;
}

const CalculatorButton = ({
  label,
  type = "number",
  onClick,
  ariaLabel,
  className = "",
  disabled = false,
}: CalculatorButtonProps) => {
  const typeClasses: Record<CalculatorButtonType, string> = {
    number:
      "bg-slate-700 text-white hover:bg-slate-600",

    operator:
      "bg-blue-600 text-white hover:bg-blue-700",

    action:
      "bg-slate-200 text-slate-900 hover:bg-slate-300",

    equals:
      "bg-emerald-500 text-white hover:bg-emerald-600",
  };

  const handleClick = (): void => {
    onClick?.(label);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      aria-label={ariaLabel ?? label}
      className={`
        min-h-14 min-w-0 rounded-2xl px-3 py-2
        text-lg font-semibold
        transition duration-150 ease-in-out
        hover:-translate-y-0.5
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-4
        focus-visible:ring-blue-400/60
        disabled:cursor-not-allowed
        disabled:opacity-50
        sm:min-h-16 sm:text-xl
        ${typeClasses[type]}
        ${className}
      `}
    >
      {label}
    </button>
  );
};

export default CalculatorButton;