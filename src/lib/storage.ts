import { Expense } from './types';

const STORAGE_KEY = 'expense-tracker-expenses';

export function getExpenses(): Expense[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getSeedData();
    return JSON.parse(raw) as Expense[];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function addExpense(expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>): Expense {
  const expenses = getExpenses();
  const newExpense: Expense = {
    ...expense,
    id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveExpenses([newExpense, ...expenses]);
  return newExpense;
}

export function updateExpense(id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>): Expense | null {
  const expenses = getExpenses();
  const idx = expenses.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  const updated: Expense = {
    ...expenses[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  expenses[idx] = updated;
  saveExpenses(expenses);
  return updated;
}

export function deleteExpense(id: string): boolean {
  const expenses = getExpenses();
  const filtered = expenses.filter((e) => e.id !== id);
  if (filtered.length === expenses.length) return false;
  saveExpenses(filtered);
  return true;
}

export function getExpenseById(id: string): Expense | null {
  const expenses = getExpenses();
  return expenses.find((e) => e.id === id) ?? null;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// Seed data so the app looks good on first load
function getSeedData(): Expense[] {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;

  const pad = (n: number) => String(n).padStart(2, '0');
  const date = (daysAgo: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };

  const seed: Expense[] = [
    { id: '1', date: date(1), amount: 42.5, category: 'Food', description: 'Grocery run at Whole Foods', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '2', date: date(2), amount: 12.99, category: 'Entertainment', description: 'Netflix subscription', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '3', date: date(3), amount: 85.0, category: 'Transportation', description: 'Monthly transit pass', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '4', date: date(4), amount: 156.32, category: 'Shopping', description: 'Amazon order – home supplies', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '5', date: date(5), amount: 1200.0, category: 'Bills', description: 'Monthly rent', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '6', date: date(6), amount: 28.75, category: 'Food', description: 'Dinner at Thai Kitchen', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '7', date: date(8), amount: 45.0, category: 'Health', description: 'Pharmacy – prescriptions', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '8', date: date(10), amount: 9.99, category: 'Entertainment', description: 'Spotify subscription', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '9', date: date(12), amount: 34.5, category: 'Food', description: 'Coffee shop & lunch', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '10', date: date(14), amount: 220.0, category: 'Bills', description: 'Electricity bill', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '11', date: date(18), amount: 67.89, category: 'Shopping', description: 'New running shoes', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '12', date: date(20), amount: 18.5, category: 'Transportation', description: 'Uber rides', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '13', date: date(25), amount: 120.0, category: 'Health', description: 'Gym membership', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '14', date: date(30), amount: 55.0, category: 'Food', description: 'Weekly groceries', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '15', date: date(35), amount: 89.99, category: 'Entertainment', description: 'Concert tickets', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '16', date: date(40), amount: 14.5, category: 'Food', description: 'Fast food lunch', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '17', date: date(45), amount: 200.0, category: 'Shopping', description: 'Clothing haul', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: '18', date: date(50), amount: 75.0, category: 'Bills', description: 'Internet bill', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  saveExpenses(seed);
  return seed;
}
