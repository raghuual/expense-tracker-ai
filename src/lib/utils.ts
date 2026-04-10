import { Expense, MonthlySummary, CategorySummary, Category, CATEGORY_COLORS } from './types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateShort(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function getTodayString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMonthString(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function getMonthLabel(monthStr: string): string {
  const [year, month] = monthStr.split('-').map(Number);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function getMonthShortLabel(monthStr: string): string {
  const [year, month] = monthStr.split('-').map(Number);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString('en-US', { month: 'short' });
}

export function getCurrentMonthExpenses(expenses: Expense[]): Expense[] {
  const currentMonth = getMonthString();
  return expenses.filter((e) => e.date.startsWith(currentMonth));
}

export function getTotalAmount(expenses: Expense[]): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}

export function getMonthlySummaries(expenses: Expense[], months = 6): MonthlySummary[] {
  const now = new Date();
  const summaries: MonthlySummary[] = [];

  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthStr = getMonthString(d);
    const monthExpenses = expenses.filter((e) => e.date.startsWith(monthStr));
    summaries.push({
      month: monthStr,
      label: getMonthShortLabel(monthStr),
      total: getTotalAmount(monthExpenses),
    });
  }

  return summaries;
}

export function getCategorySummaries(expenses: Expense[]): CategorySummary[] {
  const total = getTotalAmount(expenses);
  const byCategory: Partial<Record<Category, { total: number; count: number }>> = {};

  for (const expense of expenses) {
    const cat = expense.category;
    if (!byCategory[cat]) byCategory[cat] = { total: 0, count: 0 };
    byCategory[cat]!.total += expense.amount;
    byCategory[cat]!.count += 1;
  }

  return Object.entries(byCategory)
    .map(([category, data]) => ({
      category: category as Category,
      total: data!.total,
      count: data!.count,
      percentage: total > 0 ? (data!.total / total) * 100 : 0,
    }))
    .sort((a, b) => b.total - a.total);
}

export function getTopCategory(expenses: Expense[]): Category | null {
  if (expenses.length === 0) return null;
  const summaries = getCategorySummaries(expenses);
  return summaries[0]?.category ?? null;
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ['Date', 'Amount', 'Category', 'Description'];
  const rows = expenses.map((e) => [
    e.date,
    e.amount.toFixed(2),
    e.category,
    `"${e.description.replace(/"/g, '""')}"`,
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `expenses-${getTodayString()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

// Generate SVG donut chart data
export interface DonutSlice {
  category: Category;
  percentage: number;
  color: string;
  total: number;
  offset: number; // dashoffset
}

export function getDonutSlices(summaries: CategorySummary[], circumference: number): DonutSlice[] {
  let accumulated = 0;
  return summaries.map((s) => {
    const offset = -(accumulated / 100) * circumference;
    accumulated += s.percentage;
    return {
      category: s.category,
      percentage: s.percentage,
      color: CATEGORY_COLORS[s.category],
      total: s.total,
      offset,
    };
  });
}
