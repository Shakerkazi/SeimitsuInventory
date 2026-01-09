
import React, { useState } from 'react';
import { Product } from '../types';

interface InventoryListProps {
  products: Product[];
  onUpdateQty: (id: string, delta: number) => void;
  onBulkUpdate: (id: string, newTotal: number) => void;
  onDelete: (id: string) => void;
}

const InventoryList: React.FC<InventoryListProps> = ({ products, onUpdateQty, onBulkUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [bulkInput, setBulkInput] = useState('');

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-500">
        <div className="bg-gray-100 p-6 rounded-full mb-4">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900">No items found</h3>
        <p className="text-gray-500 mt-2 max-w-xs">Adjust your search or add new products in the Manage tab.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-2 duration-300">
      {products.map((p) => (
        <div key={p.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all duration-300">
          <div className="p-5 flex-1">
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-[10px] font-bold uppercase tracking-wider">Part Number</span>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{p.sku}</h3>
              </div>
              <button onClick={() => onDelete(p.id)} className="text-gray-300 hover:text-red-500 p-1 transition-colors">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-2xl p-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Location</p>
                <p className="text-lg font-semibold text-gray-700">📍 {p.location}</p>
              </div>
              <div className="bg-indigo-50 rounded-2xl p-3">
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Quantity</p>
                <p className="text-2xl font-black text-indigo-700">{p.quantity}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50/50 p-4 border-t border-gray-100 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => onUpdateQty(p.id, -1)}
                className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-xl hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all font-bold"
              >
                -1
              </button>
              <button 
                onClick={() => onUpdateQty(p.id, 1)}
                className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-xl hover:bg-green-50 hover:text-green-600 hover:border-green-200 transition-all font-bold"
              >
                +1
              </button>
              
              <div className="flex-1 flex gap-2">
                {editingId === p.id ? (
                  <>
                    <input 
                      autoFocus
                      type="number" 
                      placeholder="New total"
                      className="w-full bg-white border border-indigo-200 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      value={bulkInput}
                      onChange={(e) => setBulkInput(e.target.value)}
                    />
                    <button 
                      onClick={() => {
                        onBulkUpdate(p.id, parseInt(bulkInput) || 0);
                        setEditingId(null);
                        setBulkInput('');
                      }}
                      className="bg-indigo-600 text-white p-2 rounded-xl"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => setEditingId(p.id)}
                    className="flex-1 bg-white border border-gray-200 text-gray-600 text-xs font-bold py-2 rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all"
                  >
                    CUSTOM UPDATE
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InventoryList;
