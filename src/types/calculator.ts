export type CalculatorOperator = "+" | "−" | "×" | "÷";

export type CalculatorButtonType =
  | "number"
  | "operator"
  | "action"
  | "equals";

export interface CalculatorHookReturn {
  displayValue: string;
  expression: string;
  error: string;

  handleNumberClick: (number: string) => void;
  handleOperatorClick: (operator: CalculatorOperator) => void;
  handleDecimalClick: () => void;
  handlePercentageClick: () => void;
  handleCalculate: () => void;
  handleDelete: () => void;
  handleClear: () => void;
}

export interface CalculatorButtonProps {
  label: string;
  type?: CalculatorButtonType;
  onClick?: (value: string) => void;
  ariaLabel?: string;
  className?: string;
  disabled?: boolean;
}

export interface CalculatorDisplayProps {
  expression: string;
  displayValue: string;
  error?: string;
}

export interface CalculatorKeypadProps {
  onNumberClick: (number: string) => void;
  onOperatorClick: (operator: CalculatorOperator) => void;
  onClear: () => void;
  onDelete: () => void;
  onDecimalClick: () => void;
  onPercentageClick: () => void;
  onCalculate: () => void;
}

export interface CalculatorProps extends CalculatorKeypadProps {
  expression: string;
  displayValue: string;
  error: string;
}

export interface CalculatorPageProps extends CalculatorKeypadProps {
  displayValue: string;
  expression: string;
  error: string;
}