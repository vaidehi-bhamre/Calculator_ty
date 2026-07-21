import type { HistoryTableProps } from "../../types/history";

const HistoryTable = ({
  history,
  onClearHistory,
}: HistoryTableProps) => {
  return (
    <section className="flex min-h-[500px] w-full flex-col rounded-3xl bg-white p-5 shadow-xl sm:p-6">
      <header className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Previous operations
          </p>

          <h2 className="mt-1 text-2xl font-bold text-slate-800">
            Calculation History
          </h2>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          disabled={history.length === 0}
          className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Clear
        </button>
      </header>

      {history.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center">
          <p className="text-lg font-semibold text-slate-600">
            No calculations yet
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Completed calculations will appear here.
          </p>
        </div>
      ) : (
        <div className="max-h-[430px] space-y-3 overflow-y-auto pr-1">
          {history.map((item, index) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="break-words text-sm font-medium text-slate-500">
                    {item.expression}
                  </p>

                  <p className="mt-1 break-words text-2xl font-bold text-slate-800">
                    = {item.result}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                  #{history.length - index}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default HistoryTable;