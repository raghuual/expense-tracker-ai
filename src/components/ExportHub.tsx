'use client';

import { useState, useMemo } from 'react';
import { Expense, CloudService, ExportJob } from '@/lib/types';
import { getTotalAmount, formatCurrency } from '@/lib/utils';
import ExportTemplateCard from './ExportTemplateCard';
import CloudIntegrationCard from './CloudIntegrationCard';
import ExportHistoryTable from './ExportHistoryTable';

// Mock data
const EXPORT_TEMPLATES = [
  {
    id: 'tax' as const,
    name: 'Tax Report',
    description: 'Categorized expenses for tax filing',
    icon: '📄',
    format: 'excel' as const,
    usage: 12,
    lastUsed: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'monthly' as const,
    name: 'Monthly Summary',
    description: 'Month-over-month comparison',
    icon: '📊',
    format: 'excel' as const,
    usage: 8,
    lastUsed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'category' as const,
    name: 'Category Analysis',
    description: 'Deep dive by category',
    icon: '📈',
    format: 'excel' as const,
    usage: 5,
    lastUsed: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'budget' as const,
    name: 'Budget Comparison',
    description: 'Actual vs budget analysis',
    icon: '💰',
    format: 'excel' as const,
    usage: 3,
    lastUsed: undefined,
  },
];

const CLOUD_INTEGRATIONS = [
  {
    id: '1',
    service: 'email' as const,
    isConnected: true,
    lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    config: { email: 'user@example.com' },
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    service: 'google-sheets' as const,
    isConnected: true,
    lastSync: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    config: { folderId: 'expenses-2026' },
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    service: 'dropbox' as const,
    isConnected: false,
    config: {},
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    service: 'google-drive' as const,
    isConnected: true,
    lastSync: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    config: { folderId: 'Expense Backups' },
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    service: 'onedrive' as const,
    isConnected: false,
    config: {},
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    service: 'slack' as const,
    isConnected: false,
    config: {},
    createdAt: new Date().toISOString(),
  },
];

const EXPORT_HISTORY = [
  {
    id: '1',
    template: 'tax',
    format: 'excel',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 1.9 * 60 * 60 * 1000).toISOString(),
    fileName: 'tax-report-2026-04.xlsx',
    fileSize: 2400000,
    status: 'completed',
    fileUrl: '/downloads/tax-report-2026-04.xlsx',
    cloudDestinations: ['email', 'google-drive'] as unknown as CloudService[],
  },
  {
    id: '2',
    template: 'monthly',
    format: 'excel',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000 + 30 * 1000).toISOString(),
    fileName: 'monthly-summary-apr-2026.xlsx',
    fileSize: 450000,
    status: 'completed',
    fileUrl: '/downloads/monthly-summary-apr-2026.xlsx',
    cloudDestinations: ['google-sheets'] as unknown as CloudService[],
  },
  {
    id: '3',
    template: 'category',
    format: 'json',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 45 * 1000).toISOString(),
    fileName: 'category-analysis-2026.json',
    fileSize: 1200000,
    status: 'completed',
    fileUrl: '/downloads/category-analysis-2026.json',
    cloudDestinations: [],
  },
] as ExportJob[];

const SCHEDULED_EXPORTS = [
  {
    id: '1',
    name: 'Weekly Tax Report',
    template: 'tax' as const,
    frequency: 'weekly' as const,
    time: '09:00',
    destinations: ['email', 'google-drive'] as const,
    isActive: true,
    nextRun: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    lastRun: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    lastStatus: 'success' as const,
    retentionDays: 90,
  },
  {
    id: '2',
    name: 'Monthly Backup',
    template: 'monthly' as const,
    frequency: 'monthly' as const,
    time: '02:00',
    destinations: ['google-drive'] as const,
    isActive: true,
    nextRun: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    lastRun: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    lastStatus: 'success' as const,
    retentionDays: 180,
  },
];

interface ExportHubProps {
  expenses: Expense[];
}

