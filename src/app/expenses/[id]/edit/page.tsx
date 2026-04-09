'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useExpenses } from '@/lib/hooks/useExpenses';
import { getExpenseById } from '@/lib/storage';
import { Expense, ExpenseFormData } from '@/lib/types';
import ExpenseForm from '@/components/ExpenseForm';

interface Props {
  params: Promise<{ id: string }>;
}

export default function EditExpensePage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const { updateExpense } = useExpenses();
  const [expense, setExpense] = useState<Expense | null | undefined>(undefined);

  useEffect(() => {
    const found = getExpenseById(id);
    setExpense(found);
  }, [id]);

  const handleSubmit = async (data: ExpenseFormData) => {
    updateExpense(id, data);
  };

  if (expense === undefined) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (expense === null) {
    return (
      <div className="max-w-xl text-center py-20">
        <p className="text-slate-500 text-lg">Expense not found.</p>
        <Link href="/expenses" className="btn-primary mt-4 inline-block">
          Back to Expenses
        </Link>
      </div>
    );
  }

  const initialData: ExpenseFormData = {
    date: expense.date,
    amount: expense.amount.toString(),
    category: expense.category,
    description: expense.description,
  };

  return (
    <div className="max-w-xl">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-slate-700">Dashboard</Link>
        <span>›</span>
        <Link href="/expenses" className="hover:text-slate-700">Expenses</Link>
        <span>›</span>
        <span className="text-slate-900 font-medium">Edit Expense</span>
      </nav>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Edit Expense</h1>
        <p className="text-slate-500 text-sm mt-1">Update the details for this expense.</p>
      </div>

      <ExpenseForm
        initialData={initialData}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
      />
    </div>
  );
}
