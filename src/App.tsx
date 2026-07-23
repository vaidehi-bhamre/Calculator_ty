import { useState } from "react";
import CalculatorPage from "./pages/CalculatorPage";
import { useCalculator } from "./hooks/useCalculator";
import CalculationHistoryTable from "./components/history/CalculationHistoryTable";

const App = () => {
  const [historyRefreshKey, setHistoryRefreshKey] = useState<number>(0);

  const refreshHistoryTable = (): void => {
    setHistoryRefreshKey((previousValue) => previousValue + 1);
  };

  const {
    displayValue,
    expression,
    error,
    handleNumberClick,
    handleOperatorClick,
    handleDecimalClick,
    handlePercentageClick,
    handleCalculate,
    handleDelete,
    handleClear,
  } = useCalculator(refreshHistoryTable);

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-start gap-10 lg:grid-cols-[520px_1fr]">
        <CalculatorPage
          displayValue={displayValue}
          expression={expression}
          error={error}
          onNumberClick={handleNumberClick}
          onOperatorClick={handleOperatorClick}
          onDecimalClick={handleDecimalClick}
          onPercentageClick={handlePercentageClick}
          onCalculate={handleCalculate}
          onDelete={handleDelete}
          onClear={handleClear}
        />

        <CalculationHistoryTable refreshTrigger={historyRefreshKey} />
      </div>
    </div>

  );
};

export default App;