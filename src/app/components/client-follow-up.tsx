import { DashboardLayout } from './dashboard-layout';
import { StaffLayout } from './staff-layout';
import { Link } from 'react-router-dom';
import { Search, Filter, Phone, Mail, MessageSquare, Calendar, AlertCircle } from 'lucide-react';

const followUpClients = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@email.com',
    phone: '(555) 123-4567',
    lastVisit: '2026-01-08',
    daysSinceVisit: 28,
    totalVisits: 12,
    lifetimeValue: 1840,
    preferredService: 'Hair Coloring',
    priority: 'high',
    notes: 'Prefers appointments on weekends',
  },
  {
    id: '2',
    name: 'Jessica Lee',
    email: 'jessica.lee@email.com',
    phone: '(555) 234-5678',
    lastVisit: '2026-01-04',
    daysSinceVisit: 32,
    totalVisits: 8,
    lifetimeValue: 1120,
    preferredService: 'Hair Styling',
    priority: 'high',
    notes: 'Allergic to certain hair products',
  },
  {
    id: '3',
    name: 'Rachel Chen',
    email: 'rachel.chen@email.com',
    phone: '(555) 345-6789',
    lastVisit: '2026-01-01',
    daysSinceVisit: 35,
    totalVisits: 15,
    lifetimeValue: 2550,
    preferredService: 'Full Service',
    priority: 'high',
    notes: 'VIP client - high spender',
  },
  {
    id: '4',
    name: 'Maria Rodriguez',
    email: 'maria.r@email.com',
    phone: '(555) 456-7890',
    lastVisit: '2026-01-10',
    daysSinceVisit: 26,
    totalVisits: 6,
    lifetimeValue: 780,
    preferredService: 'Nail Services',
    priority: 'medium',
    notes: 'Usually books monthly appointments',
  },
  {
    id: '5',
    name: 'Emily Watson',
    email: 'emily.watson@email.com',
    phone: '(555) 567-8901',
    lastVisit: '2026-01-12',
    daysSinceVisit: 24,
    totalVisits: 9,
    lifetimeValue: 1350,
    preferredService: 'Hair Styling',
    priority: 'medium',
    notes: 'Prefers stylist Amanda',
  },
];

export function ClientFollowUp() {
  // Detect user role to use appropriate layout
  const userRole = localStorage.getItem('userRole');
  const Layout = userRole === 'staff' ? StaffLayout : DashboardLayout;

  return (
    <Layout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header - Mobile Optimized */}
        <div className="mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-2 sm:mb-3">
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Follow-Up Queue</h1>
            <div className="flex gap-2 sm:gap-3">
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                <Filter className="w-4 h-4 inline mr-1 sm:mr-2" />
                Filter
              </button>
              <Link
                to="/clients"
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-md text-xs sm:text-sm font-medium hover:bg-blue-700 text-center active:scale-95 transition-all"
              >
                All Clients
              </Link>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-gray-600">
            {followUpClients.length} clients need follow-up (30+ days since last visit)
          </p>
        </div>

        {/* Search - Mobile Optimized */}
        <div className="mb-4 sm:mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search clients..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Mobile: Card View */}
        <div className="md:hidden space-y-3 mb-6">
          {followUpClients.map((client) => (
            <div
              key={client.id}
              className="bg-white border border-gray-200 rounded-lg p-4"
            >
              {/* Client Info */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/clients/${client.id}`}
                    className="font-medium text-gray-900 hover:text-blue-600 block"
                  >
                    {client.name}
                  </Link>
                  <div className="text-xs text-gray-600 mt-1">{client.phone}</div>
                  <div className="text-xs text-gray-600 truncate">{client.email}</div>
                </div>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${
                    client.priority === 'high'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {client.priority === 'high' ? 'High' : 'Medium'}
                </span>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-3 pb-3 border-b border-gray-200">
                <div>
                  <div className="text-xs text-gray-600 mb-1">Last Visit</div>
                  <div className="flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 text-orange-500" />
                    <span className="text-sm font-medium text-gray-900">{client.daysSinceVisit} days ago</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Visits / LTV</div>
                  <div className="text-sm font-medium text-gray-900">{client.totalVisits} / ₱{client.lifetimeValue}</div>
                </div>
              </div>

              {/* Preferred Service */}
              <div className="mb-3">
                <div className="text-xs text-gray-600 mb-1">Preferred Service</div>
                <div className="text-sm text-gray-900">{client.preferredService}</div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 active:scale-95 transition-all"
                  title="Call"
                >
                  <Phone className="w-4 h-4" />
                </button>
                <button
                  className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 active:scale-95 transition-all"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </button>
                <button
                  className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 active:scale-95 transition-all"
                  title="SMS"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
                <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Table View */}
        <div className="hidden md:block bg-white rounded-lg border border-gray-200 mb-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Visit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Visits / LTV
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Preferred Service
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {followUpClients.map((client) => (
                  <tr key={client.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <Link
                          to={`/clients/${client.id}`}
                          className="font-medium text-gray-900 hover:text-blue-600"
                        >
                          {client.name}
                        </Link>
                        <div className="text-sm text-gray-500">{client.email}</div>
                        <div className="text-sm text-gray-500">{client.phone}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-orange-500" />
                        <div>
                          <div className="text-sm text-gray-900">{client.daysSinceVisit} days ago</div>
                          <div className="text-xs text-gray-500">{client.lastVisit}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{client.totalVisits} visits</div>
                      <div className="text-sm text-gray-500">₱{client.lifetimeValue} LTV</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{client.preferredService}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          client.priority === 'high'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {client.priority === 'high' ? 'High' : 'Medium'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                          title="Call client"
                        >
                          <Phone className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                          title="Send email"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                          title="Send SMS"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button className="ml-2 px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                          <Calendar className="w-3.5 h-3.5 inline mr-1" />
                          Book
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Stats - Mobile: 2x2 Grid, Desktop: 4 columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">High Priority</div>
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">3</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">Medium Priority</div>
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">2</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">Potential Revenue</div>
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">₱1,280</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-1">Avg. Days Since</div>
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">29</div>
          </div>
        </div>
      </div>
    </Layout>
  );
}