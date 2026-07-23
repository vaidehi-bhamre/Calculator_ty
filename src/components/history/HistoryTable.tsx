import { useCallback, useEffect, useState } from "react";

interface CalculationHistoryItem {
  id: number;
  operation: string;
  input: string;
  result: number;
}

interface CalculationHistoryResponse {
  message?: string;
  data?: CalculationHistoryItem[];
}

const CalculationHistoryTable = () => {
  const [history, setHistory] = useState<
    CalculationHistoryItem[]
  >([]);

  const [loading, setLoading] =
    useState<boolean>(true);

  const [error, setError] =
    useState<string>("");

  const [deletingId, setDeletingId] =
  useState<number | null>(null);

  const fetchCalculationHistory =
    useCallback(async (): Promise<void> => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5001/api/calculations"
        );

        const responseData: unknown =
          await response.json();

        if (!response.ok) {
          const errorResponse =
            responseData as CalculationHistoryResponse;

          throw new Error(
            errorResponse.message ||
              "Failed to fetch calculation history"
          );
        }

        let calculationHistory:
          CalculationHistoryItem[] = [];

        // Backend format: [...]
        if (Array.isArray(responseData)) {
          calculationHistory =
            responseData as CalculationHistoryItem[];
        } else {
          // Backend format: { message: "...", data: [...] }
          const historyResponse =
            responseData as CalculationHistoryResponse;

          calculationHistory = Array.isArray(
            historyResponse.data
          )
            ? historyResponse.data
            : [];
        }

        setHistory(calculationHistory);
      } catch (fetchError: unknown) {
        const errorMessage =
          fetchError instanceof Error
            ? fetchError.message
            : "Something went wrong while fetching history";

        setError(errorMessage);

        // Keep history as an array to prevent `.length` errors.
        setHistory([]);
      } finally {
        setLoading(false);
      }
    }, []);

  useEffect(() => {
    void fetchCalculationHistory();
  }, [fetchCalculationHistory]);

  const handleDeleteCalculation = async (
    id: number
  ): Promise<void> => {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this calculation?"
    );
  
    if (!shouldDelete) {
      return;
    }
  
    try {
      setError("");
      setDeletingId(id);
  
      const response = await fetch(
        `http://localhost:5001/api/calculations/${id}`,
        {
          method: "DELETE",
        }
      );
  
      if (!response.ok) {
        let errorMessage =
          "Failed to delete calculation";
  
        try {
          const responseData = (await response.json()) as {
            message?: string;
          };
  
          errorMessage =
            responseData.message || errorMessage;
        } catch {
          // Backend may return an empty response.
        }
  
        throw new Error(errorMessage);
      }
  
      setHistory((previousHistory) =>
        previousHistory.filter(
          (calculation) => calculation.id !== id
        )
      );
    } catch (deleteError: unknown) {
      const errorMessage =
        deleteError instanceof Error
          ? deleteError.message
          : "Something went wrong while deleting the calculation";
  
      setError(errorMessage);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="w-full max-w-3xl rounded-[28px] bg-white p-6 shadow-xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
            History
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            Calculation History
          </h2>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() =>
            void fetchCalculationHistory()
          }
          className="
            rounded-xl bg-blue-600
            px-4 py-2 text-sm
            font-semibold text-white
            transition hover:bg-blue-700
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {loading && (
        <div className="rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">
          Loading history...
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        history.length === 0 && (
          <div className="rounded-xl bg-slate-50 px-4 py-8 text-center text-slate-500">
            No calculation history found.
          </div>
        )}

      {!loading &&
        !error &&
        history.length > 0 && (
          <div className="max-h-[620px] overflow-auto rounded-2xl border border-slate-200">
            <table className="w-full border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-slate-100">
                <tr>
                  <th className="px-4 py-3 text-sm font-bold text-slate-700">
                    ID
                  </th>

                  <th className="px-4 py-3 text-sm font-bold text-slate-700">
                    Operation
                  </th>

                  <th className="px-4 py-3 text-sm font-bold text-slate-700">
                    Input
                  </th>

                  <th className="px-4 py-3 text-sm font-bold text-slate-700">
                    Result
                  </th>

                  <th className="px-4 py-3 text-right text-sm font-bold text-slate-700">
                      Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {history.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-slate-600">
                      {item.id}
                    </td>

                    <td className="px-4 py-3">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                        {item.operation || "-"}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-sm font-semibold text-slate-800">
                      {item.input || "-"}
                    </td>

                    <td className="px-4 py-3 text-sm font-bold text-emerald-600">
                      {item.result ?? "-"}
                    </td>

                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        disabled={deletingId === item.id}
                        onClick={() =>
                          void handleDeleteCalculation(item.id)
                        }
                        className="
                          rounded-lg border border-red-200
                          px-3 py-2 text-sm font-semibold
                          text-red-600 transition
                          hover:bg-red-50
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        {deletingId === item.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
};

export default CalculationHistoryTable;