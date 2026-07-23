import { useState } from "react";

import type {
  CalculatorHookReturn,
  CalculatorOperator,
} from "../types/calculator";

const VALID_OPERATORS: CalculatorOperator[] = [
  "+",
  "−",
  "×",
  "÷",
];

interface UseCalculatorOptions {
  onCalculationSaved?: () => void;
}

/**
 * Converts calculator symbols into backend-safe symbols.
 *
 * Example:
 * 10 × 5 becomes 10 * 5
 */
const normalizeExpressionForBackend = (
  expression: string
): string => {
  return expression
    .replaceAll("−", "-")
    .replaceAll("×", "*")
    .replaceAll("÷", "/");
};

/**
 * Performs the calculation.
 */
const calculateResult = (
  firstValue: string,
  secondValue: string,
  operator: CalculatorOperator
): number => {
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (
    Number.isNaN(firstNumber) ||
    Number.isNaN(secondNumber)
  ) {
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

      throw new Error(
        `Unsupported operator: ${unsupportedOperator}`
      );
    }
  }
};

/**
 * Removes unnecessary decimal places.
 *
 * Example:
 * 10.5000000000 becomes 10.5
 */
const formatResult = (value: number): string => {
  if (!Number.isFinite(value)) {
    throw new Error("Invalid result");
  }

  return Number.parseFloat(
    value.toFixed(10)
  ).toString();
};

/**
 * Saves a completed calculation to the backend.
 *
 * Returns true when saving succeeds.
 * Returns false when saving fails.
 */
const saveCalculationHistory = async (
  operation: string,
  result: number
): Promise<boolean> => {
  try {
    const API_URL = import.meta.env.VITE_API_URL;

    if (!API_URL) {
      throw new Error(
        "VITE_API_URL is missing from the .env file"
      );
    }

    const response = await fetch(
      `${API_URL}/calculations`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          operation,
          result,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        `Failed to save calculation: ${response.status}`
      );
    }

    return true;
  } catch (saveError: unknown) {
    console.error(
      "Unable to save calculation history:",
      saveError
    );

    return false;
  }
};

export const useCalculator = ({
  onCalculationSaved,
}: UseCalculatorOptions = {}): CalculatorHookReturn => {
  const [displayValue, setDisplayValue] =
    useState<string>("0");

  const [firstOperand, setFirstOperand] =
    useState<string | null>(null);

  const [selectedOperator, setSelectedOperator] =
    useState<CalculatorOperator | null>(null);

  const [
    waitingForSecondOperand,
    setWaitingForSecondOperand,
  ] = useState<boolean>(false);

  const [expression, setExpression] =
    useState<string>("");

  const [error, setError] = useState<string>("");

  /**
   * Resets the complete calculator state.
   */
  const resetCalculator = (): void => {
    setDisplayValue("0");
    setFirstOperand(null);
    setSelectedOperator(null);
    setWaitingForSecondOperand(false);
    setExpression("");
    setError("");
  };

  /**
   * Handles calculation errors.
   */
  const handleCalculationError = (
    calculationError: unknown
  ): void => {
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

  /**
   * Handles number button clicks.
   */
  const handleNumberClick = (
    number: string
  ): void => {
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
      previousValue === "0"
        ? number
        : `${previousValue}${number}`
    );
  };

  /**
   * Handles decimal button clicks.
   */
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
      setDisplayValue(
        (previousValue) => `${previousValue}.`
      );
    }
  };

  /**
   * Handles operator button clicks.
   */
  const handleOperatorClick = (
    operator: CalculatorOperator
  ): void => {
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
     * Replaces an already selected operator.
     *
     * Example:
     * 10 + × becomes 10 ×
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
     * Handles continuous calculations.
     *
     * Example:
     * 10 + 5 + 2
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

        const formattedResult =
          formatResult(result);

        setDisplayValue(formattedResult);
        setFirstOperand(formattedResult);
        setSelectedOperator(operator);
        setWaitingForSecondOperand(true);
        setExpression(
          `${formattedResult} ${operator}`
        );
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

  /**
   * Handles the equals button.
   */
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

      const formattedResult =
        formatResult(result);

      const completedExpression =
        `${firstOperand} ${selectedOperator} ${secondOperand}`;

      const operationForBackend =
        normalizeExpressionForBackend(
          completedExpression
        );

      setDisplayValue(formattedResult);
      setExpression(`${completedExpression} =`);
      setFirstOperand(null);
      setSelectedOperator(null);
      setWaitingForSecondOperand(true);
      setError("");

      void saveCalculationHistory(
        operationForBackend,
        result
      ).then((savedSuccessfully) => {
        if (savedSuccessfully) {
          onCalculationSaved?.();
        }
      });
    } catch (calculationError: unknown) {
      handleCalculationError(calculationError);
    }
  };

  /**
   * Handles percentage calculations.
   */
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

      const formattedPercentage =
        formatResult(percentageValue);

      setDisplayValue(formattedPercentage);

      if (
        selectedOperator !== null &&
        firstOperand !== null
      ) {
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

  /**
   * Deletes the last entered digit.
   */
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
        (previousValue.startsWith("-") &&
          previousValue.length === 2)
      ) {
        return "0";
      }

      return previousValue.slice(0, -1);
    });
  };

  /**
   * Clears the calculator.
   */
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