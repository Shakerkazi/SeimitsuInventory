
import React from 'react';
import { Product, ActivityLog, ViewMode } from '../types';

interface DashboardProps {
  products: Product[];
  logs: ActivityLog[];
  setView: (view: ViewMode) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ products, logs, setView }) => {
  const totalItems = products.length;
  const totalStock = products.reduce((acc, p) => acc + p.quantity, 0);
  const lowStockThreshold = 10;
  const lowStockItems = products.filter(p => p.quantity <= lowStockThreshold);
  const recentLogs = logs.slice(0, 5);

  const stats = [
    { label: 'Total SKUs', value: totalItems, color: 'blue', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
    { label: 'Total Quantity', value: totalStock, color: 'indigo', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { label: 'Low Stock Items', value: lowStockItems.length, color: 'red', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 bg-${stat.color}-50 text-${stat.color}-600`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon} />
              </svg>
            </div>
            <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
            <h4 className="font-bold text-gray-900">Recent Activity</h4>
            <button onClick={() => setView('LOGS')} className="text-sm text-indigo-600 font-semibold hover:underline">View All</button>
          </div>
          <div className="divide-y divide-gray-50">
            {recentLogs.length > 0 ? recentLogs.map(log => (
              <div key={log.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
                    log.action === 'ISSUE' ? 'bg-red-50 text-red-600' : 
                    log.action === 'ADD' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-600'
                  }`}>
                    {log.action === 'ADD' ? 'IN' : log.action === 'ISSUE' ? 'OUT' : 'ACT'}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">SKU: {log.sku}</p>
                    <p className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleTimeString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${log.action === 'ISSUE' ? 'text-red-600' : log.action === 'ADD' ? 'text-green-600' : 'text-gray-900'}`}>
                    {log.amount ? `${log.action === 'ISSUE' ? '-' : '+'}${log.amount}` : log.action}
                  </p>
                  <p className="text-[10px] text-gray-400">Bal: {log.newQty}</p>
                </div>
              </div>
            )) : (
              <div className="p-10 text-center text-gray-400">No recent activity recorded.</div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
            <h4 className="font-bold text-gray-900">Low Stock Alerts</h4>
            <span className="bg-red-50 text-red-600 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">Attention Required</span>
          </div>
          <div className="divide-y divide-gray-50 overflow-y-auto max-h-[400px]">
            {lowStockItems.length > 0 ? lowStockItems.map(p => (
              <div key={p.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{p.sku}</p>
                  <p className="text-xs text-gray-500">📍 {p.location}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-red-600">{p.quantity} units left</span>
                  <div className="w-24 bg-gray-100 h-1.5 rounded-full mt-2">
                    <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${(p.quantity / lowStockThreshold) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            )) : (
              <div className="p-10 text-center text-gray-400">Stock levels are healthy.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