export default function ExportHub({ expenses }: ExportHubProps) {
  const [showNotification, setShowNotification] = useState(false);

  const stats = useMemo(
    () => ({
      filesMade: EXPORT_HISTORY.length,
      filesShared: EXPORT_HISTORY.filter((e) => e.cloudDestinations && e.cloudDestinations.length > 0).length,
      dataExported: EXPORT_HISTORY.reduce((sum, e) => sum + e.fileSize, 0),
      monthExpenses: getTotalAmount(expenses),
    }),
    []
  );

  const handleExport = (templateId: string) => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleDownload = (id: string) => {
    // Simulate download
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const handleShare = (id: string) => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const handleDelete = (id: string) => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const connectedServices = CLOUD_INTEGRATIONS.filter((i) => i.isConnected).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">📊 Export Hub</h1>
          <p className="text-slate-500 mt-1">Manage exports, integrations, and automated backups</p>
        </div>
        <div className="text-right text-sm">
          <div className="text-slate-600">{connectedServices} services connected</div>
          <div className="text-slate-400">Storage: 4.2 GB used</div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
          <div className="text-sm text-blue-600 font-medium">Files Created</div>
          <div className="text-3xl font-bold text-blue-900 mt-1">{stats.filesMade}</div>
          <div className="text-xs text-blue-500 mt-1">all time</div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
          <div className="text-sm text-purple-600 font-medium">Files Shared</div>
          <div className="text-3xl font-bold text-purple-900 mt-1">{stats.filesShared}</div>
          <div className="text-xs text-purple-500 mt-1">shared</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
          <div className="text-sm text-green-600 font-medium">Data Exported</div>
          <div className="text-3xl font-bold text-green-900 mt-1">
            {(stats.dataExported / 1024 / 1024).toFixed(1)}
            <span className="text-lg">MB</span>
          </div>
          <div className="text-xs text-green-500 mt-1">total</div>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
          <div className="text-sm text-amber-600 font-medium">This Month</div>
          <div className="text-2xl font-bold text-amber-900 mt-1">{formatCurrency(stats.monthExpenses)}</div>
          <div className="text-xs text-amber-500 mt-1">spending</div>
        </div>
      </div>

      {/* Export Templates */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">🎯 Export Templates</h2>
          <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">
            View All →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXPORT_TEMPLATES.map((template) => (
            <ExportTemplateCard
              key={template.id}
              template={template}
              onExport={handleExport}
            />
          ))}
        </div>
      </div>

      {/* Cloud Integrations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">☁️ Cloud Integrations</h2>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            + Add Integration
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CLOUD_INTEGRATIONS.map((integration) => (
            <CloudIntegrationCard key={integration.id} integration={integration} />
          ))}
        </div>
      </div>

      {/* Scheduled Exports */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">📅 Scheduled Exports</h2>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            + New Schedule
          </button>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-200">
          {SCHEDULED_EXPORTS.map((schedule) => (
            <div key={schedule.id} className="p-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-semibold text-slate-900">{schedule.name}</div>
                  <div className="text-sm text-slate-500 mt-1">
                    Every {schedule.frequency === 'weekly' ? 'Friday' : 'month'} @ {schedule.time}
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="text-slate-700">
                    {schedule.isActive ? '✓ Active' : '○ Inactive'}
                  </div>
                  <div className="text-slate-400">
                    Next: {new Date(schedule.nextRun || '').toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Export History */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">📑 Recent Exports</h2>
          <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">
            View All →
          </a>
        </div>
        <ExportHistoryTable
          exports={EXPORT_HISTORY}
          onDownload={handleDownload}
          onShare={handleShare}
          onDelete={handleDelete}
        />
      </div>

      {/* Notification */}
      {showNotification && (
        <div className="fixed bottom-4 right-4 bg-indigo-600 text-white px-4 py-3 rounded-lg shadow-lg animate-pulse">
          ✓ Action completed successfully
        </div>
      )}
    </div>
  );
}
