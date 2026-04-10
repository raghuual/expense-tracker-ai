'use client';

import { MonthlySummary } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface Props {
  summaries: MonthlySummary[];
}

const CHART_HEIGHT = 140;
const BAR_GAP = 12;

export default function BarChart({ summaries }: Props) {
  const maxVal = Math.max(...summaries.map((s) => s.total), 1);
  const currentMonth = summaries[summaries.length - 1];

  return (
    <div className="w-full">
      <div className="flex items-end gap-3 h-44 pb-6 relative">
        {/* Y-axis guide lines */}
        <div className="absolute inset-0 pb-6 flex flex-col justify-between pointer-events-none">
          {[1, 0.5, 0].map((ratio) => (
            <div key={ratio} className="flex items-center gap-2">
              <span className="text-xs text-slate-400 w-12 text-right">
                {formatCurrency(maxVal * ratio).replace(/\.00$/, '')}
              </span>
              <div className="flex-1 border-t border-slate-100" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="flex-1 flex items-end gap-2 ml-14 h-full pb-0">
          {summaries.map((s, i) => {
            const barHeight = maxVal > 0 ? (s.total / maxVal) * CHART_HEIGHT : 0;
            const isCurrent = i === summaries.length - 1;
            return (
              <div key={s.month} className="flex-1 flex flex-col items-center gap-1 group relative">
                {/* Tooltip */}
                {s.total > 0 && (
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center z-10">
                    <div className="bg-slate-800 text-white text-xs rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg">
                      <div className="font-semibold">{s.label}</div>
                      <div>{formatCurrency(s.total)}</div>
                    </div>
                    <div className="w-2 h-2 bg-slate-800 rotate-45 -mt-1" />
                  </div>
                )}
                {/* Bar */}
                <div
                  className={`w-full rounded-t-lg transition-all duration-300 ${
                    isCurrent
                      ? 'bg-indigo-600'
                      : s.total === 0
                      ? 'bg-slate-100'
                      : 'bg-indigo-200 group-hover:bg-indigo-300'
                  }`}
                  style={{ height: Math.max(barHeight, s.total > 0 ? 4 : 0) }}
                />
                {/* Label */}
                <span className={`text-xs ${isCurrent ? 'text-indigo-700 font-semibold' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
