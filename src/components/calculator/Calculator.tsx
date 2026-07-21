import CalculatorDisplay from "./CalculatorDisplay";
import CalculatorKeypad from "./CalculatorKeypad";

import type { CalculatorOperator } from "../../types/calculator";

interface CalculatorProps {
  expression: string;
  displayValue: string;
  error: string;

  onNumberClick: (number: string) => void;
  onOperatorClick: (operator: CalculatorOperator) => void;
  onClear: () => void;
  onDelete: () => void;
  onDecimalClick: () => void;
  onPercentageClick: () => void;
  onCalculate: () => void;
}

const Calculator = ({
  expression,
  displayValue,
  error,
  onNumberClick,
  onOperatorClick,
  onClear,
  onDelete,
  onDecimalClick,
  onPercentageClick,
  onCalculate,
}: CalculatorProps) => {
  return (
    <section
      className="
        w-full max-w-md rounded-3xl
        border border-white/10
        bg-gradient-to-br
        from-slate-800 to-slate-950
        p-4 shadow-2xl
        sm:p-6
      "
    >
      <header
        className="
          mb-5 flex items-center
          justify-between gap-4
        "
      >
        <div>
          <p
            className="
              mb-1 text-xs font-semibold
              uppercase tracking-widest
              text-slate-400
            "
          >
            Smart Calculator
          </p>

          <h1
            className="
              text-2xl font-bold
              text-slate-50
            "
          >
            Calculator
          </h1>
        </div>

        <span
          className="
            rounded-full border
            border-emerald-400/30
            bg-emerald-400/10
            px-3 py-2 text-xs
            font-semibold text-emerald-300
          "
        >
          Ready
        </span>
      </header>

      <CalculatorDisplay
        expression={expression}
        displayValue={displayValue}
        error={error}
      />

      <CalculatorKeypad
        onNumberClick={onNumberClick}
        onOperatorClick={onOperatorClick}
        onClear={onClear}
        onDelete={onDelete}
        onDecimalClick={onDecimalClick}
        onPercentageClick={onPercentageClick}
        onCalculate={onCalculate}
      />
    </section>
  );
};

export default Calculator;