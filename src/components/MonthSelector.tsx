import { ChevronDown } from "lucide-react";
import { MONTHS } from "../services/sheetService";

interface Props {
  selected: string;
  onChange: (month: string) => void;
}

export default function MonthSelector({ selected, onChange }: Props) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <label className="text-sm font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
        Reporting Period
      </label>

      {/* Segmented pill tabs (visible md+) */}
      <div className="hidden md:flex flex-wrap gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
        {MONTHS.map((m) => (
          <button
            key={m}
            onClick={() => onChange(m)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
              m === selected
                ? "bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            }`}
          >
            {m.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Dropdown (visible below md) */}
      <div className="md:hidden relative">
        <select
          value={selected}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none w-full pl-4 pr-9 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
        >
          {MONTHS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
      </div>
    </div>
  );
}
