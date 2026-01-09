
import React from 'react';
import { ViewMode } from '../types';

interface HeaderProps {
  view: ViewMode;
  setView: (view: ViewMode) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ view, setView, searchQuery, setSearchQuery }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 md:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Seimitsu</h1>
            <p className="text-[10px] uppercase font-bold text-indigo-500 tracking-widest">Smart Inventory</p>
          </div>
        </div>

        <div className="flex-1 max-w-xl">
          <div className="relative group">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </span>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 sm:text-sm transition-all"
              placeholder="Search Part Number (SKU) or Location..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (view !== 'SEARCH' && e.target.value) setView('SEARCH');
              }}
            />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <button 
            onClick={() => setView('DASHBOARD')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${view === 'DASHBOARD' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setView('SEARCH')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${view === 'SEARCH' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            Inventory
          </button>
          <button 
            onClick={() => setView('ADMIN')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${view === 'ADMIN' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            Manage
          </button>
          <button 
            onClick={() => setView('LOGS')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${view === 'LOGS' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            Logs
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
