'use client';

import { CloudIntegration, CloudService } from '@/lib/types';

interface CloudIntegrationCardProps {
  integration: CloudIntegration;
  onConnect?: (service: CloudService) => void;
  onSettings?: (service: CloudService) => void;
  onDisconnect?: (service: CloudService) => void;
}

const SERVICE_INFO: Record<CloudService, { icon: string; name: string; description: string }> = {
  email: { icon: '✉️', name: 'Email', description: 'Send reports to inbox' },
  'google-sheets': { icon: '📊', name: 'Google Sheets', description: 'Sync to spreadsheet' },
  'google-drive': { icon: '☁️', name: 'Google Drive', description: 'Cloud storage backup' },
  dropbox: { icon: '📦', name: 'Dropbox', description: 'Dropbox storage' },
  onedrive: { icon: '🪟', name: 'OneDrive', description: 'Microsoft cloud' },
  slack: { icon: '💬', name: 'Slack', description: 'Send to Slack' },
  zapier: { icon: '⚡', name: 'Zapier', description: '1000+ apps' },
};

export default function CloudIntegrationCard({
  integration,
  onConnect,
  onSettings,
  onDisconnect,
}: CloudIntegrationCardProps) {
  const info = SERVICE_INFO[integration.service];
  const formatSyncTime = (dateStr?: string) => {
    if (!dateStr) return 'Never synced';
    const date = new Date(dateStr);
    const now = new Date();
    const minsAgo = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    if (minsAgo < 60) return `${minsAgo}m ago`;
    const hoursAgo = Math.floor(minsAgo / 60);
    if (hoursAgo < 24) return `${hoursAgo}h ago`;
    const daysAgo = Math.floor(hoursAgo / 24);
    return `${daysAgo}d ago`;
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow">
      <div className="space-y-3">
        {/* Header with status */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{info.icon}</span>
            <div>
              <h3 className="font-semibold text-slate-900">{info.name}</h3>
              <p className="text-sm text-slate-500">{info.description}</p>
            </div>
          </div>
          {/* Status indicator */}
          <div className="flex flex-col items-center gap-1">
            <div
              className={`w-3 h-3 rounded-full ${
                integration.isConnected ? 'bg-green-500' : 'bg-slate-300'
              }`}
            />
            <span className="text-xs text-slate-500 whitespace-nowrap">
              {integration.isConnected ? 'Connected' : 'Offline'}
            </span>
          </div>
        </div>

        {/* Sync info */}
        {integration.isConnected && (
          <div className="text-xs text-slate-400">Last sync: {formatSyncTime(integration.lastSync)}</div>
        )}

        {/* Action buttons */}
        <div className="flex gap-2 pt-2">
          {!integration.isConnected ? (
            <button
              onClick={() => onConnect?.(integration.service)}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 rounded transition-colors"
            >
              Connect
            </button>
          ) : (
            <>
              <button
                onClick={() => onSettings?.(integration.service)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium py-2 rounded transition-colors"
              >
                Settings
              </button>
              <button
                onClick={() => onDisconnect?.(integration.service)}
                className="px-3 bg-slate-100 hover:bg-red-100 text-slate-700 hover:text-red-700 text-sm font-medium py-2 rounded transition-colors"
                title="Disconnect"
              >
                ✕
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
