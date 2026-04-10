'use client';

import { useState, useEffect, useCallback } from 'react';
import { Expense, ExpenseFormData, FilterState, SortField, SortOrder } from '../types';
import {
  getExpenses,
  addExpense as storageAdd,
  updateExpense as storageUpdate,
  deleteExpense as storageDelete,
} from '../storage';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setExpenses(getExpenses());
    setIsLoaded(true);
  }, []);

  const addExpense = useCallback((data: ExpenseFormData): Expense => {
    const newExpense = storageAdd({
      date: data.date,
      amount: parseFloat(data.amount),
      category: data.category,
      description: data.description.trim(),
    });
    setExpenses(getExpenses());
    return newExpense;
  }, []);

  const updateExpense = useCallback((id: string, data: ExpenseFormData): boolean => {
    const updated = storageUpdate(id, {
      date: data.date,
      amount: parseFloat(data.amount),
      category: data.category,
      description: data.description.trim(),
    });
    if (updated) {
      setExpenses(getExpenses());
      return true;
    }
    return false;
  }, []);

  const deleteExpense = useCallback((id: string): boolean => {
    const ok = storageDelete(id);
    if (ok) setExpenses(getExpenses());
    return ok;
  }, []);

  const refresh = useCallback(() => {
    setExpenses(getExpenses());
  }, []);

  return { expenses, isLoaded, addExpense, updateExpense, deleteExpense, refresh };
}

export function useFilteredExpenses(expenses: Expense[], filter: FilterState) {
  return expenses
    .filter((e) => {
      if (filter.category !== 'All' && e.category !== filter.category) return false;
      if (filter.dateFrom && e.date < filter.dateFrom) return false;
      if (filter.dateTo && e.date > filter.dateTo) return false;
      if (filter.search) {
        const q = filter.search.toLowerCase();
        if (
          !e.description.toLowerCase().includes(q) &&
          !e.category.toLowerCase().includes(q) &&
          !e.amount.toString().includes(q)
        ) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (filter.sortField === 'date') {
        cmp = a.date.localeCompare(b.date);
      } else if (filter.sortField === 'amount') {
        cmp = a.amount - b.amount;
      } else if (filter.sortField === 'category') {
        cmp = a.category.localeCompare(b.category);
      } else if (filter.sortField === 'description') {
        cmp = a.description.localeCompare(b.description);
      }
      return filter.sortOrder === 'desc' ? -cmp : cmp;
    });
}
