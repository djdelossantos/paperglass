import { DashboardLayout } from './dashboard-layout';
import { Calendar, DollarSign, Users, TrendingUp, AlertCircle, Package, UserCheck } from 'lucide-react';
import { SalesOverviewChart } from './sales-overview-chart';
import { useBranch } from '../contexts/branch-context';

export function OperationalDashboard() {
  const { currentBranch } = useBranch();

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">
            Operational Dashboard
            {currentBranch && (
              <span className="block sm:inline sm:ml-3 text-base sm:text-lg text-gray-600 mt-1 sm:mt-0">
                • {currentBranch.name}
              </span>
            )}
          </h1>
          <p className="text-sm text-gray-600">Thursday, February 5, 2026</p>
        </div>

        {/* Real-time Overview */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Today's Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Appointments Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-600 mb-1">Appointments</div>
                  <div className="text-2xl font-semibold text-gray-900">18</div>
                </div>
              </div>
            </div>

            {/* Walk-in Clients Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-600 mb-1">Walk-in Clients</div>
                  <div className="text-2xl font-semibold text-gray-900">14</div>
                </div>
              </div>
            </div>

            {/* Sales This Week Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-600 mb-1">Sales this week</div>
                  <div className="text-2xl font-semibold text-gray-900">₱2,340</div>
                </div>
              </div>
            </div>

            {/* Sales Today Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-600 mb-1">Sales today</div>
                  <div className="text-2xl font-semibold text-gray-900">₱421</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sales Overview Chart */}
        <div className="mb-8">
          <SalesOverviewChart />
        </div>

        {/* Month-to-date Insights */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Month-to-Date Performance</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Top Service Categories */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">Top Service Categories</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Hair Styling</span>
                    <span className="text-sm font-medium text-gray-900">₱12,450</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">142 services</span>
                    <span className="text-xs text-gray-500">78% of total</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Hair Coloring</span>
                    <span className="text-sm font-medium text-gray-900">₱8,920</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '56%' }}></div>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">68 services</span>
                    <span className="text-xs text-gray-500">56% of total</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Nail Services</span>
                    <span className="text-sm font-medium text-gray-900">₱4,280</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '27%' }}></div>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">95 services</span>
                    <span className="text-xs text-gray-500">27% of total</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Spa Treatments</span>
                    <span className="text-sm font-medium text-gray-900">₱3,150</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '20%' }}></div>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">21 services</span>
                    <span className="text-xs text-gray-500">20% of total</span>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                View all services →
              </button>
            </div>

            {/* Performance Metrics */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">February Summary</h3>
              <div className="space-y-5">
                <div className="flex items-start justify-between pb-5 border-b border-gray-100">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
                    <div className="text-2xl font-semibold text-gray-900">₱28,800</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 mb-1">vs. January</div>
                    <div className="text-sm font-medium text-green-600">+15.3%</div>
                  </div>
                </div>

                <div className="flex items-start justify-between pb-5 border-b border-gray-100">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Avg. Service Price</div>
                    <div className="text-2xl font-semibold text-gray-900">₱88</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 mb-1">vs. January</div>
                    <div className="text-sm font-medium text-green-600">+₱5</div>
                  </div>
                </div>

                <div className="flex items-start justify-between pb-5 border-b border-gray-100">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Appointments</div>
                    <div className="text-2xl font-semibold text-gray-900">327</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 mb-1">vs. January</div>
                    <div className="text-sm font-medium text-green-600">+22</div>
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Client Retention Rate</div>
                    <div className="text-2xl font-semibold text-gray-900">84%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 mb-1">vs. January</div>
                    <div className="text-sm font-medium text-green-600">+2%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts Section */}
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Alerts & Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Inventory Alerts */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-orange-600" />
                <h3 className="font-medium text-gray-900">Inventory Alerts</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-md">
                  <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Low Stock</p>
                    <p className="text-xs text-gray-600 mt-0.5">Shampoo Professional (8 units left)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-md">
                  <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Low Stock</p>
                    <p className="text-xs text-gray-600 mt-0.5">Hair Color - Blonde 10 (5 units left)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-md">
                  <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Out of Stock</p>
                    <p className="text-xs text-gray-600 mt-0.5">Conditioner Deluxe</p>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                View all inventory →
              </button>
            </div>

            {/* Client Follow-ups */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="w-5 h-5 text-blue-600" />
                <h3 className="font-medium text-gray-900">Client Follow-ups</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-md">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-gray-600">SM</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Sarah Mitchell</p>
                    <p className="text-xs text-gray-600 mt-0.5">Last visit: 28 days ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-md">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-gray-600">JL</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Jessica Lee</p>
                    <p className="text-xs text-gray-600 mt-0.5">Last visit: 32 days ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-md">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-gray-600">RC</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Rachel Chen</p>
                    <p className="text-xs text-gray-600 mt-0.5">Last visit: 35 days ago</p>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                View all clients →
              </button>
            </div>

            {/* Upcoming Tasks */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-purple-600" />
                <h3 className="font-medium text-gray-900">Upcoming Tasks</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-md">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Staff Meeting</p>
                    <p className="text-xs text-gray-600 mt-0.5">Tomorrow at 9:00 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-md">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Inventory Restock</p>
                    <p className="text-xs text-gray-600 mt-0.5">Due: Feb 7, 2026</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-md">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">Review Monthly Report</p>
                    <p className="text-xs text-gray-600 mt-0.5">Due: Feb 10, 2026</p>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                View all tasks →
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}