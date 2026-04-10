'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useExpenses, useFilteredExpenses } from '@/lib/hooks/useExpenses';
import { CATEGORIES, Category, FilterState, SortField } from '@/lib/types';
import { formatCurrency, getTotalAmount, exportToCSV, getTodayString } from '@/lib/utils';
import ExpenseList from '@/components/ExpenseList';
import DeleteModal from '@/components/DeleteModal';
import CategoryBadge from '@/components/CategoryBadge';

const DEFAULT_FILTER: FilterState = {
  search: '',
  category: 'All',
  dateFrom: '',
  dateTo: '',
  sortField: 'date',
  sortOrder: 'desc',
};

export default function ExpensesPage() {
  const { expenses, isLoaded, deleteExpense } = useExpenses();
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; description: string } | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useFilteredExpenses(expenses, filter);
  const totalFiltered = useMemo(() => getTotalAmount(filtered), [filtered]);

  const setField = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const toggleSort = (field: SortField) => {
    setFilter((prev) => ({
      ...prev,
      sortField: field,
      sortOrder: prev.sortField === field && prev.sortOrder === 'desc' ? 'asc' : 'desc',
    }));
  };

  const hasActiveFilters =
    filter.search || filter.category !== 'All' || filter.dateFrom || filter.dateTo;

  const resetFilters = () => setFilter(DEFAULT_FILTER);

  const handleDeleteRequest = (id: string, description: string) => {
    setDeleteTarget({ id, description });
  };

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      deleteExpense(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Expenses</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {expenses.length} total · {formatCurrency(getTotalAmount(expenses))} all time
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportToCSV(filtered)}
            className="btn-secondary text-sm flex items-center gap-2"
            title="Export filtered expenses as CSV"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <Link href="/expenses/new" className="btn-primary text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">Add Expense</span>
            <span className="sm:hidden">Add</span>
          </Link>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="card p-4 space-y-3">
        <div className="flex gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search expenses…"
              className="input pl-10"
              value={filter.search}
              onChange={(e) => setField('search', e.target.value)}
            />
          </div>
          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={`btn-secondary flex items-center gap-2 text-sm ${showFilters ? 'ring-2 ring-indigo-200 border-indigo-300' : ''}`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
            {hasActiveFilters && (
              <span className="w-2 h-2 bg-indigo-500 rounded-full" />
            )}
          </button>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="border-t border-slate-100 pt-3 space-y-3">
            {/* Category filter */}
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Category</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setField('category', 'All')}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-all ${
                    filter.category === 'All'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  All
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setField('category', cat)}
                    className={`transition-all ${
                      filter.category === cat ? 'ring-2 ring-indigo-400 ring-offset-1' : ''
                    }`}
                  >
                    <CategoryBadge category={cat} size="sm" />
                  </button>
                ))}
              </div>
            </div>

            {/* Date range */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label text-xs">From</label>
                <input
                  type="date"
                  className="input text-sm"
                  value={filter.dateFrom}
                  onChange={(e) => setField('dateFrom', e.target.value)}
                  max={filter.dateTo || getTodayString()}
                />
              </div>
              <div>
                <label className="label text-xs">To</label>
                <input
                  type="date"
                  className="input text-sm"
                  value={filter.dateTo}
                  onChange={(e) => setField('dateTo', e.target.value)}
                  min={filter.dateFrom}
                  max={getTodayString()}
                />
              </div>
            </div>

            {/* Sort */}
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Sort by</p>
              <div className="flex flex-wrap gap-2">
                {(['date', 'amount', 'category', 'description'] as SortField[]).map((field) => (
                  <button
                    key={field}
                    onClick={() => toggleSort(field)}
                    className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-all flex items-center gap-1 ${
                      filter.sortField === field
                        ? 'bg-slate-800 text-white border-slate-800'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                    {filter.sortField === field && (
                      <span>{filter.sortOrder === 'desc' ? '↓' : '↑'}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button onClick={resetFilters} className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">
                ✕ Clear all filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results summary */}
      {(hasActiveFilters || filter.search) && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>
            Showing <span className="font-semibold text-slate-900">{filtered.length}</span> of {expenses.length} expenses
          </span>
          <span className="font-semibold text-slate-900">{formatCurrency(totalFiltered)}</span>
        </div>
      )}

      {/* Expense list */}
      <div className="card p-4">
        <ExpenseList
          expenses={filtered}
          onDelete={handleDeleteRequest}
          compact={false}
        />
      </div>

      <DeleteModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        description={deleteTarget?.description ?? ''}
      />
    </div>
  );
}
