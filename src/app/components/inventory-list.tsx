import { DashboardLayout } from './dashboard-layout';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, AlertTriangle, Package, TrendingUp, Download, Filter, MapPin, Upload, FileSpreadsheet, ChevronDown } from 'lucide-react';
import { useBranch } from '../contexts/branch-context';
import { InventoryBulkImport } from './inventory-bulk-import';
import { InventoryAnalyticsDashboard } from './inventory-analytics-dashboard';
import * as XLSX from 'xlsx';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  unit: string;
  usageFrequency: 'high' | 'medium' | 'low';
  lastRestocked: string;
  supplier: string;
  costPerUnit: number;
  alertStatus: 'critical' | 'low' | 'good';
  branchId?: string;
  branchName?: string;
}

// Branch-specific inventory data
const branchInventory = {
  makati: [
    {
      id: '1-makati',
      name: 'Shampoo Professional',
      category: 'Hair Care',
      currentStock: 8,
      minStock: 15,
      unit: 'bottles',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-01-28',
      supplier: 'Beauty Supply Co.',
      costPerUnit: 24.99,
      alertStatus: 'low' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '2-makati',
      name: 'Conditioner Deluxe',
      category: 'Hair Care',
      currentStock: 0,
      minStock: 10,
      unit: 'bottles',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-01-15',
      supplier: 'Beauty Supply Co.',
      costPerUnit: 26.99,
      alertStatus: 'critical' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '3-makati',
      name: 'Hair Color - Blonde 10',
      category: 'Hair Coloring',
      currentStock: 5,
      minStock: 12,
      unit: 'tubes',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-01-20',
      supplier: 'ProColor Ltd.',
      costPerUnit: 18.50,
      alertStatus: 'low' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '4-makati',
      name: 'Hair Color - Brown 5',
      category: 'Hair Coloring',
      currentStock: 18,
      minStock: 10,
      unit: 'tubes',
      usageFrequency: 'medium' as const,
      lastRestocked: '2026-02-01',
      supplier: 'ProColor Ltd.',
      costPerUnit: 18.50,
      alertStatus: 'good' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '5-makati',
      name: 'Developer 20 Vol',
      category: 'Hair Coloring',
      currentStock: 25,
      minStock: 15,
      unit: 'bottles',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-02-03',
      supplier: 'ProColor Ltd.',
      costPerUnit: 12.99,
      alertStatus: 'good' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '6-makati',
      name: 'Nail Polish - Red',
      category: 'Nail Care',
      currentStock: 12,
      minStock: 8,
      unit: 'bottles',
      usageFrequency: 'medium' as const,
      lastRestocked: '2026-01-25',
      supplier: 'Nail Express',
      costPerUnit: 8.99,
      alertStatus: 'good' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '7-makati',
      name: 'Nail Polish Remover',
      category: 'Nail Care',
      currentStock: 6,
      minStock: 10,
      unit: 'bottles',
      usageFrequency: 'medium' as const,
      lastRestocked: '2026-01-18',
      supplier: 'Nail Express',
      costPerUnit: 6.50,
      alertStatus: 'low' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '8-makati',
      name: 'Cotton Pads',
      category: 'Supplies',
      currentStock: 150,
      minStock: 100,
      unit: 'packs',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-02-02',
      supplier: 'General Supply Inc.',
      costPerUnit: 4.99,
      alertStatus: 'good' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '9-makati',
      name: 'Foil Sheets',
      category: 'Supplies',
      currentStock: 45,
      minStock: 30,
      unit: 'rolls',
      usageFrequency: 'medium' as const,
      lastRestocked: '2026-01-30',
      supplier: 'General Supply Inc.',
      costPerUnit: 12.99,
      alertStatus: 'good' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '10-makati',
      name: 'Disposable Gloves',
      category: 'Supplies',
      currentStock: 8,
      minStock: 20,
      unit: 'boxes',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-01-10',
      supplier: 'General Supply Inc.',
      costPerUnit: 15.99,
      alertStatus: 'low' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '11-makati',
      name: 'Styling Gel',
      category: 'Hair Care',
      currentStock: 22,
      minStock: 12,
      unit: 'jars',
      usageFrequency: 'medium' as const,
      lastRestocked: '2026-02-04',
      supplier: 'Beauty Supply Co.',
      costPerUnit: 16.99,
      alertStatus: 'good' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
    {
      id: '12-makati',
      name: 'Heat Protectant Spray',
      category: 'Hair Care',
      currentStock: 14,
      minStock: 10,
      unit: 'bottles',
      usageFrequency: 'low' as const,
      lastRestocked: '2026-02-01',
      supplier: 'Beauty Supply Co.',
      costPerUnit: 19.99,
      alertStatus: 'good' as const,
      branchId: 'makati',
      branchName: 'Main Branch - Makati',
    },
  ],
  bgc: [
    {
      id: '1-bgc',
      name: 'Shampoo Professional',
      category: 'Hair Care',
      currentStock: 15,
      minStock: 15,
      unit: 'bottles',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-02-01',
      supplier: 'Beauty Supply Co.',
      costPerUnit: 24.99,
      alertStatus: 'good' as const,
      branchId: 'bgc',
      branchName: 'BGC Branch',
    },
    {
      id: '2-bgc',
      name: 'Conditioner Deluxe',
      category: 'Hair Care',
      currentStock: 12,
      minStock: 10,
      unit: 'bottles',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-02-02',
      supplier: 'Beauty Supply Co.',
      costPerUnit: 26.99,
      alertStatus: 'good' as const,
      branchId: 'bgc',
      branchName: 'BGC Branch',
    },
  ],
  qc: [
    {
      id: '1-qc',
      name: 'Shampoo Professional',
      category: 'Hair Care',
      currentStock: 10,
      minStock: 15,
      unit: 'bottles',
      usageFrequency: 'high' as const,
      lastRestocked: '2026-01-30',
      supplier: 'Beauty Supply Co.',
      costPerUnit: 24.99,
      alertStatus: 'low' as const,
      branchId: 'qc',
      branchName: 'QC Branch',
    },
  ],
};

// Full inventory for single-branch view
const mockInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Shampoo Professional',
    category: 'Hair Care',
    currentStock: 8,
    minStock: 15,
    unit: 'bottles',
    usageFrequency: 'high' as const,
    lastRestocked: '2026-01-28',
    supplier: 'Beauty Supply Co.',
    costPerUnit: 24.99,
    alertStatus: 'low' as const,
  },
  {
    id: '2',
    name: 'Conditioner Deluxe',
    category: 'Hair Care',
    currentStock: 0,
    minStock: 10,
    unit: 'bottles',
    usageFrequency: 'high' as const,
    lastRestocked: '2026-01-15',
    supplier: 'Beauty Supply Co.',
    costPerUnit: 26.99,
    alertStatus: 'critical' as const,
  },
  {
    id: '3',
    name: 'Hair Color - Blonde 10',
    category: 'Hair Coloring',
    currentStock: 5,
    minStock: 12,
    unit: 'tubes',
    usageFrequency: 'high' as const,
    lastRestocked: '2026-01-20',
    supplier: 'ProColor Ltd.',
    costPerUnit: 18.50,
    alertStatus: 'low' as const,
  },
  {
    id: '4',
    name: 'Hair Color - Brown 5',
    category: 'Hair Coloring',
    currentStock: 18,
    minStock: 10,
    unit: 'tubes',
    usageFrequency: 'medium' as const,
    lastRestocked: '2026-02-01',
    supplier: 'ProColor Ltd.',
    costPerUnit: 18.50,
    alertStatus: 'good' as const,
  },
  {
    id: '5',
    name: 'Developer 20 Vol',
    category: 'Hair Coloring',
    currentStock: 25,
    minStock: 15,
    unit: 'bottles',
    usageFrequency: 'high' as const,
    lastRestocked: '2026-02-03',
    supplier: 'ProColor Ltd.',
    costPerUnit: 12.99,
    alertStatus: 'good' as const,
  },
  {
    id: '6',
    name: 'Nail Polish - Red',
    category: 'Nail Care',
    currentStock: 12,
    minStock: 8,
    unit: 'bottles',
    usageFrequency: 'medium' as const,
    lastRestocked: '2026-01-25',
    supplier: 'Nail Express',
    costPerUnit: 8.99,
    alertStatus: 'good' as const,
  },
  {
    id: '7',
    name: 'Nail Polish Remover',
    category: 'Nail Care',
    currentStock: 6,
    minStock: 10,
    unit: 'bottles',
    usageFrequency: 'medium' as const,
    lastRestocked: '2026-01-18',
    supplier: 'Nail Express',
    costPerUnit: 6.50,
    alertStatus: 'low' as const,
  },
  {
    id: '8',
    name: 'Cotton Pads',
    category: 'Supplies',
    currentStock: 150,
    minStock: 100,
    unit: 'packs',
    usageFrequency: 'high' as const,
    lastRestocked: '2026-02-02',
    supplier: 'General Supply Inc.',
    costPerUnit: 4.99,
    alertStatus: 'good' as const,
  },
  {
    id: '9',
    name: 'Foil Sheets',
    category: 'Supplies',
    currentStock: 45,
    minStock: 30,
    unit: 'rolls',
    usageFrequency: 'medium' as const,
    lastRestocked: '2026-01-30',
    supplier: 'General Supply Inc.',
    costPerUnit: 12.99,
    alertStatus: 'good' as const,
  },
  {
    id: '10',
    name: 'Disposable Gloves',
    category: 'Supplies',
    currentStock: 8,
    minStock: 20,
    unit: 'boxes',
    usageFrequency: 'high' as const,
    lastRestocked: '2026-01-10',
    supplier: 'General Supply Inc.',
    costPerUnit: 15.99,
    alertStatus: 'low' as const,
  },
  {
    id: '11',
    name: 'Styling Gel',
    category: 'Hair Care',
    currentStock: 22,
    minStock: 12,
    unit: 'jars',
    usageFrequency: 'medium' as const,
    lastRestocked: '2026-02-04',
    supplier: 'Beauty Supply Co.',
    costPerUnit: 16.99,
    alertStatus: 'good' as const,
  },
  {
    id: '12',
    name: 'Heat Protectant Spray',
    category: 'Hair Care',
    currentStock: 14,
    minStock: 10,
    unit: 'bottles',
    usageFrequency: 'low' as const,
    lastRestocked: '2026-02-01',
    supplier: 'Beauty Supply Co.',
    costPerUnit: 19.99,
    alertStatus: 'good' as const,
  },
];

