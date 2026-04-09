'use client';

import Link from 'next/link';
import { useExpenses } from '@/lib/hooks/useExpenses';
import { ExpenseFormData } from '@/lib/types';
import ExpenseForm from '@/components/ExpenseForm';

export default function NewExpensePage() {
  const { addExpense } = useExpenses();

  const handleSubmit = async (data: ExpenseFormData) => {
    addExpense(data);
  };

  return (
    <div className="max-w-xl">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-slate-700">Dashboard</Link>
        <span>›</span>
        <Link href="/expenses" className="hover:text-slate-700">Expenses</Link>
        <span>›</span>
        <span className="text-slate-900 font-medium">New Expense</span>
      </nav>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Add Expense</h1>
        <p className="text-slate-500 text-sm mt-1">Record a new expense to track your spending.</p>
      </div>

      <ExpenseForm onSubmit={handleSubmit} submitLabel="Add Expense" />
    </div>
  );
}
