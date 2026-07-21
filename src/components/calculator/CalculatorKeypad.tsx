import CalculatorButton from "./CalculatorButton";

import type { CalculatorOperator } from "../../types/calculator";

interface CalculatorKeypadProps {
  onNumberClick: (number: string) => void;
  onOperatorClick: (operator: CalculatorOperator) => void;
  onClear: () => void;
  onDelete: () => void;
  onDecimalClick: () => void;
  onPercentageClick: () => void;
  onCalculate: () => void;
}

const CalculatorKeypad = ({
  onNumberClick,
  onOperatorClick,
  onClear,
  onDelete,
  onDecimalClick,
  onPercentageClick,
  onCalculate,
}: CalculatorKeypadProps) => {
  const handleOperatorClick = (value: string): void => {
    onOperatorClick(value as CalculatorOperator);
  };

  return (
    <section
      aria-label="Calculator keypad"
      className="grid grid-cols-4 gap-2.5 sm:gap-3"
    >
      <CalculatorButton
        label="AC"
        type="action"
        ariaLabel="Clear calculator"
        onClick={() => onClear()}
      />

      <CalculatorButton
        label="DEL"
        type="action"
        ariaLabel="Delete last digit"
        onClick={() => onDelete()}
      />

      <CalculatorButton
        label="%"
        type="action"
        ariaLabel="Percentage"
        onClick={() => onPercentageClick()}
      />

      <CalculatorButton
        label="÷"
        type="operator"
        ariaLabel="Divide"
        onClick={handleOperatorClick}
      />

      <CalculatorButton
        label="7"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="8"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="9"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="×"
        type="operator"
        ariaLabel="Multiply"
        onClick={handleOperatorClick}
      />

      <CalculatorButton
        label="4"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="5"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="6"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="−"
        type="operator"
        ariaLabel="Subtract"
        onClick={handleOperatorClick}
      />

      <CalculatorButton
        label="1"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="2"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="3"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="+"
        type="operator"
        ariaLabel="Add"
        onClick={handleOperatorClick}
      />

      <CalculatorButton
        label="0"
        className="col-span-2"
        onClick={onNumberClick}
      />

      <CalculatorButton
        label="."
        ariaLabel="Decimal point"
        onClick={() => onDecimalClick()}
      />

      <CalculatorButton
        label="="
        type="equals"
        ariaLabel="Calculate result"
        onClick={() => onCalculate()}
      />
    </section>
  );
};

export default CalculatorKeypad;