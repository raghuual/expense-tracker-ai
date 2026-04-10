'use client';

import { ExportJob } from '@/lib/types';

interface ExportHistoryTableProps {
  exports: ExportJob[];
  onDownload: (id: string) => void;
  onShare: (id: string) => void;
  onDelete: (id: string) => void;
}

const TEMPLATE_NAMES: Record<string, string> = {
  tax: '📄 Tax Report',
  monthly: '📊 Monthly',
  category: '📈 Category',
  budget: '💰 Budget',
  custom: '⚙️ Custom',
};

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 10) / 10 + ' ' + sizes[i];
};

const formatTime = (dateStr: string) => {
  const date = new Date(dateStr);
  const now = new Date();
  const minsAgo = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  if (minsAgo < 60) return `${minsAgo}m ago`;
  const hoursAgo = Math.floor(minsAgo / 60);
  if (hoursAgo < 24) return `${hoursAgo}h ago`;
  const daysAgo = Math.floor(hoursAgo / 24);
  return `${daysAgo}d ago`;
};

export default function ExportHistoryTable({
  exports,
  onDownload,
  onShare,
  onDelete,
}: ExportHistoryTableProps) {
  if (exports.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-8 text-center">
        <p className="text-slate-500">No exports yet. Create your first export to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Date</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Template</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Format</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Size</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Status</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {exports.map((exp) => (
              <tr key={exp.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-slate-700">{formatTime(exp.createdAt)}</td>
                <td className="px-4 py-3 text-slate-700">{TEMPLATE_NAMES[exp.template]}</td>
                <td className="px-4 py-3 text-slate-700 uppercase font-medium">{exp.format}</td>
                <td className="px-4 py-3 text-slate-600">{formatFileSize(exp.fileSize)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      exp.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : exp.status === 'failed'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {exp.status.charAt(0).toUpperCase() + exp.status.slice(1)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onDownload(exp.id)}
                      className="p-1 text-slate-600 hover:text-indigo-600 transition-colors"
                      title="Download"
                    >
                      📥
                    </button>
                    <button
                      onClick={() => onShare(exp.id)}
                      className="p-1 text-slate-600 hover:text-indigo-600 transition-colors"
                      title="Share"
                    >
                      🔗
                    </button>
                    <button
                      onClick={() => onDelete(exp.id)}
                      className="p-1 text-slate-600 hover:text-red-600 transition-colors"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
