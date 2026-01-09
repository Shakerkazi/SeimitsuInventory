
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Product, ActivityLog, ViewMode } from './types';
import { parseExcel, exportToExcel } from './services/excelService';
import Dashboard from './components/Dashboard';
import InventoryList from './components/InventoryList';
import AdminPanel from './components/AdminPanel';
import ActivityLogs from './components/ActivityLogs';
import Header from './components/Header';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [view, setView] = useState<ViewMode>('DASHBOARD');
  const [searchQuery, setSearchQuery] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from Local Storage
  useEffect(() => {
    const savedProducts = localStorage.getItem('seimitsu_inventory');
    const savedLogs = localStorage.getItem('seimitsu_logs');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedLogs) setLogs(JSON.parse(savedLogs));
    setIsInitialized(true);
  }, []);

  // Sync to Local Storage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('seimitsu_inventory', JSON.stringify(products));
      localStorage.setItem('seimitsu_logs', JSON.stringify(logs));
    }
  }, [products, logs, isInitialized]);

  const addLog = useCallback((log: Omit<ActivityLog, 'id' | 'timestamp'>) => {
    const newLog: ActivityLog = {
      ...log,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    setLogs(prev => [newLog, ...prev].slice(0, 500)); // Keep last 500 logs
  }, []);

  const handleUpdateQuantity = (id: string, delta: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        const newQty = Math.max(0, p.quantity + delta);
        if (p.quantity !== newQty) {
          addLog({
            sku: p.sku,
            action: delta > 0 ? 'ADD' : 'ISSUE',
            amount: Math.abs(delta),
            previousQty: p.quantity,
            newQty: newQty
          });
        }
        return { ...p, quantity: newQty, lastUpdated: new Date().toISOString() };
      }
      return p;
    }));
  };

  const handleBulkUpdate = (id: string, newTotal: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        addLog({
          sku: p.sku,
          action: 'BULK_UPDATE',
          previousQty: p.quantity,
          newQty: newTotal
        });
        return { ...p, quantity: newTotal, lastUpdated: new Date().toISOString() };
      }
      return p;
    }));
  };

  const handleDeleteProduct = (id: string) => {
    const p = products.find(item => item.id === id);
    if (p && confirm(`Delete SKU ${p.sku}?`)) {
      setProducts(prev => prev.filter(item => item.id !== id));
      addLog({ sku: p.sku, action: 'DELETE' });
    }
  };

  const handleAddProduct = (newProduct: Omit<Product, 'id' | 'lastUpdated'>) => {
    const existing = products.find(p => p.sku.toLowerCase() === newProduct.sku.toLowerCase());
    if (existing) {
      alert("A product with this SKU already exists.");
      return;
    }
    const product: Product = {
      ...newProduct,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString()
    };
    setProducts(prev => [product, ...prev]);
    addLog({ sku: product.sku, action: 'CREATE' });
  };

  const handleImport = async (file: File, mode: 'APPEND' | 'REPLACE') => {
    try {
      const importedData = await parseExcel(file);
      const timestamp = new Date().toISOString();
      const newProducts: Product[] = importedData.map((p, idx) => ({
        id: `import-${Date.now()}-${idx}`,
        sku: p.sku || 'UNKNOWN',
        quantity: p.quantity || 0,
        location: p.location || 'N/A',
        lastUpdated: timestamp
      }));

      if (mode === 'REPLACE') {
        setProducts(newProducts);
      } else {
        // Simple append - could be smarter and merge by SKU
        setProducts(prev => {
          const merged = [...prev];
          newProducts.forEach(np => {
            const index = merged.findIndex(p => p.sku.toLowerCase() === np.sku.toLowerCase());
            if (index > -1) {
              merged[index] = { ...merged[index], quantity: np.quantity, location: np.location, lastUpdated: timestamp };
            } else {
              merged.push(np);
            }
          });
          return merged;
        });
      }
      addLog({ sku: 'MULTIPLE', action: 'IMPORT', amount: newProducts.length });
      alert(`Imported ${newProducts.length} items successfully.`);
    } catch (err) {
      console.error(err);
      alert("Failed to import Excel file. Check format.");
    }
  };

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products;
    const q = searchQuery.toLowerCase();
    return products.filter(p => 
      p.sku.toLowerCase().includes(q) || 
      p.location.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Header view={view} setView={setView} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <main className="max-w-7xl mx-auto px-4 py-6 md:px-8">
        {view === 'DASHBOARD' && (
          <Dashboard products={products} logs={logs} setView={setView} />
        )}
        
        {view === 'SEARCH' && (
          <InventoryList 
            products={filteredProducts} 
            onUpdateQty={handleUpdateQuantity}
            onBulkUpdate={handleBulkUpdate}
            onDelete={handleDeleteProduct}
          />
        )}

        {view === 'ADMIN' && (
          <AdminPanel 
            onImport={handleImport} 
            onExport={() => exportToExcel(products)}
            onAdd={handleAddProduct}
            productsCount={products.length}
            onClear={() => {
               if(confirm("DANGER: Clear all data?")) {
                 setProducts([]);
                 setLogs([]);
                 localStorage.clear();
               }
            }}
          />
        )}

        {view === 'LOGS' && (
          <ActivityLogs logs={logs} />
        )}
      </main>

      {/* Mobile Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center md:hidden glass-effect z-50">
        <button onClick={() => setView('DASHBOARD')} className={`flex flex-col items-center ${view === 'DASHBOARD' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          <span className="text-[10px] mt-1 font-medium">Home</span>
        </button>
        <button onClick={() => setView('SEARCH')} className={`flex flex-col items-center ${view === 'SEARCH' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <span className="text-[10px] mt-1 font-medium">Search</span>
        </button>
        <button onClick={() => setView('ADMIN')} className={`flex flex-col items-center ${view === 'ADMIN' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
          <span className="text-[10px] mt-1 font-medium">Manage</span>
        </button>
        <button onClick={() => setView('LOGS')} className={`flex flex-col items-center ${view === 'LOGS' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span className="text-[10px] mt-1 font-medium">Logs</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
