import { useState } from "react";

import type {
  CalculatorHookReturn,
  CalculatorOperator,
} from "../types/calculator";

const VALID_OPERATORS: CalculatorOperator[] = ["+", "−", "×", "÷"];

const API_BASE_URL = "http://localhost:5000/api/calculations";

interface SaveCalculationResponse {
  message: string;
}

const calculateResult = (
  firstValue: string,
  secondValue: string,
  operator: CalculatorOperator
): number => {
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    throw new Error("Invalid number");
  }

  switch (operator) {
    case "+":
      return firstNumber + secondNumber;

    case "−":
      return firstNumber - secondNumber;

    case "×":
      return firstNumber * secondNumber;

    case "÷":
      if (secondNumber === 0) {
        throw new Error("Cannot divide by zero");
      }

      return firstNumber / secondNumber;

    default: {
      const unsupportedOperator: never = operator;
      throw new Error(`Unsupported operator: ${unsupportedOperator}`);
    }
  }
};

const formatResult = (value: number): string => {
  if (!Number.isFinite(value)) {
    throw new Error("Invalid result");
  }

  return Number.parseFloat(value.toFixed(10)).toString();
};

const normalizeExpressionForBackend = (expression: string): string => {
  return expression
    .replace(/−/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/");
};

const saveCalculationHistory = async (
  operation: string,
  result: number
): Promise<void> => {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      operation,
      result,
    }),
  });

  const data: SaveCalculationResponse = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save calculation");
  }
};

export const useCalculator = (
  onCalculationSaved?: () => void
): CalculatorHookReturn => {
  const [displayValue, setDisplayValue] = useState<string>("0");

  const [firstOperand, setFirstOperand] = useState<string | null>(null);

  const [selectedOperator, setSelectedOperator] =
    useState<CalculatorOperator | null>(null);

  const [waitingForSecondOperand, setWaitingForSecondOperand] =
    useState<boolean>(false);

  const [expression, setExpression] = useState<string>("");

  const [error, setError] = useState<string>("");

  const resetCalculator = (): void => {
    setDisplayValue("0");
    setFirstOperand(null);
    setSelectedOperator(null);
    setWaitingForSecondOperand(false);
    setExpression("");
    setError("");
  };

  const handleCalculationError = (calculationError: unknown): void => {
    const errorMessage =
      calculationError instanceof Error
        ? calculationError.message
        : "Calculation error";

    setDisplayValue(errorMessage);
    setExpression("");
    setFirstOperand(null);
    setSelectedOperator(null);
    setWaitingForSecondOperand(true);
    setError(errorMessage);
  };

  const handleNumberClick = (number: string): void => {
    if (!/^\d$/.test(number)) {
      return;
    }

    if (error) {
      resetCalculator();
      setDisplayValue(number);
      return;
    }

    if (waitingForSecondOperand) {
      setDisplayValue(number);
      setWaitingForSecondOperand(false);
      return;
    }

    setDisplayValue((previousValue) =>
      previousValue === "0" ? number : `${previousValue}${number}`
    );
  };

  const handleDecimalClick = (): void => {
    if (error) {
      resetCalculator();
      setDisplayValue("0.");
      return;
    }

    if (waitingForSecondOperand) {
      setDisplayValue("0.");
      setWaitingForSecondOperand(false);
      return;
    }

    if (!displayValue.includes(".")) {
      setDisplayValue((previousValue) => `${previousValue}.`);
    }
  };

  const handleOperatorClick = (operator: CalculatorOperator): void => {
    if (!VALID_OPERATORS.includes(operator)) {
      return;
    }

    if (error) {
      return;
    }

    const currentValue = Number(displayValue);

    if (Number.isNaN(currentValue)) {
      return;
    }

    /*
     * Allows replacing an operator.
     * Example: 10 + × becomes 10 ×
     */
    if (
      selectedOperator !== null &&
      waitingForSecondOperand &&
      firstOperand !== null
    ) {
      setSelectedOperator(operator);
      setExpression(`${firstOperand} ${operator}`);
      return;
    }

    /*
     * Allows continuous calculations.
     * Example: 10 + 5 + 2
     */
    if (
      firstOperand !== null &&
      selectedOperator !== null &&
      !waitingForSecondOperand
    ) {
      try {
        const result = calculateResult(
          firstOperand,
          displayValue,
          selectedOperator
        );

        const formattedResult = formatResult(result);

        setDisplayValue(formattedResult);
        setFirstOperand(formattedResult);
        setSelectedOperator(operator);
        setWaitingForSecondOperand(true);
        setExpression(`${formattedResult} ${operator}`);
      } catch (calculationError: unknown) {
        handleCalculationError(calculationError);
      }

      return;
    }

    setFirstOperand(displayValue);
    setSelectedOperator(operator);
    setWaitingForSecondOperand(true);
    setExpression(`${displayValue} ${operator}`);
  };

  const handleCalculate = (): void => {
    if (
      firstOperand === null ||
      selectedOperator === null ||
      waitingForSecondOperand ||
      error
    ) {
      return;
    }

    try {
      const secondOperand = displayValue;

      const result = calculateResult(
        firstOperand,
        secondOperand,
        selectedOperator
      );

      const formattedResult = formatResult(result);

      const completedExpression = `${firstOperand} ${selectedOperator} ${secondOperand}`;

      setDisplayValue(formattedResult);
      setExpression(`${completedExpression} =`);
      setFirstOperand(null);
      setSelectedOperator(null);
      setWaitingForSecondOperand(true);
      setError("");

      const operationForBackend =
        normalizeExpressionForBackend(completedExpression);

      void saveCalculationHistory(
        operationForBackend,
        Number(formattedResult)
      )
        .then(() => {
          onCalculationSaved?.();
        })
        .catch((saveError: unknown) => {
          console.error("Error saving calculation history:", saveError);
        });
    } catch (calculationError: unknown) {
      handleCalculationError(calculationError);
    }
  };

  const handlePercentageClick = (): void => {
    if (error) {
      return;
    }

    const currentValue = Number(displayValue);

    if (Number.isNaN(currentValue)) {
      return;
    }

    try {
      const percentageValue = currentValue / 100;
      const formattedPercentage = formatResult(percentageValue);

      setDisplayValue(formattedPercentage);

      if (selectedOperator !== null && firstOperand !== null) {
        setExpression(
          `${firstOperand} ${selectedOperator} ${formattedPercentage}`
        );
      } else {
        setExpression(`${displayValue}%`);
      }
    } catch (calculationError: unknown) {
      handleCalculationError(calculationError);
    }
  };

  const handleDelete = (): void => {
    if (error) {
      resetCalculator();
      return;
    }

    if (waitingForSecondOperand) {
      return;
    }

    setDisplayValue((previousValue) => {
      if (
        previousValue.length <= 1 ||
        (previousValue.startsWith("-") && previousValue.length === 2)
      ) {
        return "0";
      }

      return previousValue.slice(0, -1);
    });
  };

  const handleClear = (): void => {
    resetCalculator();
  };

  return {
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
  };
};