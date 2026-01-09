
export interface Product {
  id: string;
  sku: string; // Part Number
  quantity: number;
  location: string;
  lastUpdated: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  sku: string;
  action: 'ADD' | 'ISSUE' | 'CREATE' | 'DELETE' | 'IMPORT' | 'BULK_UPDATE';
  amount?: number;
  previousQty?: number;
  newQty?: number;
}

export type ViewMode = 'SEARCH' | 'ADMIN' | 'LOGS' | 'DASHBOARD';
