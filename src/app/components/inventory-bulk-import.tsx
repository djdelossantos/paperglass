import { useState, useRef } from 'react';
import { X, Upload, Download, FileSpreadsheet, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import * as XLSX from 'xlsx';

interface ImportedProduct {
  sku: string;
  name: string;
  category: string;
  unitPrice: number;
  stockQty: number;
  reorderPoint: number;
  supplier?: string;
  notes?: string;
}

interface ValidationResult {
  valid: ImportedProduct[];
  warnings: { row: number; message: string; data: any }[];
  errors: { row: number; message: string; data: any }[];
}

interface InventoryBulkImportProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (products: ImportedProduct[]) => void;
}

export function InventoryBulkImport({ isOpen, onClose, onImport }: InventoryBulkImportProps) {
  const [step, setStep] = useState<'upload' | 'preview'>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const downloadTemplate = () => {
    // Create template data
    const template = [
      {
        'SKU*': 'SHP001',
        'Product Name*': 'Keratin Shampoo',
        'Category*': 'Hair Care',
        'Unit Price*': 450,
        'Stock Qty': 24,
        'Reorder Point': 10,
        'Supplier': 'BeautyPro',
        'Notes': '500ml bottle'
      },
      {
        'SKU*': 'CON002',
        'Product Name*': 'Argan Conditioner',
        'Category*': 'Hair Care',
        'Unit Price*': 380,
        'Stock Qty': 18,
        'Reorder Point': 8,
        'Supplier': 'BeautyPro',
        'Notes': '300ml bottle'
      },
      {
        'SKU*': 'CLR003',
        'Product Name*': 'Hair Color - Blonde',
        'Category*': 'Color',
        'Unit Price*': 850,
        'Stock Qty': 12,
        'Reorder Point': 5,
        'Supplier': 'ColorTech',
        'Notes': 'Professional grade'
      },
    ];

    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(template);
    
    // Set column widths
    ws['!cols'] = [
      { wch: 12 }, // SKU
      { wch: 25 }, // Product Name
      { wch: 15 }, // Category
      { wch: 12 }, // Unit Price
      { wch: 12 }, // Stock Qty
      { wch: 15 }, // Reorder Point
      { wch: 15 }, // Supplier
      { wch: 20 }, // Notes
    ];

    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Inventory');

    // Download
    XLSX.writeFile(wb, 'inventory_template.xlsx');
  };

  const validateData = (data: any[]): ValidationResult => {
    const valid: ImportedProduct[] = [];
    const warnings: { row: number; message: string; data: any }[] = [];
    const errors: { row: number; message: string; data: any }[] = [];

    data.forEach((row, index) => {
      const rowNum = index + 2; // +2 because Excel starts at 1 and has header row
      
      // Required fields
      const sku = row['SKU*'] || row['SKU'];
      const name = row['Product Name*'] || row['Product Name'];
      const category = row['Category*'] || row['Category'];
      const unitPrice = row['Unit Price*'] || row['Unit Price'];

      // Optional fields
      const stockQty = row['Stock Qty'] || 0;
      const reorderPoint = row['Reorder Point'] || 0;
      const supplier = row['Supplier'] || '';
      const notes = row['Notes'] || '';

      // Validate required fields
      if (!sku) {
        errors.push({ row: rowNum, message: 'Missing SKU', data: row });
        return;
      }
      if (!name) {
        errors.push({ row: rowNum, message: 'Missing Product Name', data: row });
        return;
      }
      if (!category) {
        errors.push({ row: rowNum, message: 'Missing Category', data: row });
        return;
      }
      if (!unitPrice || isNaN(Number(unitPrice))) {
        errors.push({ row: rowNum, message: 'Invalid or missing Unit Price', data: row });
        return;
      }

      // Warnings
      if (!stockQty || stockQty === 0) {
        warnings.push({ row: rowNum, message: 'Stock quantity is 0', data: row });
      }
      if (!reorderPoint || reorderPoint === 0) {
        warnings.push({ row: rowNum, message: 'Reorder point not set', data: row });
      }

      // Valid product
      valid.push({
        sku: String(sku).trim(),
        name: String(name).trim(),
        category: String(category).trim(),
        unitPrice: Number(unitPrice),
        stockQty: Number(stockQty) || 0,
        reorderPoint: Number(reorderPoint) || 0,
        supplier: supplier ? String(supplier).trim() : undefined,
        notes: notes ? String(notes).trim() : undefined,
      });
    });

    return { valid, warnings, errors };
  };

  const handleFileSelect = (file: File) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        if (jsonData.length === 0) {
          alert('The file is empty. Please add products to import.');
          return;
        }

        const result = validateData(jsonData);
        setValidationResult(result);
        setStep('preview');
      } catch (error) {
        alert('Error reading file. Please make sure it\'s a valid Excel file.');
        console.error(error);
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.csv'))) {
      handleFileSelect(file);
    } else {
      alert('Please upload an Excel file (.xlsx, .xls) or CSV file.');
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleImport = () => {
    if (validationResult && validationResult.valid.length > 0) {
      onImport(validationResult.valid);
      handleClose();
    }
  };

  const handleClose = () => {
    setStep('upload');
    setValidationResult(null);
    setIsDragging(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[95vh] sm:max-h-[85vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <div className="flex-1 min-w-0 pr-4">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 truncate">Import Products</h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-2">
              {step === 'upload' ? 'Upload your Excel or CSV file to import products' : 'Review and confirm import'}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {step === 'upload' && (
            <div className="space-y-4 sm:space-y-6">
              {/* Download Template */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
                <div className="flex items-start gap-2 sm:gap-3">
                  <FileSpreadsheet className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-blue-900 mb-1 text-sm sm:text-base">Need a template?</h3>
                    <p className="text-xs sm:text-sm text-blue-800 mb-3">
                      Download our Excel template with sample data and required columns.
                    </p>
                    <button
                      onClick={downloadTemplate}
                      className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-md text-xs sm:text-sm font-medium hover:bg-blue-700 transition-colors w-full sm:w-auto justify-center"
                    >
                      <Download className="w-4 h-4" />
                      Download Template
                    </button>
                  </div>
                </div>
              </div>

              {/* Upload Area */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-4 sm:p-6 text-center transition-colors ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Upload className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 ${isDragging ? 'text-blue-600' : 'text-gray-400'}`} />
                <p className="text-sm sm:text-base font-medium text-gray-900 mb-2 px-2">
                  Drag and drop your Excel file here
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">or</p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 sm:px-5 py-2 bg-white border border-gray-300 rounded-md text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors w-full sm:w-auto"
                >
                  Choose File
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
                <p className="text-xs text-gray-500 mt-3">
                  .xlsx, .xls, .csv • Max 1000 rows
                </p>
              </div>

              {/* Instructions */}
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                <h3 className="font-medium text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">Instructions:</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5 flex-shrink-0">•</span>
                    <span><strong>Required:</strong> SKU, Product Name, Category, Unit Price</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5 flex-shrink-0">•</span>
                    <span><strong>Optional:</strong> Stock Qty, Reorder Point, Supplier, Notes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5 flex-shrink-0">•</span>
                    <span>Use the template file to ensure correct format</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5 flex-shrink-0">•</span>
                    <span>Duplicate SKUs will update existing products</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {step === 'preview' && validationResult && (
            <div className="space-y-4 sm:space-y-6">
              {/* Summary */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-2 sm:p-4">
                  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                    <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 flex-shrink-0" />
                    <div className="text-center sm:text-left">
                      <div className="text-xl sm:text-2xl font-bold text-green-900">{validationResult.valid.length}</div>
                      <div className="text-xs sm:text-sm text-green-700">Ready</div>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 sm:p-4">
                  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                    <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600 flex-shrink-0" />
                    <div className="text-center sm:text-left">
                      <div className="text-xl sm:text-2xl font-bold text-yellow-900">{validationResult.warnings.length}</div>
                      <div className="text-xs sm:text-sm text-yellow-700">Warnings</div>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-2 sm:p-4">
                  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                    <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 flex-shrink-0" />
                    <div className="text-center sm:text-left">
                      <div className="text-xl sm:text-2xl font-bold text-red-900">{validationResult.errors.length}</div>
                      <div className="text-xs sm:text-sm text-red-700">Errors</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Errors */}
              {validationResult.errors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-red-900 mb-2 text-sm sm:text-base">
                        {validationResult.errors.length} error(s) found
                      </h3>
                      <div className="space-y-2 max-h-32 sm:max-h-40 overflow-y-auto">
                        {validationResult.errors.slice(0, 5).map((error, idx) => (
                          <div key={idx} className="text-xs sm:text-sm text-red-800">
                            <strong>Row {error.row}:</strong> {error.message}
                          </div>
                        ))}
                        {validationResult.errors.length > 5 && (
                          <div className="text-xs sm:text-sm text-red-700 italic">
                            ...and {validationResult.errors.length - 5} more errors
                          </div>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-red-700 mt-3">
                        Please fix these errors in your Excel file and re-upload.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Warnings */}
              {validationResult.warnings.length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 sm:p-4">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-yellow-900 mb-2 text-sm sm:text-base">
                        {validationResult.warnings.length} warning(s)
                      </h3>
                      <div className="space-y-2 max-h-32 sm:max-h-40 overflow-y-auto">
                        {validationResult.warnings.slice(0, 5).map((warning, idx) => (
                          <div key={idx} className="text-xs sm:text-sm text-yellow-800">
                            <strong>Row {warning.row}:</strong> {warning.message}
                          </div>
                        ))}
                        {validationResult.warnings.length > 5 && (
                          <div className="text-xs sm:text-sm text-yellow-700 italic">
                            ...and {validationResult.warnings.length - 5} more warnings
                          </div>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-yellow-700 mt-3">
                        You can proceed with import, but review these items.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Preview Table */}
              {validationResult.valid.length > 0 && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-3 text-sm sm:text-base">
                    Preview (first 10 items)
                  </h3>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs sm:text-sm">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
                            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Category</th>
                            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Stock</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {validationResult.valid.slice(0, 10).map((product, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-900 font-mono text-xs">{product.sku}</td>
                              <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-900 text-xs sm:text-sm">{product.name}</td>
                              <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm hidden sm:table-cell">{product.category}</td>
                              <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-900 text-xs sm:text-sm">₱{product.unitPrice.toLocaleString()}</td>
                              <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm hidden sm:table-cell">{product.stockQty}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {validationResult.valid.length > 10 && (
                      <div className="bg-gray-50 px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-600 border-t border-gray-200">
                        ...and {validationResult.valid.length - 10} more products
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
          {step === 'preview' && (
            <button
              onClick={() => {
                setStep('upload');
                setValidationResult(null);
              }}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors order-2 sm:order-1"
            >
              ← Back
            </button>
          )}
          
          <div className="flex gap-2 sm:gap-3 order-1 sm:order-2">
            <button
              onClick={handleClose}
              className="flex-1 sm:flex-none px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            {step === 'preview' && (
              <button
                onClick={handleImport}
                disabled={!validationResult || validationResult.valid.length === 0}
                className="flex-1 sm:flex-none px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span className="hidden sm:inline">Import {validationResult?.valid.length || 0} Products</span>
                <span className="sm:hidden">Import ({validationResult?.valid.length || 0})</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}