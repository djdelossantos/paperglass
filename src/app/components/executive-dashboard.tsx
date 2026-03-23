import { DashboardLayout } from './dashboard-layout';
import { Building2, DollarSign, Users, TrendingUp, TrendingDown, Calendar, Star } from 'lucide-react';
import { SalesOverviewChart } from './sales-overview-chart';

// Mock data for branches
const branchPerformance = [
  {
    id: 'branch-1',
    name: 'Main Branch - Makati',
    revenue: 145200,
    change: '+18%',
    trend: 'up',
    appointments: 234,
    clients: 156,
    utilization: 87,
  },
  {
    id: 'branch-2',
    name: 'BGC Branch',
    revenue: 128400,
    change: '+12%',
    trend: 'up',
    appointments: 198,
    clients: 132,
    utilization: 82,
  },
  {
    id: 'branch-3',
    name: 'Quezon City Branch',
    revenue: 98600,
    change: '-5%',
    trend: 'down',
    appointments: 167,
    clients: 98,
    utilization: 68,
  },
];

export function ExecutiveDashboard() {
  const totalRevenue = branchPerformance.reduce((sum, branch) => sum + branch.revenue, 0);
  const totalAppointments = branchPerformance.reduce((sum, branch) => sum + branch.appointments, 0);
  const totalClients = branchPerformance.reduce((sum, branch) => sum + branch.clients, 0);
  const avgUtilization = Math.round(
    branchPerformance.reduce((sum, branch) => sum + branch.utilization, 0) / branchPerformance.length
  );

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">Executive Dashboard</h1>
          <p className="text-xs sm:text-sm text-gray-600">Multi-Branch Performance Overview • February 2026</p>
        </div>

        {/* Key Metrics */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Overall Performance (All Branches)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Total Revenue */}
            <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0 flex-wrap">
                    <div className="text-xl sm:text-2xl font-semibold text-gray-900">₱{(totalRevenue / 1000).toFixed(0)}k</div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                      +15%
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">Total Revenue (MTD)</div>
                </div>
              </div>
            </div>

            {/* Total Appointments */}
            <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0 flex-wrap">
                    <div className="text-xl sm:text-2xl font-semibold text-gray-900">{totalAppointments}</div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                      +12%
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">Total Appointments</div>
                </div>
              </div>
            </div>

            {/* Total Clients */}
            <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0 flex-wrap">
                    <div className="text-xl sm:text-2xl font-semibold text-gray-900">{totalClients}</div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                      +8%
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">Active Clients</div>
                </div>
              </div>
            </div>

            {/* Avg Utilization */}
            <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0 flex-wrap">
                    <div className="text-xl sm:text-2xl font-semibold text-gray-900">{avgUtilization}%</div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                      +3%
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">Avg Utilization</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sales Overview Chart */}
        <div className="mb-6 sm:mb-8">
          <SalesOverviewChart />
        </div>

        {/* Branch Comparison */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Branch Performance Comparison</h2>
          
          {/* Mobile Card View */}
          <div className="lg:hidden space-y-3">
            {branchPerformance.map((branch, index) => (
              <div key={branch.id} className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-sm font-medium text-gray-900">{branch.name}</div>
                  </div>
                  {index === 0 && (
                    <div className="flex items-center gap-1 text-xs font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded-md">
                      <Star className="w-3 h-3 fill-current" />
                      Top
                    </div>
                  )}
                  {branch.trend === 'down' && index !== 0 && (
                    <div className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-md">
                      Attention
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Revenue (MTD)</div>
                    <div className="text-sm font-semibold text-gray-900">₱{(branch.revenue / 1000).toFixed(1)}k</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Change</div>
                    <div className={`flex items-center gap-1 text-sm font-medium ${
                      branch.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {branch.trend === 'up' ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {branch.change}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Appointments</div>
                    <div className="text-sm font-medium text-gray-900">{branch.appointments}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Clients</div>
                    <div className="text-sm font-medium text-gray-900">{branch.clients}</div>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">Utilization</span>
                    <span className="text-sm font-medium text-gray-900">{branch.utilization}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        branch.utilization >= 80
                          ? 'bg-green-600'
                          : branch.utilization >= 60
                          ? 'bg-yellow-600'
                          : 'bg-red-600'
                      }`}
                      style={{ width: `${branch.utilization}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Desktop Table View */}
          <div className="hidden lg:block bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Branch
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Revenue (MTD)
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Change
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Appointments
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Active Clients
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Utilization
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {branchPerformance.map((branch, index) => (
                    <tr key={branch.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Building2 className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{branch.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">₱{branch.revenue.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`flex items-center gap-1 text-sm font-medium ${
                          branch.trend === 'up' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {branch.trend === 'up' ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {branch.change}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{branch.appointments}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{branch.clients}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                            <div
                              className={`h-2 rounded-full ${
                                branch.utilization >= 80
                                  ? 'bg-green-600'
                                  : branch.utilization >= 60
                                  ? 'bg-yellow-600'
                                  : 'bg-red-600'
                              }`}
                              style={{ width: `${branch.utilization}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{branch.utilization}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {index === 0 && (
                          <div className="flex items-center gap-1 text-xs font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded-md w-fit">
                            <Star className="w-3 h-3 fill-current" />
                            Top Performer
                          </div>
                        )}
                        {branch.trend === 'down' && index !== 0 && (
                          <div className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-md w-fit">
                            Needs Attention
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Top Performers & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Top Services Across All Branches */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
            <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-3 sm:mb-4">Top Services (All Branches)</h3>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm text-gray-700">Hair Styling</span>
                  <span className="text-xs sm:text-sm font-medium text-gray-900">₱48.2k</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '82%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm text-gray-700">Hair Coloring</span>
                  <span className="text-xs sm:text-sm font-medium text-gray-900">₱35.4k</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm text-gray-700">Nail Services</span>
                  <span className="text-xs sm:text-sm font-medium text-gray-900">₱28.8k</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '49%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Insights */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
            <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-3 sm:mb-4">Key Insights</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-2 sm:gap-3 p-3 bg-green-50 rounded-lg">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-900">Revenue Growth</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Main Branch - Makati leads with 18% growth this month
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2 sm:gap-3 p-3 bg-orange-50 rounded-lg">
                <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-900">Action Required</p>
                  <p className="text-xs text-gray-600 mt-1">
                    QC Branch showing -5% decline, consider promotional campaign
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2 sm:gap-3 p-3 bg-blue-50 rounded-lg">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-900">Best Practice</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Makati's client retention strategy can be replicated across branches
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}