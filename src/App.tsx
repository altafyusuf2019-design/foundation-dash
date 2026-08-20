import { useState, useEffect, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import Header from "./components/Header";
import MonthSelector from "./components/MonthSelector";
import DataTable from "./components/DataTable";
import StatsBar from "./components/StatsBar";
import { fetchMonthData, MonthData, MONTHS } from "./services/sheetService";
import { useTheme } from "./hooks/useTheme";

const currentMonthName = new Date().toLocaleString("default", { month: "long" });
const defaultMonth = MONTHS.includes(currentMonthName) ? currentMonthName : MONTHS[0];

export default function App() {
  const { theme, toggle } = useTheme();
  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);
  const [data, setData] = useState<MonthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (month: string, isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const result = await fetchMonthData(month);
      setData(result);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load(selectedMonth);
  }, [selectedMonth, load]);

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
  };

  const handleRefresh = () => {
    load(selectedMonth, true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <Header
        lastSynced={data?.lastSynced ?? null}
        theme={theme}
        onThemeToggle={toggle}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Page intro */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Monthly KPI Report
            </h2>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
              Spreadsheet range A222:B232 &mdash; 11 key performance indicators
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={loading || refreshing}
            className="self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Stats highlight bar */}
        <StatsBar rows={data?.rows ?? []} loading={loading} />

        {/* Month controls */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 px-5 py-4 shadow-sm">
          <MonthSelector selected={selectedMonth} onChange={handleMonthChange} />
        </div>

        {/* Data table */}
        <DataTable
          rows={data?.rows ?? []}
          loading={loading}
          month={selectedMonth}
        />

        {/* Footer */}
        <p className="text-center text-xs text-slate-300 dark:text-slate-700 pb-4">
          Data sourced from internal spreadsheet &middot; Confidential
        </p>
      </main>
    </div>
  );
}
