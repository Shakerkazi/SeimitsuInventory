
import React, { useState } from 'react';
import { Product } from '../types';

interface AdminPanelProps {
  onImport: (file: File, mode: 'APPEND' | 'REPLACE') => void;
  onExport: () => void;
  onAdd: (product: Omit<Product, 'id' | 'lastUpdated'>) => void;
  onClear: () => void;
  productsCount: number;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onImport, onExport, onAdd, onClear, productsCount }) => {
  const [newSku, setNewSku] = useState('');
  const [newQty, setNewQty] = useState(0);
  const [newLoc, setNewLoc] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, mode: 'APPEND' | 'REPLACE') => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file, mode);
      e.target.value = ''; // Reset input
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSku || !newLoc) return;
    onAdd({ sku: newSku, quantity: newQty, location: newLoc });
    setNewSku('');
    setNewQty(0);
    setNewLoc('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Import / Export Section */}
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-green-50 p-3 rounded-2xl text-green-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Excel Data Tools</h3>
              <p className="text-sm text-gray-500">Sync with local files</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 relative group">
              <input 
                type="file" 
                accept=".xlsx, .xls, .csv"
                onChange={(e) => handleFileChange(e, 'APPEND')}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="text-center space-y-1">
                <p className="text-sm font-bold text-gray-700 group-hover:text-indigo-600 transition-colors">Click or Drag to Import (Merge)</p>
                <p className="text-[10px] text-gray-400">Supports .xlsx, .csv</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => onExport()}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-2xl font-bold text-sm hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                Export Excel
              </button>
              <div className="relative flex-1 group">
                 <input 
                    type="file" 
                    accept=".xlsx, .xls, .csv"
                    onChange={(e) => handleFileChange(e, 'REPLACE')}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <button className="w-full bg-white border border-yellow-300 text-yellow-600 py-3 rounded-2xl font-bold text-sm hover:bg-yellow-50 transition-colors">
                    Replace All Data
                  </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-red-50 p-6 rounded-3xl border border-red-100">
           <h4 className="text-red-700 font-bold mb-2">Danger Zone</h4>
           <p className="text-red-600 text-sm mb-4">Clearing inventory will permanently delete all {productsCount} records from local storage.</p>
           <button 
            onClick={onClear}
            className="w-full bg-red-600 text-white py-2 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors"
           >
             Clear All Inventory
           </button>
        </div>
      </div>

      {/* Manual Add Section */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Add New SKU</h3>
            <p className="text-sm text-gray-500">Manual inventory creation</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Part Number / SKU</label>
            <input 
              required
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white focus:border-indigo-500 transition-all"
              placeholder="e.g. SN-80012-X"
              value={newSku}
              onChange={(e) => setNewSku(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Location</label>
              <input 
                required
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white focus:border-indigo-500 transition-all"
                placeholder="e.g. A1-R2-S3"
                value={newLoc}
                onChange={(e) => setNewLoc(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Initial Qty</label>
              <input 
                type="number"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white focus:border-indigo-500 transition-all"
                value={newQty}
                onChange={(e) => setNewQty(parseInt(e.target.value) || 0)}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all mt-4"
          >
            Create Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminPanel;
