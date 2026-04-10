'use client';

import { ExportTemplate } from '@/lib/types';

interface ExportTemplateCardProps {
  template: ExportTemplate;
  onExport: (templateId: string) => void;
}

export default function ExportTemplateCard({ template, onExport }: ExportTemplateCardProps) {
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'Never used';
    const date = new Date(dateStr);
    const now = new Date();
    const daysAgo = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (daysAgo === 0) return 'Used today';
    if (daysAgo === 1) return 'Used yesterday';
    return `Used ${daysAgo}d ago`;
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer group">
      <div className="space-y-3">
        {/* Header with icon */}
        <div className="flex items-start justify-between">
          <span className="text-3xl">{template.icon}</span>
          {template.usage > 0 && (
            <span className="bg-indigo-100 text-indigo-700 text-xs font-medium px-2 py-1 rounded">
              {template.usage}x used
            </span>
          )}
        </div>

        {/* Template name and description */}
        <div>
          <h3 className="font-semibold text-slate-900">{template.name}</h3>
          <p className="text-sm text-slate-500 mt-1">{template.description}</p>
        </div>

        {/* Last used info */}
        <div className="text-xs text-slate-400">{formatDate(template.lastUsed)}</div>

        {/* Export button */}
        <button
          onClick={() => onExport(template.id)}
          className="w-full mt-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-medium py-2 rounded-md transition-colors flex items-center justify-center gap-2 group-hover:bg-indigo-200"
        >
          <span>Export</span>
          <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  );
}