const categories = ['All', 'Hair Care', 'Hair Coloring', 'Nail Care', 'Supplies'];

export function InventoryList() {
  const { isAllBranches, currentBranch } = useBranch();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAlert, setFilterAlert] = useState<'all' | 'alerts'>('all');
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [showImportModal, setShowImportModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  // Load user role from localStorage
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  }, []);

  // Determine permissions based on role
  const isOwner = userRole === 'owner';
  const isManager = userRole === 'manager';
  const isStaff = userRole === 'staff';
  const canEdit = isManager; // Only managers can edit
  const canViewAnalytics = isOwner; // Only owners see analytics dashboard

  // Determine which inventory to show based on mode
  const inventory = isAllBranches 
    ? aggregateInventoryAcrossBranches() 
    : getBranchSpecificInventory();

  const toggleRow = (itemId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedRows(newExpanded);
  };

  function aggregateInventoryAcrossBranches(): InventoryItem[] {
    const aggregated: { [key: string]: InventoryItem & { branches?: { name: string; stock: number; status: 'critical' | 'low' | 'good' }[] } } = {};
    
    // Aggregate stock from all branches
    Object.values(branchInventory).flat().forEach((item) => {
      if (!aggregated[item.name]) {
        aggregated[item.name] = {
          ...item,
          id: item.name.toLowerCase().replace(/\s+/g, '-'),
          currentStock: 0,
          branchId: undefined,
          branchName: 'All Branches',
          branches: [],
        };
      }
      aggregated[item.name].currentStock += item.currentStock;
      
      // Add branch-level data
      aggregated[item.name].branches!.push({
        name: item.branchName || item.branchId || 'Unknown',
        stock: item.currentStock,
        status: item.alertStatus
      });
    });

    // Recalculate alert status - if ANY branch is critical/low, show that
    return Object.values(aggregated).map(item => {
      const hasCritical = item.branches?.some(b => b.status === 'critical');
      const hasLow = item.branches?.some(b => b.status === 'low');
      
      return {
        ...item,
        alertStatus: 
          hasCritical ? 'critical' as const :
          hasLow ? 'low' as const :
          item.currentStock < item.minStock ? 'low' as const :
          'good' as const
      };
    });
  }

  function getBranchSpecificInventory(): InventoryItem[] {
    if (!currentBranch) return mockInventory;
    
    const branchKey = currentBranch.id as keyof typeof branchInventory;
    return branchInventory[branchKey] || mockInventory;
  }

  const filteredInventory = inventory.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAlert = filterAlert === 'all' || (filterAlert === 'alerts' && item.alertStatus !== 'good');
    return matchesCategory && matchesSearch && matchesAlert;
  });

  const criticalCount = inventory.filter(i => i.alertStatus === 'critical').length;
  const lowCount = inventory.filter(i => i.alertStatus === 'low').length;
  const totalValue = inventory.reduce((sum, item) => sum + (item.currentStock * item.costPerUnit), 0);

  const getUsageFrequencyBadge = (frequency: string) => {
    switch (frequency) {
      case 'high':
        return <span className="inline-flex px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded">High</span>;
      case 'medium':
        return <span className="inline-flex px-2 py-1 text-xs font-medium text-yellow-700 bg-yellow-100 rounded">Med</span>;
      case 'low':
        return <span className="inline-flex px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded">Low</span>;
    }
  };

  const getStockStatusBadge = (item: InventoryItem) => {
    if (item.alertStatus === 'critical') {
      return <span className="inline-flex px-2 py-1 text-xs font-semibold text-red-700 bg-red-100 rounded">Out</span>;
    }
    
    if (item.alertStatus === 'low') {
      return <span className="inline-flex px-2 py-1 text-xs font-semibold text-orange-700 bg-orange-100 rounded">Low</span>;
    }
    
    return <span className="inline-flex px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded">OK</span>;
  };

  const handleExport = () => {
    // Prepare data for export
    const exportData = filteredInventory.map(item => ({
      'SKU': item.id,
      'Product Name': item.name,
      'Category': item.category,
      'Unit Price': item.costPerUnit,
      'Stock Qty': item.currentStock,
      'Reorder Point': item.minStock,
      'Supplier': item.supplier,
      'Usage Frequency': item.usageFrequency,
      'Alert Status': item.alertStatus,
      'Last Restocked': item.lastRestocked,
    }));

    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(exportData);
    
    // Set column widths
    ws['!cols'] = [
      { wch: 15 }, // SKU
      { wch: 25 }, // Product Name
      { wch: 15 }, // Category
      { wch: 12 }, // Unit Price
      { wch: 12 }, // Stock Qty
      { wch: 15 }, // Reorder Point
      { wch: 20 }, // Supplier
      { wch: 15 }, // Usage Frequency
      { wch: 12 }, // Alert Status
      { wch: 15 }, // Last Restocked
    ];

    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Inventory');

    // Download
    const filename = `inventory_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
  };

  const handleImport = (products: any[]) => {
    console.log('Importing products:', products);
    // In real app: Send to backend API
    alert(`Successfully imported ${products.length} products!`);
    // Refresh inventory or update state
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Inventory</h1>
              <p className="text-sm text-gray-600 mt-1">
                {inventory.length} total products
              </p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={handleExport}
                className="hidden sm:flex px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <Download className="w-4 h-4 inline mr-2" />
                Export
              </button>
              
              {/* Add Product Dropdown - Only for Managers */}
              {canEdit && (
                <div className="relative">
                  <button 
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Product</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {showDropdown && (
                    <>
                      {/* Backdrop */}
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setShowDropdown(false)}
                      />
                      
                      {/* Dropdown Menu */}
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                        <button 
                          onClick={() => {
                            setShowDropdown(false);
                            // Navigate to add product page
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                        >
                          <Plus className="w-4 h-4 text-gray-400" />
                          <div>
                            <div className="font-medium">Add Single Product</div>
                            <div className="text-xs text-gray-500">Manual entry form</div>
                          </div>
                        </button>
                        
                        <div className="border-t border-gray-200 my-1" />
                        
                        <button 
                          onClick={() => {
                            setShowDropdown(false);
                            setShowImportModal(true);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                        >
                          <Upload className="w-4 h-4 text-blue-600" />
                          <div>
                            <div className="font-medium">Import from Excel</div>
                            <div className="text-xs text-gray-500">Bulk upload</div>
                          </div>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Analytics Dashboard - Only for Owners */}
        {canViewAnalytics && (
          <div className="mb-6">
            <InventoryAnalyticsDashboard inventory={inventory} isAllBranches={isAllBranches} />
          </div>
        )}

        {/* Alerts Summary - Hide for Owners (already in analytics) */}
        {!canViewAnalytics && (criticalCount > 0 || lowCount > 0) && (
          <div className="mb-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex flex-col sm:flex-row items-start gap-3">
              <div className="flex items-start gap-3 flex-1">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-medium text-orange-900 mb-1">Inventory Alerts</div>
                  <div className="text-sm text-orange-800">
                    {criticalCount > 0 && <span className="font-medium">{criticalCount} out of stock</span>}
                    {criticalCount > 0 && lowCount > 0 && <span>, </span>}
                    {lowCount > 0 && <span className="font-medium">{lowCount} low stock</span>}
                    {' '}items need attention
                  </div>
                </div>
              </div>
              <button
                onClick={() => setFilterAlert('alerts')}
                className="w-full sm:w-auto px-4 py-2 bg-orange-600 text-white rounded-md text-sm font-medium hover:bg-orange-700 active:scale-95 transition-all"
              >
                View Alerts
              </button>
            </div>
          </div>
        )}

        {/* Stats - Hide for Owners (already in analytics) */}
        {!canViewAnalytics && (
          <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              <div className="text-xs text-gray-600 mb-0">Total Products</div>
              <div className="text-2xl font-semibold text-gray-900">{inventory.length}</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              <div className="text-xs text-gray-600 mb-0">Critical Alerts</div>
              <div className="text-2xl font-semibold text-red-600">{criticalCount}</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              <div className="text-xs text-gray-600 mb-0">Low Stock Alerts</div>
              <div className="text-2xl font-semibold text-orange-600">{lowCount}</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              <div className="text-xs text-gray-600 mb-0">Total Value</div>
              <div className="text-2xl font-semibold text-gray-900">₱{totalValue.toFixed(2)}</div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilterAlert('all')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filterAlert === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setFilterAlert('alerts')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filterAlert === 'alerts'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <AlertTriangle className="w-4 h-4 inline mr-1" />
              Need Restock
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex gap-6 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </nav>
        </div>

        {/* Inventory Table */}
        <>
          {/* Mobile: Card Layout */}
          <div className="md:hidden space-y-3">
            {filteredInventory.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-lg border p-4 ${
                  item.alertStatus === 'critical'
                    ? 'border-red-300 bg-red-50'
                    : item.alertStatus === 'low'
                    ? 'border-orange-300 bg-orange-50'
                    : 'border-gray-200'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/inventory/${item.id}`}
                      className="font-semibold text-gray-900 hover:text-blue-600 block truncate"
                    >
                      {item.name}
                    </Link>
                    <div className="text-xs text-gray-500 mt-0.5">{item.category}</div>
                  </div>
                  {getStockStatusBadge(item)}
                </div>

                {/* Stock Info */}
                <div className="grid grid-cols-3 gap-3 mb-3 p-3 bg-white rounded-lg border border-gray-200">
                  <div className="text-center">
                    <div className="text-xs text-gray-500 mb-1">Current</div>
                    <div className="text-lg font-bold text-gray-900">{item.currentStock}</div>
                    <div className="text-xs text-gray-500">{item.unit}</div>
                  </div>
                  <div className="text-center border-l border-r border-gray-200">
                    <div className="text-xs text-gray-500 mb-1">Min Stock</div>
                    <div className="text-lg font-bold text-gray-900">{item.minStock}</div>
                    <div className="text-xs text-gray-500">{item.unit}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-500 mb-1">Usage</div>
                    <div className="flex justify-center mt-1">
                      {getUsageFrequencyBadge(item.usageFrequency)}
                    </div>
                  </div>
                </div>

                {/* Branch Breakdown for Executive Mode */}
                {isAllBranches && (item as any).branches && (
                  <div className="mb-3">
                    <button
                      onClick={() => toggleRow(item.id)}
                      className="w-full px-3 py-2 bg-blue-50 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-100 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      {expandedRows.has(item.id) ? '▼' : '►'} 
                      <span>View {(item as any).branches.length} Branch Locations</span>
                    </button>
                    
                    {expandedRows.has(item.id) && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg space-y-2">
                        {(item as any).branches.map((branch: any, idx: number) => (
                          <div key={idx} className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-700">{branch.name}</span>
                            </div>
                            <span className={`text-sm font-semibold ${
                              branch.status === 'critical' ? 'text-red-600' :
                              branch.status === 'low' ? 'text-orange-600' :
                              'text-green-600'
                            }`}>
                              {branch.stock}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Supplier & Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div>
                    <div className="text-xs text-gray-500">Supplier</div>
                    <div className="text-sm font-medium text-gray-900">{item.supplier}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Restock button - Only for Managers */}
                    {canEdit && item.alertStatus !== 'good' && (
                      <button className="px-3 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all">
                        Restock
                      </button>
                    )}
                    <Link
                      to={`/inventory/${item.id}`}
                      className="px-3 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 active:scale-95 transition-all"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            {/* Empty State */}
            {filteredInventory.length === 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No products found</h3>
                <p className="text-sm text-gray-600">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>

          {/* Desktop: Table Layout */}
          <div className="hidden md:block bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Usage
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Supplier
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredInventory.map((item) => (
                    <tr
                      key={item.id}
                      className={`hover:bg-gray-50 transition-colors ${
                        item.alertStatus === 'critical' ? 'bg-red-50' : item.alertStatus === 'low' ? 'bg-orange-50' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div>
                          <Link
                            to={`/inventory/${item.id}`}
                            className="font-medium text-gray-900 hover:text-blue-600 text-sm"
                          >
                            {item.name}
                          </Link>
                          <div className="text-xs text-gray-500 mt-0.5">{item.category}</div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex flex-col items-center gap-1">
                          {/* Stock number and branch expander inline */}
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-900">
                              {item.currentStock}
                            </span>
                            
                            {/* Branch expander inline */}
                            {isAllBranches && (item as any).branches && (
                              <>
                                <span className="text-gray-300">|</span>
                                <button
                                  onClick={() => toggleRow(item.id)}
                                  className="text-xs text-blue-600 hover:text-blue-700 font-medium whitespace-nowrap"
                                >
                                  {expandedRows.has(item.id) ? '▼' : '►'} {(item as any).branches.length} branches
                                </button>
                              </>
                            )}
                          </div>
                          
                          {/* Expanded branch details */}
                          {isAllBranches && (item as any).branches && expandedRows.has(item.id) && (
                            <div className="mt-2 pt-2 border-t border-gray-200 w-full space-y-1">
                              {(item as any).branches.map((branch: any, idx: number) => (
                                <div key={idx} className="flex items-center justify-between text-xs">
                                  <span className="flex items-center gap-1 text-gray-600">
                                    <MapPin className="w-3 h-3" />
                                    {branch.name}
                                  </span>
                                  <span className={`font-medium ${
                                    branch.status === 'critical' ? 'text-red-600' :
                                    branch.status === 'low' ? 'text-orange-600' :
                                    'text-green-600'
                                  }`}>
                                    {branch.stock}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">{getStockStatusBadge(item)}</td>
                      <td className="px-4 py-3 text-center">
                        {getUsageFrequencyBadge(item.usageFrequency)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-900">{item.supplier}</div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* Restock button - Only for Managers */}
                          {canEdit && item.alertStatus !== 'good' && (
                            <button className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors">
                              Restock
                            </button>
                          )}
                          <Link
                            to={`/inventory/${item.id}`}
                            className="px-3 py-1.5 text-xs font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
                          >
                            View
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      </div>

      {/* Bulk Import Modal */}
      <InventoryBulkImport 
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        onImport={handleImport}
      />
    </DashboardLayout>
  );
}