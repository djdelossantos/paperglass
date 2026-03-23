import { DashboardLayout } from './dashboard-layout';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Package, TrendingUp, AlertTriangle, Calendar, DollarSign, Edit, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';

// Mock product data
const productData = {
  id: '1',
  name: 'Shampoo Professional',
  category: 'Hair Care',
  currentStock: 8,
  minStock: 15,
  maxStock: 30,
  unit: 'bottles',
  usageFrequency: 'high' as const,
  lastRestocked: '2026-01-28',
  supplier: 'Beauty Supply Co.',
  supplierContact: 'orders@beautysupply.com',
  costPerUnit: 24.99,
  alertStatus: 'low' as const,
  description: 'Professional-grade shampoo for all hair types. Sulfate-free formula.',
  sku: 'SHP-PRO-001',
  location: 'Storage Room A - Shelf 3',
  usageHistory: [
    { date: '2026-02-05', used: 2, service: 'Hair Coloring' },
    { date: '2026-02-04', used: 3, service: 'Hair Styling' },
    { date: '2026-02-03', used: 1, service: 'Hair Treatment' },
    { date: '2026-02-02', used: 2, service: 'Hair Coloring' },
    { date: '2026-02-01', used: 2, service: 'Hair Styling' },
  ],
  restockHistory: [
    { date: '2026-01-28', quantity: 15, cost: 374.85, supplier: 'Beauty Supply Co.' },
    { date: '2025-12-15', quantity: 20, cost: 499.80, supplier: 'Beauty Supply Co.' },
    { date: '2025-11-10', quantity: 15, cost: 374.85, supplier: 'Beauty Supply Co.' },
  ],
};

