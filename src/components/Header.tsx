import { Download, CheckCircle, LayoutDashboard } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";
import ThemeToggle from "./ThemeToggle";
import { Theme } from "../hooks/useTheme";

interface HeaderProps {
  lastSynced: string | null;
  theme: Theme;
  onThemeToggle: () => void;
}

function formatSynced(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export default function Header({ lastSynced, theme, onThemeToggle }: HeaderProps) {
  const { isInstallable, isInstalled, install } = usePWAInstall();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center shadow-sm">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">
              Client Portal
            </p>
            <h1 className="text-base font-bold text-slate-900 dark:text-white leading-tight truncate">
              Performance Dashboard
            </h1>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Last synced */}
          {lastSynced && (
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Synced {formatSynced(lastSynced)}</span>
            </div>
          )}

          <ThemeToggle theme={theme} onToggle={onThemeToggle} />

          {!isInstalled && isInstallable && (
            <button
              onClick={install}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white transition-all duration-150 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Install App</span>
            </button>
          )}

          {isInstalled && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30">
              <CheckCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Installed</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
