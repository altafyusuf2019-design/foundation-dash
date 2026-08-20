import { SheetRow } from "../services/sheetService";

interface Props {
  rows: SheetRow[];
  loading: boolean;
  month: string;
}

function isPositiveMetric(label: string, value: string): boolean | null {
  const pct = value.endsWith("%");
  const isChurn = label.toLowerCase().includes("churn") || label.toLowerCase().includes("expense");
  if (!pct && !value.startsWith("$")) return null;
  return isChurn ? false : true;
}

function ValueBadge({ label, value, emphasized, colorOverride }: SheetRow & { emphasized?: boolean; colorOverride?: "green" | "red" }) {
  const hint = isPositiveMetric(label, value);
  const sizeClass = emphasized ? "text-base font-bold" : "text-sm font-semibold";

  if (colorOverride === "green") {
    return (
      <span className={`inline-flex items-center font-mono ${sizeClass} px-2.5 py-0.5 rounded-md text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30`}>
        {value}
      </span>
    );
  }

  if (colorOverride === "red") {
    return (
      <span className={`inline-flex items-center font-mono ${sizeClass} px-2.5 py-0.5 rounded-md text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/30`}>
        {value}
      </span>
    );
  }

  if (hint === null) {
    return (
      <span className={`font-mono ${sizeClass} text-slate-800 dark:text-slate-100`}>{value}</span>
    );
  }
  return (
    <span
      className={`inline-flex items-center font-mono ${sizeClass} px-2.5 py-0.5 rounded-md ${
        hint
          ? "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30"
          : "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20"
      }`}
    >
      {value}
    </span>
  );
}

export default function DataTable({ rows, loading, month }: Props) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <div className="h-5 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
        </div>
        {Array.from({ length: 11 }).map((_, i) => (
          <div
            key={i}
            className={`px-6 py-4 flex items-center justify-between gap-4 ${
              i % 2 === 0 ? "bg-white dark:bg-slate-900" : "bg-slate-50/50 dark:bg-slate-800/30"
            }`}
          >
            <div className="h-4 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" style={{ width: `${40 + (i % 4) * 10}%` }} />
            <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
      {/* Table header */}
      <div className="bg-slate-50 dark:bg-slate-800/60 px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-white">
            {month} — KPI Summary
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Rows A222:B232 &middot; {rows.length} metrics
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Live Data
        </span>
      </div>

      {/* Column headings */}
      <div className="grid grid-cols-2 px-6 py-2.5 bg-slate-100/80 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-700">
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Metric
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 text-right">
          Value
        </span>
      </div>

      {/* Rows */}
      {rows.map((row, i) => {
        const isGreenRow = i === 5;
        const isRedRow = i === 4;
        const isBold = [0, 1, 2, 4, 5, 6, 10].includes(i);

        const rowBg = isGreenRow
          ? "bg-green-50 dark:bg-green-900/20"
          : isRedRow
          ? "bg-rose-50 dark:bg-rose-900/20"
          : i % 2 === 0
          ? "bg-white dark:bg-slate-900"
          : "bg-slate-50/60 dark:bg-slate-800/20";

        const labelClass = isGreenRow
          ? "text-base font-bold text-green-600 dark:text-green-400 truncate"
          : isRedRow
          ? "text-base font-bold text-rose-600 dark:text-rose-400 truncate"
          : isBold
          ? "text-base font-bold text-slate-900 dark:text-white truncate"
          : "text-sm font-medium text-slate-700 dark:text-slate-300 truncate";

        return (
          <div
            key={i}
            className={`group grid grid-cols-2 items-center px-6 py-4 gap-4 transition-colors duration-100 cursor-default
              ${rowBg}
              hover:brightness-95
              ${i < rows.length - 1 ? "border-b border-slate-100 dark:border-slate-800" : ""}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 text-[10px] font-bold flex items-center justify-center group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/40 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {i + 1}
              </span>
              <span className={labelClass}>{row.label}</span>
            </div>
            <div className="flex justify-end">
              <ValueBadge
                label={row.label}
                value={row.value}
                emphasized={isBold}
                colorOverride={isGreenRow ? "green" : isRedRow ? "red" : undefined}
              />
            </div>
          </div>
        );
      })}

      {rows.length === 0 && (
        <div className="py-16 text-center text-sm text-slate-400 dark:text-slate-500">
          No data available for this period.
        </div>
      )}
    </div>
  );
}
