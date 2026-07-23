import { useEffect, useState } from "react";

import DeleteCalculationButton from "../deleteCalculationHistory/DeleteCalculationButton";
import DeleteAllCalculationsButton from "../deleteCalculationHistory/DeleteAllCalculationsButton";

interface CalculationHistoryItem {
  id: number;
  operation: string;
  input: string;
  result: number;
}

interface CalculationHistoryResponse {
  message: string;
  data: CalculationHistoryItem[];
}

interface CalculationHistoryTableProps {
  refreshTrigger: number;
}

const API_BASE_URL = "http://localhost:5000" + "/api/calculations";

const getOperationStyle = (operation: string): string => {
  switch (operation.toLowerCase()) {
    case "addition":
      return "bg-blue-100 text-blue-700";

    case "subtraction":
      return "bg-orange-100 text-orange-700";

    case "multiplication":
      return "bg-purple-100 text-purple-700";

    case "division":
      return "bg-emerald-100 text-emerald-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
};

const CalculationHistoryTable = ({
  refreshTrigger,
}: CalculationHistoryTableProps) => {
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchCalculationHistory = async (): Promise<void> => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_BASE_URL);

      const data: CalculationHistoryResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch calculation history");
      }

      setHistory(data.data);
    } catch (fetchError: unknown) {
      const errorMessage =
        fetchError instanceof Error
          ? fetchError.message
          : "Something went wrong while fetching history";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchCalculationHistory();
  }, [refreshTrigger]);

  return (
    <section className="w-full rounded-[32px] bg-white p-7 shadow-[0_24px_70px_rgba(15,23,42,0.14)]">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.35em] text-slate-400">
            History
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
            Calculation History
          </h2>

          <p className="mt-2 text-sm font-medium text-slate-500">
            View your latest saved calculator operations.
          </p>
        </div>

        <DeleteAllCalculationsButton
          disabled={history.length === 0 || loading}
          onDeleteAllSuccess={fetchCalculationHistory}
        />
      </div>

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Total Records
          </p>

          <p className="mt-1 text-2xl font-extrabold text-slate-900">
            {history.length}
          </p>
        </div>

        <div className="rounded-2xl bg-blue-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-400">
            Latest ID
          </p>

          <p className="mt-1 text-2xl font-extrabold text-blue-700">
            {history.length > 0 ? history[0].id : "-"}
          </p>
        </div>

        <div className="rounded-2xl bg-emerald-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Status
          </p>

          <p className="mt-1 text-2xl font-extrabold text-emerald-700">
            Ready
          </p>
        </div>
      </div>

      {loading && (
        <div className="rounded-2xl bg-blue-50 px-5 py-4 text-sm font-semibold text-blue-700">
          Loading calculation history...
        </div>
      )}

      {error && (
        <div className="rounded-2xl bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && history.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-14 text-center">
          <p className="text-lg font-bold text-slate-700">
            No calculation history found
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Perform a calculation to add history.
          </p>
        </div>
      )}

      {!loading && !error && history.length > 0 && (
        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <div className="max-h-[560px] overflow-auto">
            <table className="w-full border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-slate-100">
                <tr>
                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    ID
                  </th>

                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Operation
                  </th>

                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Input
                  </th>

                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Result
                  </th>

                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 bg-white">
                {history.map((item) => (
                  <tr key={item.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4 text-sm font-bold text-slate-600">
                      #{item.id}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold capitalize ${getOperationStyle(
                          item.operation
                        )}`}
                      >
                        {item.operation}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm font-bold text-slate-900">
                      {item.input}
                    </td>

                    <td className="px-5 py-4 text-sm font-extrabold text-emerald-600">
                      {item.result}
                    </td>

                    <td className="px-5 py-4">
                      <DeleteCalculationButton
                        calculationId={item.id}
                        onDeleteSuccess={fetchCalculationHistory}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export default CalculationHistoryTable;