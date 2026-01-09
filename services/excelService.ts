
import { Product } from '../types';

declare const XLSX: any;

export const parseExcel = (file: File): Promise<Partial<Product>[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        // Map various possible headers to our internal SKU, Quantity, Location
        const mappedData = jsonData.map((row: any) => {
          const sku = row.SKU || row['Part Number'] || row.sku || row['SKU Number'] || '';
          const quantity = parseInt(row.Quantity || row.Qty || row.quantity || row.qty || 0);
          const location = row.Location || row.location || row.Bin || row.bin || 'N/A';
          
          return {
            sku: String(sku).trim(),
            quantity: isNaN(quantity) ? 0 : quantity,
            location: String(location).trim()
          };
        }).filter((p: any) => p.sku !== '');

        resolve(mappedData);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

export const exportToExcel = (products: Product[]) => {
  const data = products.map(p => ({
    'Part Number (SKU)': p.sku,
    'Quantity': p.quantity,
    'Location': p.location,
    'Last Updated': p.lastUpdated
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Inventory");
  XLSX.writeFile(workbook, `Inventory_Export_${new Date().toISOString().split('T')[0]}.xlsx`);
};