export function ProductDetail() {
  const { id } = useParams();
  const [showRestockModal, setShowRestockModal] = useState(false);
  const [restockQuantity, setRestockQuantity] = useState('');
  const [userRole, setUserRole] = useState<string | null>(null);

  // Load user role from localStorage
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  }, []);

  // Determine permissions based on role
  const isOwner = userRole === 'owner';
  const canEdit = !isOwner; // Everyone except Owner can edit (Manager, Staff)

  const totalUsedThisWeek = productData.usageHistory.reduce((sum, h) => sum + h.used, 0);
  const avgUsagePerDay = (totalUsedThisWeek / 5).toFixed(1);
  const daysUntilEmpty = productData.currentStock > 0 ? Math.floor(productData.currentStock / parseFloat(avgUsagePerDay)) : 0;
  const stockPercentage = (productData.currentStock / productData.maxStock) * 100;

  const getUsageFrequencyIndicator = () => {
    if (productData.usageFrequency === 'high') {
      return (
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2 h-8 bg-red-500 rounded-full" />
            <div className="w-2 h-8 bg-red-500 rounded-full" />
            <div className="w-2 h-8 bg-red-500 rounded-full" />
          </div>
          <div>
            <div className="font-medium text-gray-900">High Usage</div>
            <div className="text-sm text-gray-600">~{avgUsagePerDay} units/day</div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <Link
            to="/inventory"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-3 sm:mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to inventory
          </Link>
          
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">{productData.name}</h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {productData.category}
                </span>
                {productData.alertStatus === 'low' && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Low Stock
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600">{productData.description}</p>
            </div>
            <div className="flex gap-2">
              {canEdit && (
                <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                  <Edit className="w-4 h-4 inline sm:mr-2" />
                  <span className="hidden sm:inline">Edit</span>
                </button>
              )}
              {canEdit && (
                <button
                  onClick={() => setShowRestockModal(true)}
                  className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
                >
                  <Plus className="w-4 h-4 inline sm:mr-2" />
                  <span className="hidden sm:inline">Restock</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Alert Banner */}
        {productData.alertStatus === 'low' && (
          <div className="mb-4 sm:mb-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex flex-col sm:flex-row items-start gap-3">
              <div className="flex items-start gap-3 flex-1">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-medium text-orange-900 mb-1">Low Stock Alert</div>
                  <div className="text-sm text-orange-800">
                    Current stock ({productData.currentStock} {productData.unit}) is below minimum threshold ({productData.minStock} {productData.unit}).
                    At current usage rate, estimated {daysUntilEmpty} days until empty.
                  </div>
                </div>
              </div>
              {canEdit && (
                <button
                  onClick={() => setShowRestockModal(true)}
                  className="w-full sm:w-auto px-4 py-2 bg-orange-600 text-white rounded-md text-sm font-medium hover:bg-orange-700 active:scale-95 transition-all"
                >
                  Restock Now
                </button>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Stock Overview */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Current Stock Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Stock Level</h2>
              
              <div className="mb-6">
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <div className="text-3xl sm:text-4xl font-bold text-gray-900">{productData.currentStock}</div>
                    <div className="text-sm text-gray-600">{productData.unit} in stock</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs sm:text-sm text-gray-600">Target: {productData.minStock}-{productData.maxStock}</div>
                  </div>
                </div>
                
                {/* Visual Stock Bar */}
                <div className="relative">
                  <div className="w-full bg-gray-100 rounded-full h-6 sm:h-8 overflow-hidden">
                    <div
                      className={`h-6 sm:h-8 rounded-full transition-all ${
                        productData.alertStatus === 'critical'
                          ? 'bg-red-500'
                          : productData.alertStatus === 'low'
                          ? 'bg-orange-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                    />
                  </div>
                  {/* Threshold markers */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-gray-400 hidden sm:block"
                    style={{ left: `${(productData.minStock / productData.maxStock) * 100}%` }}
                  >
                    <div className="absolute -top-6 -left-8 text-xs text-gray-600">Min: {productData.minStock}</div>
                  </div>
                </div>
                
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>0</span>
                  <span>{productData.maxStock} {productData.unit}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-gray-200">
                <div className="text-center sm:text-left">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Min Stock</div>
                  <div className="text-base sm:text-lg font-semibold text-gray-900">{productData.minStock}</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Current Stock</div>
                  <div className="text-base sm:text-lg font-semibold text-gray-900">{productData.currentStock}</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Max Stock</div>
                  <div className="text-base sm:text-lg font-semibold text-gray-900">{productData.maxStock}</div>
                </div>
              </div>
            </div>

            {/* Usage Frequency */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Usage Pattern</h2>
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              
              <div className="mb-6">
                {getUsageFrequencyIndicator()}
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Used This Week</div>
                  <div className="text-xl sm:text-2xl font-semibold text-gray-900">{totalUsedThisWeek}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Avg Per Day</div>
                  <div className="text-xl sm:text-2xl font-semibold text-gray-900">{avgUsagePerDay}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Days Left</div>
                  <div className={`text-xl sm:text-2xl font-semibold ${daysUntilEmpty <= 5 ? 'text-red-600' : 'text-gray-900'}`}>
                    ~{daysUntilEmpty}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Recent Usage (Last 5 Days)</h3>
                <div className="space-y-2">
                  {productData.usageHistory.map((history, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                        <div className="text-xs sm:text-sm text-gray-600">{new Date(history.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        <div className="text-xs sm:text-sm text-gray-900">{history.service}</div>
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-gray-900">{history.used} units</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Restock History */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Restock History</h2>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
              
              <div className="space-y-3">
                {productData.restockHistory.map((restock, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">
                        +{restock.quantity} {productData.unit}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600 mt-1">
                        {new Date(restock.date).toLocaleDateString()} • {restock.supplier}
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="font-semibold text-gray-900">₱{restock.cost.toFixed(2)}</div>
                      <div className="text-xs sm:text-sm text-gray-600">₱{(restock.cost / restock.quantity).toFixed(2)}/unit</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            {/* Product Info */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Product Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-600 mb-1">SKU</div>
                  <div className="text-gray-900 font-medium">{productData.sku}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Location</div>
                  <div className="text-gray-900">{productData.location}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Unit Type</div>
                  <div className="text-gray-900">{productData.unit}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Last Restocked</div>
                  <div className="text-gray-900">{new Date(productData.lastRestocked).toLocaleDateString()}</div>
                </div>
              </div>
            </div>

            {/* Supplier Info */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Supplier</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-600 mb-1">Supplier Name</div>
                  <div className="text-gray-900 font-medium">{productData.supplier}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Contact</div>
                  <div className="text-gray-900 break-all">{productData.supplierContact}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">Cost Per Unit</div>
                  <span className="text-lg font-semibold text-gray-900">₱{productData.costPerUnit}</span>
                </div>
              </div>
              <button className="w-full mt-4 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all">
                Contact Supplier
              </button>
            </div>

            {/* Quick Actions - Only for Managers */}
            {canEdit && (
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setShowRestockModal(true)}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
                  >
                    <Plus className="w-4 h-4 inline mr-2" />
                    Add Restock
                  </button>
                  <button className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all">
                    Adjust Stock Level
                  </button>
                  <button className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all">
                    Set Reorder Point
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Restock Modal */}
      {showRestockModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-4 sm:p-6 max-w-md w-full">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add Restock</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Product</label>
                <input
                  type="text"
                  value={productData.name}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantity to Add</label>
                <input
                  type="number"
                  value={restockQuantity}
                  onChange={(e) => setRestockQuantity(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                />
                <div className="text-xs text-gray-500 mt-1">
                  Recommended: {productData.maxStock - productData.currentStock} units to reach max stock
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Total Cost</label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0.00"
                />
              </div>
              {restockQuantity && (
                <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                  <div className="text-sm text-blue-900">
                    New stock level: <span className="font-semibold">{productData.currentStock + parseInt(restockQuantity || '0')}</span> {productData.unit}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowRestockModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowRestockModal(false)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
              >
                Confirm Restock
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}