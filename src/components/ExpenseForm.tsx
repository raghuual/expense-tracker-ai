'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ExpenseFormData, ExpenseFormErrors, CATEGORIES, Category, CATEGORY_ICONS } from '@/lib/types';
import { getTodayString } from '@/lib/utils';

interface Props {
  initialData?: ExpenseFormData;
  onSubmit: (data: ExpenseFormData) => void | Promise<void>;
  submitLabel?: string;
  isLoading?: boolean;
}

function validate(data: ExpenseFormData): ExpenseFormErrors {
  const errors: ExpenseFormErrors = {};
  if (!data.date) errors.date = 'Date is required';
  if (!data.amount) {
    errors.amount = 'Amount is required';
  } else if (isNaN(parseFloat(data.amount)) || parseFloat(data.amount) <= 0) {
    errors.amount = 'Enter a valid amount greater than 0';
  } else if (parseFloat(data.amount) > 1_000_000) {
    errors.amount = 'Amount is too large';
  }
  if (!data.description.trim()) {
    errors.description = 'Description is required';
  } else if (data.description.trim().length > 200) {
    errors.description = 'Description must be under 200 characters';
  }
  return errors;
}

const defaultData: ExpenseFormData = {
  date: getTodayString(),
  amount: '',
  category: 'Food',
  description: '',
};

export default function ExpenseForm({ initialData, onSubmit, submitLabel = 'Save Expense', isLoading = false }: Props) {
  const router = useRouter();
  const [data, setData] = useState<ExpenseFormData>(initialData ?? defaultData);
  const [errors, setErrors] = useState<ExpenseFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ExpenseFormData, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (field: keyof ExpenseFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setData((prev) => ({ ...prev, [field]: e.target.value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
    // Clear error on change
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleBlur = (field: keyof ExpenseFormData) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validate(data);
    setErrors((prev) => ({ ...prev, [field]: errs[field] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(data);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setTouched({ date: true, amount: true, category: true, description: true });
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(data);
      setSuccess(true);
      setTimeout(() => router.push('/expenses'), 800);
    } catch {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="card p-10 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <p className="text-xl font-semibold text-slate-900">Saved!</p>
          <p className="text-slate-500 text-sm mt-1">Redirecting to expenses…</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 space-y-5">
      {/* Date & Amount row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Date */}
        <div>
          <label className="label" htmlFor="date">
            Date <span className="text-red-400">*</span>
          </label>
          <input
            id="date"
            type="date"
            className={`input ${touched.date && errors.date ? 'border-red-400 focus:ring-red-400' : ''}`}
            value={data.date}
            onChange={set('date')}
            onBlur={handleBlur('date')}
            max={getTodayString()}
          />
          {touched.date && errors.date && <p className="error-text">{errors.date}</p>}
        </div>

        {/* Amount */}
        <div>
          <label className="label" htmlFor="amount">
            Amount <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">$</span>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              className={`input pl-8 ${touched.amount && errors.amount ? 'border-red-400 focus:ring-red-400' : ''}`}
              value={data.amount}
              onChange={set('amount')}
              onBlur={handleBlur('amount')}
            />
          </div>
          {touched.amount && errors.amount && <p className="error-text">{errors.amount}</p>}
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="label">
          Category <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setData((prev) => ({ ...prev, category: cat }));
                setTouched((prev) => ({ ...prev, category: true }));
              }}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 ${
                data.category === cat
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-200'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>{CATEGORY_ICONS[cat]}</span>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="label" htmlFor="description">
          Description <span className="text-red-400">*</span>
        </label>
        <textarea
          id="description"
          rows={3}
          placeholder="What did you spend on?"
          className={`input resize-none ${touched.description && errors.description ? 'border-red-400 focus:ring-red-400' : ''}`}
          value={data.description}
          onChange={set('description')}
          onBlur={handleBlur('description')}
          maxLength={200}
        />
        <div className="flex justify-between mt-1">
          {touched.description && errors.description ? (
            <p className="error-text">{errors.description}</p>
          ) : (
            <span />
          )}
          <span className="text-xs text-slate-400">{data.description.length}/200</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-secondary flex-1"
          disabled={submitting}
        >
          Cancel
        </button>
        <button type="submit" className="btn-primary flex-1" disabled={submitting || isLoading}>
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Saving…
            </span>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
}
