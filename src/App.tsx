import CalculatorPage from "./pages/CalculatorPage";
import { useCalculator } from "./hooks/useCalculator";

const App = () => {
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
  } = useCalculator();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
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
    </div>

  );
};

export default App;