
import React from 'react';
import { ActivityLog } from '../types';

interface ActivityLogsProps {
  logs: ActivityLog[];
}

const ActivityLogs: React.FC<ActivityLogsProps> = ({ logs }) => {
  if (logs.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400 animate-in fade-in duration-500">
        <svg className="w-16 h-16 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <p className="text-xl font-medium">No activity history yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 border-b border-gray-50 bg-gray-50/50">
        <h3 className="text-xl font-bold text-gray-900">System Activity Logs</h3>
        <p className="text-sm text-gray-500">Historical timeline of stock adjustments and imports</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-bold tracking-widest">
              <th className="px-6 py-4">Time</th>
              <th className="px-6 py-4">Action</th>
              <th className="px-6 py-4">SKU / Item</th>
              <th className="px-6 py-4">Adjustment</th>
              <th className="px-6 py-4">Final Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-xs font-semibold text-gray-900">{new Date(log.timestamp).toLocaleDateString()}</p>
                  <p className="text-[10px] text-gray-400">{new Date(log.timestamp).toLocaleTimeString()}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${
                    log.action === 'ADD' ? 'bg-green-100 text-green-700' :
                    log.action === 'ISSUE' ? 'bg-red-100 text-red-700' :
                    log.action === 'IMPORT' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {log.action}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-gray-900">{log.sku}</p>
                </td>
                <td className="px-6 py-4">
                  {log.amount !== undefined ? (
                    <p className={`text-sm font-black ${log.action === 'ISSUE' ? 'text-red-600' : 'text-green-600'}`}>
                      {log.action === 'ISSUE' ? '-' : '+'}{log.amount}
                    </p>
                  ) : (
                    <span className="text-gray-300">--</span>
                  )}
                </td>
                <td className="px-6 py-4">
                   <p className="text-sm font-mono text-gray-600">{log.newQty !== undefined ? log.newQty : '--'}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogs;
