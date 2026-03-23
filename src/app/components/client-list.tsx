import { DashboardLayout } from './dashboard-layout';
import { StaffLayout } from './staff-layout';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, Download, Mail, Phone } from 'lucide-react';
import { BranchScopeIndicator } from './branch-scope-indicator';

const clients = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@email.com',
    phone: '(555) 123-4567',
    lastVisit: '2026-01-08',
    totalVisits: 12,
    lifetimeValue: 1840,
    status: 'active',
    tags: ['VIP', 'Regular'],
  },
  {
    id: '2',
    name: 'Jessica Lee',
    email: 'jessica.lee@email.com',
    phone: '(555) 234-5678',
    lastVisit: '2026-01-04',
    totalVisits: 8,
    lifetimeValue: 1120,
    status: 'active',
    tags: ['Regular'],
  },
  {
    id: '3',
    name: 'Rachel Chen',
    email: 'rachel.chen@email.com',
    phone: '(555) 345-6789',
    lastVisit: '2026-01-01',
    totalVisits: 15,
    lifetimeValue: 2550,
    status: 'active',
    tags: ['VIP'],
  },
  {
    id: '4',
    name: 'Maria Rodriguez',
    email: 'maria.r@email.com',
    phone: '(555) 456-7890',
    lastVisit: '2026-01-10',
    totalVisits: 6,
    lifetimeValue: 780,
    status: 'active',
    tags: [],
  },
  {
    id: '5',
    name: 'Emily Watson',
    email: 'emily.watson@email.com',
    phone: '(555) 567-8901',
    lastVisit: '2026-01-12',
    totalVisits: 9,
    lifetimeValue: 1350,
    status: 'active',
    tags: ['Regular'],
  },
  {
    id: '6',
    name: 'Amanda Foster',
    email: 'amanda.foster@email.com',
    phone: '(555) 678-9012',
    lastVisit: '2026-02-02',
    totalVisits: 4,
    lifetimeValue: 520,
    status: 'active',
    tags: [],
  },
  {
    id: '7',
    name: 'Lisa Thompson',
    email: 'lisa.thompson@email.com',
    phone: '(555) 789-0123',
    lastVisit: '2026-02-04',
    totalVisits: 18,
    lifetimeValue: 3240,
    status: 'active',
    tags: ['VIP', 'Regular'],
  },
  {
    id: '8',
    name: 'Nicole Brown',
    email: 'nicole.brown@email.com',
    phone: '(555) 890-1234',
    lastVisit: '2026-02-03',
    totalVisits: 2,
    lifetimeValue: 260,
    status: 'new',
    tags: ['New'],
  },
];

export function ClientList() {
  // Get user role to use appropriate layout
  const userRole = localStorage.getItem('userRole');
  const Layout = userRole === 'staff' ? StaffLayout : DashboardLayout;

  return (
    <Layout>
      <div className="p-4 sm:p-6 lg:p-8 w-full">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Clients</h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">{clients.length} total clients</p>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <button className="px-3 sm:px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-transform">
                <Download className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1.5 sm:mr-2" />
                Export
              </button>
              <Link
                to="/client-follow-up"
                className="px-3 sm:px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-transform"
              >
                Follow-Up
              </Link>
              <button className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-md text-xs sm:text-sm font-medium hover:bg-blue-700 active:scale-95 transition-transform">
                <Plus className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1.5 sm:mr-2" />
                Add Client
              </button>
            </div>
          </div>
          
          {/* Branch Scope Indicator - Hide on mobile if staff */}
          {userRole !== 'staff' && <BranchScopeIndicator />}
        </div>

        {/* Filters & Search */}
        <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search clients..."
              className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-transform">
            <Filter className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1.5 sm:mr-2" />
            Filters
          </button>
        </div>

        {/* Stats - Responsive Grid */}
        <div className="mb-4 sm:mb-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">Total Clients</div>
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">{clients.length}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">VIP Clients</div>
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">
              {clients.filter((c) => c.tags.includes('VIP')).length}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">New This Month</div>
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">
              {clients.filter((c) => c.status === 'new').length}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">Avg. LTV</div>
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">
              ₱{Math.round(clients.reduce((sum, c) => sum + c.lifetimeValue, 0) / clients.length).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {clients.map((client) => (
            <div key={client.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <Link
                    to={`/clients/${client.id}`}
                    className="font-semibold text-gray-900 hover:text-blue-600 text-base"
                  >
                    {client.name}
                  </Link>
                  <div className="text-xs text-gray-500 mt-0.5">{client.email}</div>
                  <div className="text-xs text-gray-500">{client.phone}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    title="Call"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    title="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div>
                  <div className="text-xs text-gray-500">Last Visit</div>
                  <div className="text-sm font-medium text-gray-900">{client.lastVisit}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Visits</div>
                  <div className="text-sm font-medium text-gray-900">{client.totalVisits}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">LTV</div>
                  <div className="text-sm font-semibold text-gray-900">₱{client.lifetimeValue.toLocaleString()}</div>
                </div>
              </div>
              
              {client.tags.length > 0 && (
                <div className="flex gap-1 flex-wrap mb-3">
                  {client.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        tag === 'VIP'
                          ? 'bg-purple-100 text-purple-700'
                          : tag === 'Regular'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              
              <Link
                to={`/clients/${client.id}`}
                className="block w-full px-4 py-2 bg-blue-600 text-white text-center rounded-md text-sm font-medium hover:bg-blue-700 active:scale-95 transition-transform"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Visit
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Visits
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    LTV
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tags
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {clients.map((client) => (
                  <tr key={client.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <Link
                          to={`/clients/${client.id}`}
                          className="font-medium text-gray-900 hover:text-blue-600 text-sm"
                        >
                          {client.name}
                        </Link>
                        <div className="text-xs text-gray-500 mt-0.5">{client.email}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="text-sm text-gray-900">{client.lastVisit}</div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="text-sm font-medium text-gray-900">{client.totalVisits}</div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="text-sm font-semibold text-gray-900">₱{client.lifetimeValue.toLocaleString()}</div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex gap-1 justify-center flex-wrap">
                        {client.tags.length > 0 ? (
                          client.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                tag === 'VIP'
                                  ? 'bg-purple-100 text-purple-700'
                                  : tag === 'Regular'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-green-100 text-green-700'
                              }`}
                            >
                              {tag}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Call"
                        >
                          <Phone className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Email"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                        <Link
                          to={`/clients/${client.id}`}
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
      </div>
    </Layout>
  );
}