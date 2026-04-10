export type Category =
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Health'
  | 'Other';

export const CATEGORIES: Category[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Health',
  'Other',
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: '#F59E0B',
  Transportation: '#3B82F6',
  Entertainment: '#8B5CF6',
  Shopping: '#EC4899',
  Bills: '#EF4444',
  Health: '#10B981',
  Other: '#6B7280',
};

export const CATEGORY_BG: Record<Category, string> = {
  Food: 'bg-amber-100 text-amber-800',
  Transportation: 'bg-blue-100 text-blue-800',
  Entertainment: 'bg-purple-100 text-purple-800',
  Shopping: 'bg-pink-100 text-pink-800',
  Bills: 'bg-red-100 text-red-800',
  Health: 'bg-emerald-100 text-emerald-800',
  Other: 'bg-gray-100 text-gray-800',
};

export const CATEGORY_ICONS: Record<Category, string> = {
  Food: '🍔',
  Transportation: '🚗',
  Entertainment: '🎬',
  Shopping: '🛍️',
  Bills: '📄',
  Health: '💊',
  Other: '📦',
};

export interface Expense {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  category: Category;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseFormData {
  date: string;
  amount: string;
  category: Category;
  description: string;
}

export interface ExpenseFormErrors {
  date?: string;
  amount?: string;
  category?: string;
  description?: string;
}

export interface MonthlySummary {
  month: string; // YYYY-MM
  label: string; // "Jan 2024"
  total: number;
}

export interface CategorySummary {
  category: Category;
  total: number;
  count: number;
  percentage: number;
}

export type SortField = 'date' | 'amount' | 'category' | 'description';
export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  search: string;
  category: Category | 'All';
  dateFrom: string;
  dateTo: string;
  sortField: SortField;
  sortOrder: SortOrder;
}

// Export Hub Types
export type TemplateType = 'tax' | 'monthly' | 'category' | 'budget' | 'custom';
export type CloudService = 'email' | 'google-sheets' | 'google-drive' | 'dropbox' | 'onedrive' | 'slack' | 'zapier';
export type ExportStatus = 'completed' | 'pending' | 'failed' | 'syncing';

export interface ExportTemplate {
  id: TemplateType;
  name: string;
  description: string;
  icon: string;
  format: 'csv' | 'json' | 'excel' | 'pdf';
  usage: number; // count of times used
  lastUsed?: string; // ISO timestamp
}

export interface SharedLink {
  token: string;
  createdAt: string;
  expiresAt?: string;
  viewCount: number;
  permissions: 'view' | 'download';
}

export interface ExportJob {
  id: string;
  template: TemplateType;
  format: 'csv' | 'json' | 'excel' | 'pdf';
  createdAt: string;
  completedAt?: string;
  fileName: string;
  fileSize: number;
  status: ExportStatus;
  fileUrl: string;
  sharedLink?: SharedLink;
  cloudDestinations?: CloudService[];
}

export interface CloudIntegration {
  id: string;
  service: CloudService;
  isConnected: boolean;
  lastSync?: string;
  config: {
    email?: string;
    folderId?: string;
    channelId?: string;
  };
  createdAt: string;
}

export interface ScheduledExport {
  id: string;
  name: string;
  template: TemplateType;
  frequency: 'daily' | 'weekly' | 'monthly';
  time: string; // HH:MM format
  destinations: CloudService[];
  isActive: boolean;
  nextRun?: string;
  lastRun?: string;
  lastStatus?: 'success' | 'failed';
  retentionDays: number;
}
