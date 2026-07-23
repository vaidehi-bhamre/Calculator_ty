import Calculator from "../components/calculator/Calculator";
import HistoryTable from "../components/history/HistoryTable"


import type {
  CalculatorOperator,
} from "../types/calculator";

interface CalculatorPageProps {
  displayValue: string;
  expression: string;
  error: string;


  onNumberClick: (number: string) => void;
  onOperatorClick: (operator: CalculatorOperator) => void;
  onDecimalClick: () => void;
  onPercentageClick: () => void;
  onCalculate: () => void;
  onDelete: () => void;
  onClear: () => void;
}

const CalculatorPage = ({
  displayValue,
  expression,
  error,
  onNumberClick,
  onOperatorClick,
  onDecimalClick,
  onPercentageClick,
  onCalculate,
  onDelete,
  onClear,
}: CalculatorPageProps) => {
  return (
    <main
      className="
        mx-auto grid w-full
        max-w-6xl grid-cols-1
        items-start gap-6
        lg:grid-cols-[420px_minmax(0,1fr)]
        lg:gap-8
      "
    >
      <section className="flex justify-center">
        <Calculator
          displayValue={displayValue}
          expression={expression}
          error={error}
          onNumberClick={onNumberClick}
          onOperatorClick={onOperatorClick}
          onDecimalClick={onDecimalClick}
          onPercentageClick={onPercentageClick}
          onCalculate={onCalculate}
          onDelete={onDelete}
          onClear={onClear}
        />
      </section>

      <HistoryTable/>
    </main>
  );
};

export default CalculatorPage;