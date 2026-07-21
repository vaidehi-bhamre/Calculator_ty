interface CalculatorDisplayProps {
    expression: string;
    displayValue: string;
    error?: string;
  }
  
  const CalculatorDisplay = ({
    expression,
    displayValue,
    error = "",
  }: CalculatorDisplayProps) => {
    return (
      <section
        aria-live="polite"
        aria-label="Calculator display"
        className="
          mb-5 flex min-h-32 flex-col
          items-end justify-end overflow-hidden
          rounded-2xl bg-slate-950/80 p-5
          shadow-inner
        "
      >
        <div
          className="
            mb-2 min-h-6 w-full
            overflow-hidden text-ellipsis
            whitespace-nowrap text-right
            text-sm text-slate-400
            sm:text-base
          "
        >
          {expression || "\u00A0"}
        </div>
  
        <div
          className={`
            w-full overflow-x-auto whitespace-nowrap
            text-right text-4xl font-bold
            sm:text-5xl
            ${
              error
                ? "text-red-400"
                : "text-slate-50"
            }
          `}
        >
          {displayValue}
        </div>
      </section>
    );
  };
  
  export default CalculatorDisplay;