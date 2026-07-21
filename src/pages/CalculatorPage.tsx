import Calculator from "../components/calculator/Calculator";
import HistoryTable from "../components/history/HistoryTable";

import type { CalculatorPageProps } from "../types/history";

const CalculatorPage = ({
  displayValue,
  expression,
  error,
  history,
  onNumberClick,
  onOperatorClick,
  onDecimalClick,
  onPercentageClick,
  onCalculate,
  onDelete,
  onClear,
  onClearHistory,
}: CalculatorPageProps) => {
  return (
    <main className="mx-auto grid w-full max-w-5xl grid-cols-1 items-start gap-6 lg:grid-cols-2">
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

      <HistoryTable
        history={history}
        onClearHistory={onClearHistory}
      />
    </main>
  );
};

export default CalculatorPage;