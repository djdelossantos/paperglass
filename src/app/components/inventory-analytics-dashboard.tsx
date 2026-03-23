import { AlertTriangle, Package, TrendingUp, DollarSign, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  unit: string;
  costPerUnit: number;
  alertStatus: 'critical' | 'low' | 'good';
  branchId?: string;
  branchName?: string;
}

interface BranchAlert {
  branchId: string;
  branchName: string;
  criticalCount: number;
  lowCount: number;
  totalAlerts: number;
}

interface InventoryAnalyticsDashboardProps {
  inventory: InventoryItem[];
  isAllBranches: boolean;
}

export function InventoryAnalyticsDashboard({ inventory, isAllBranches }: InventoryAnalyticsDashboardProps) {
  // Calculate overview metrics
  const totalProducts = inventory.length;
  const criticalCount = inventory.filter(i => i.alertStatus === 'critical').length;
  const lowCount = inventory.filter(i => i.alertStatus === 'low').length;
  const totalValue = inventory.reduce((sum, item) => sum + (item.currentStock * item.costPerUnit), 0);

  // Get branch-specific alerts (only for All Branches view)
  const branchAlerts: BranchAlert[] = isAllBranches ? getBranchAlerts(inventory) : [];

  // Get top 5 critical items
  const criticalItems = inventory
    .filter(i => i.alertStatus === 'critical' || i.alertStatus === 'low')
    .sort((a, b) => {
      // Sort by status (critical first), then by stock level
      if (a.alertStatus === 'critical' && b.alertStatus !== 'critical') return -1;
      if (a.alertStatus !== 'critical' && b.alertStatus === 'critical') return 1;
      return a.currentStock - b.currentStock;
    })
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Inventory Value</div>
            <DollarSign className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900">₱{totalValue.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <div className="text-xs text-gray-500 mt-1">
            Across {isAllBranches ? 'all branches' : 'current branch'}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Products</div>
            <Package className="w-5 h-5 text-gray-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900">{totalProducts}</div>
          <div className="text-xs text-gray-500 mt-1">
            {inventory.filter(i => i.alertStatus === 'good').length} in good stock
          </div>
        </div>

        <div className="bg-red-50 rounded-lg border border-red-200 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-red-700">Out of Stock</div>
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-red-900">{criticalCount}</div>
          <div className="text-xs text-red-600 mt-1">
            Immediate attention required
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg border border-orange-200 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-orange-700">Low Stock</div>
            <TrendingUp className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-orange-900">{lowCount}</div>
          <div className="text-xs text-orange-600 mt-1">
            Restocking recommended
          </div>
        </div>
      </div>

      {/* Branch Alerts (Only for All Branches view) */}
      {isAllBranches && branchAlerts.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Critical Alerts by Branch</h3>
            <MapPin className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {branchAlerts.map((branch) => (
              <div
                key={branch.branchId}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{branch.branchName}</div>
                  <div className="text-sm text-gray-600 mt-0.5">
                    {branch.criticalCount > 0 && (
                      <span className="text-red-600 font-medium">{branch.criticalCount} out of stock</span>
                    )}
                    {branch.criticalCount > 0 && branch.lowCount > 0 && <span>, </span>}
                    {branch.lowCount > 0 && (
                      <span className="text-orange-600 font-medium">{branch.lowCount} low stock</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                    branch.criticalCount > 0 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-orange-100 text-orange-700'
                  }`}>
                    {branch.totalAlerts}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function getBranchAlerts(inventory: InventoryItem[]): BranchAlert[] {
  const branchMap = new Map<string, BranchAlert>();

  inventory.forEach(item => {
    if (item.branchId && item.branchName && item.alertStatus !== 'good') {
      if (!branchMap.has(item.branchId)) {
        branchMap.set(item.branchId, {
          branchId: item.branchId,
          branchName: item.branchName,
          criticalCount: 0,
          lowCount: 0,
          totalAlerts: 0,
        });
      }

      const branch = branchMap.get(item.branchId)!;
      if (item.alertStatus === 'critical') {
        branch.criticalCount++;
      } else if (item.alertStatus === 'low') {
        branch.lowCount++;
      }
      branch.totalAlerts++;
    }
  });

  return Array.from(branchMap.values()).sort((a, b) => b.totalAlerts - a.totalAlerts);
}