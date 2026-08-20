import { TrendingUp, TrendingDown, PoundSterling, Activity } from 'lucide-react';
import { SheetRow } from '../services/sheetService';

interface Props {
  rows: SheetRow[];
  loading: boolean;
}

export default function StatsBar({ rows }: Props) {
  const income = rows[5]?.value ?? '0';
  const costs  = rows[4]?.value ?? '0';
  const profit = rows[10]?.value ?? '0';
  const vat    = rows[6]?.value ?? '0';

  const formatValue = (val: string) => {
    const cleaned = String(val).replace(/[^0-9.]/g, '');
    const num = parseFloat(cleaned);
    if (isNaN(num)) return val;
    return '£' + num.toLocaleString('en-GB', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  };

  const profitNum = parseFloat(String(profit).replace(/[^0-9.\-]/g, ''));
  const isLoss = !isNaN(profitNum) && profitNum < 0;
  const absoluteProfit = isNaN(profitNum) ? profit : Math.abs(profitNum);
  const formattedProfit = isNaN(profitNum)
    ? profit
    : isLoss
      ? `(£${Number(absoluteProfit).toLocaleString('en-GB', { minimumFractionDigits: 0, maximumFractionDigits: 2 })})`
      : `£${Number(profitNum).toLocaleString('en-GB', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
        <div className="flex justify-between items-start mb-2">
          <TrendingUp className="text-emerald-500 w-5 h-5" />
        </div>
        <div className="text-2xl font-bold text-emerald-400">{formatValue(income)}</div>
        <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Total Income</div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
        <div className="flex justify-between items-start mb-2">
          <TrendingDown className="text-red-500 w-5 h-5" />
        </div>
        <div className="text-2xl font-bold text-red-500">{formatValue(costs)}</div>
        <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Total Costs</div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
        <div className="flex justify-between items-start mb-2">
          <Activity className="text-cyan-500 w-5 h-5" />
        </div>
        <div className={`text-2xl font-bold ${isLoss ? 'text-red-500' : 'text-cyan-400'}`}>{formattedProfit}</div>
        <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Profit</div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
        <div className="flex justify-between items-start mb-2">
          <PoundSterling className="text-amber-500 w-5 h-5" />
        </div>
        <div className="text-2xl font-bold text-amber-400">{formatValue(vat)}</div>
        <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">VAT</div>
      </div>
    </div>
  );
}
