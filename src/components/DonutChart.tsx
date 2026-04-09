'use client';

import { CategorySummary } from '@/lib/types';
import { formatCurrency, getDonutSlices } from '@/lib/utils';
import CategoryBadge from './CategoryBadge';

interface Props {
  summaries: CategorySummary[];
  total: number;
}

const RADIUS = 70;
const STROKE_WIDTH = 22;
const CX = 90;
const CY = 90;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function DonutChart({ summaries, total }: Props) {
  if (summaries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-48 text-slate-400">
        <svg className="w-12 h-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
        <p className="text-sm">No data yet</p>
      </div>
    );
  }

  const slices = getDonutSlices(summaries, CIRCUMFERENCE);

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8">
      {/* SVG Donut */}
      <div className="relative flex-shrink-0">
        <svg width={CX * 2} height={CY * 2} viewBox={`0 0 ${CX * 2} ${CY * 2}`}>
          {/* Background circle */}
          <circle
            cx={CX}
            cy={CY}
            r={RADIUS}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth={STROKE_WIDTH}
          />
          {/* Segments */}
          {slices.map((slice, i) => (
            <circle
              key={slice.category}
              cx={CX}
              cy={CY}
              r={RADIUS}
              fill="none"
              stroke={slice.color}
              strokeWidth={STROKE_WIDTH}
              strokeDasharray={`${(slice.percentage / 100) * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
              strokeDashoffset={slice.offset}
              strokeLinecap="butt"
              transform={`rotate(-90 ${CX} ${CY})`}
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
          ))}
          {/* Center text */}
          <text x={CX} y={CY - 6} textAnchor="middle" className="text-slate-900" style={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }}>
            Total
          </text>
          <text x={CX} y={CY + 12} textAnchor="middle" style={{ fontSize: 14, fill: '#0f172a', fontWeight: 700 }}>
            {formatCurrency(total)}
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex-1 w-full space-y-2.5">
        {summaries.slice(0, 6).map((s) => (
          <div key={s.category} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: slices.find((sl) => sl.category === s.category)?.color }}
              />
              <CategoryBadge category={s.category} size="sm" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-20 bg-slate-100 rounded-full h-1.5 hidden sm:block">
                <div
                  className="h-1.5 rounded-full"
                  style={{
                    width: `${s.percentage}%`,
                    backgroundColor: slices.find((sl) => sl.category === s.category)?.color,
                  }}
                />
              </div>
              <span className="text-sm font-semibold text-slate-900 w-20 text-right">
                {formatCurrency(s.total)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
