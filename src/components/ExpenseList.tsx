'use client';

import Link from 'next/link';
import { Expense } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import CategoryBadge from './CategoryBadge';

interface Props {
  expenses: Expense[];
  onDelete: (id: string, description: string) => void;
  compact?: boolean;
}

export default function ExpenseList({ expenses, onDelete, compact = false }: Props) {
  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-slate-400">
        <svg className="w-14 h-14 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p className="text-base font-medium text-slate-500">No expenses found</p>
        <p className="text-sm mt-1">Try adjusting your filters or add a new expense.</p>
        <Link href="/expenses/new" className="btn-primary mt-4 text-sm">
          Add Expense
        </Link>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center gap-4 py-4 px-1 hover:bg-slate-50 rounded-xl transition-colors group"
        >
          {/* Category icon */}
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg flex-shrink-0">
            <CategoryBadge category={expense.category} showIcon size="sm" />
          </div>

          {/* Description + Date */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">{expense.description}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-slate-400">{formatDate(expense.date)}</span>
              {!compact && (
                <>
                  <span className="text-slate-200">·</span>
                  <CategoryBadge category={expense.category} showIcon={false} size="sm" />
                </>
              )}
            </div>
          </div>

          {/* Amount */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-900">
              {formatCurrency(expense.amount)}
            </span>

            {/* Actions (show on hover) */}
            {!compact && (
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link
                  href={`/expenses/${expense.id}/edit`}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
                  title="Edit"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </Link>
                <button
                  onClick={() => onDelete(expense.id, expense.description)}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors"
                  title="Delete"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
