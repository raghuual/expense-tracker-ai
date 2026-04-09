'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useExpenses } from '@/lib/hooks/useExpenses';
import {
  formatCurrency,
  getTotalAmount,
  getCurrentMonthExpenses,
  getMonthlySummaries,
  getCategorySummaries,
  getTopCategory,
  exportToCSV,
} from '@/lib/utils';
import { CATEGORY_ICONS } from '@/lib/types';
import SummaryCard from '@/components/SummaryCard';
import DonutChart from '@/components/DonutChart';
import BarChart from '@/components/BarChart';
import ExpenseList from '@/components/ExpenseList';
import DeleteModal from '@/components/DeleteModal';

export default function DashboardPage() {
  const { expenses, isLoaded, deleteExpense } = useExpenses();
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; description: string } | null>(null);

  const thisMonth = useMemo(() => getCurrentMonthExpenses(expenses), [expenses]);
  const totalAll = useMemo(() => getTotalAmount(expenses), [expenses]);
  const totalMonth = useMemo(() => getTotalAmount(thisMonth), [thisMonth]);
  const monthlySummaries = useMemo(() => getMonthlySummaries(expenses, 6), [expenses]);
  const categorySummaries = useMemo(() => getCategorySummaries(thisMonth), [thisMonth]);
  const topCategory = useMemo(() => getTopCategory(thisMonth), [thisMonth]);
  const recentExpenses = useMemo(() => expenses.slice(0, 5), [expenses]);

  const avgPerDay = useMemo(() => {
    const today = new Date();
    const dayOfMonth = today.getDate();
    return dayOfMonth > 0 ? totalMonth / dayOfMonth : 0;
  }, [totalMonth]);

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
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-0.5">Your financial overview at a glance</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportToCSV(expenses)}
            className="btn-secondary text-sm flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export CSV
          </button>
          <Link href="/expenses/new" className="btn-primary text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Expense
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard
          title="Total Spending"
          value={formatCurrency(totalAll)}
          subtitle={`${expenses.length} expenses`}
          iconBg="bg-indigo-50"
          icon={
            <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        />
        <SummaryCard
          title="This Month"
          value={formatCurrency(totalMonth)}
          subtitle={`${thisMonth.length} transactions`}
          iconBg="bg-emerald-50"
          icon={
            <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
        <SummaryCard
          title="Daily Average"
          value={formatCurrency(avgPerDay)}
          subtitle="this month"
          iconBg="bg-amber-50"
          icon={
            <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        <SummaryCard
          title="Top Category"
          value={topCategory ? `${CATEGORY_ICONS[topCategory]} ${topCategory}` : '—'}
          subtitle={
            topCategory
              ? formatCurrency(categorySummaries.find((c) => c.category === topCategory)?.total ?? 0)
              : 'No data yet'
          }
          iconBg="bg-purple-50"
          icon={
            <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          }
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Spending Bar Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-slate-900">Monthly Spending</h2>
              <p className="text-xs text-slate-400 mt-0.5">Last 6 months</p>
            </div>
          </div>
          <BarChart summaries={monthlySummaries} />
        </div>

        {/* Category Breakdown Donut */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-slate-900">Category Breakdown</h2>
              <p className="text-xs text-slate-400 mt-0.5">This month</p>
            </div>
          </div>
          <DonutChart summaries={categorySummaries} total={totalMonth} />
        </div>
      </div>

      {/* Recent Expenses */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold text-slate-900">Recent Expenses</h2>
            <p className="text-xs text-slate-400 mt-0.5">Your 5 latest transactions</p>
          </div>
          <Link href="/expenses" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            View all →
          </Link>
        </div>
        <ExpenseList
          expenses={recentExpenses}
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
