import { DashboardLayout } from './dashboard-layout';
import { StaffLayout } from './staff-layout';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, MessageSquare, Calendar, Edit, Star, AlertCircle, CheckCircle } from 'lucide-react';
import { useState } from 'react';

// Mock client data
const clientData = {
  id: '1',
  name: 'Sarah Mitchell',
  email: 'sarah.mitchell@email.com',
  phone: '(555) 123-4567',
  dateJoined: '2024-03-15',
  address: '123 Main Street, New York, NY 10001',
  birthday: '1988-06-12',
  status: 'active',
  tags: ['VIP', 'Regular'],
  totalVisits: 12,
  lifetimeValue: 1840,
  averageSpend: 153,
  lastVisit: '2026-01-08',
  nextAppointment: null,
  preferredStaff: 'Amanda',
  followUpStatus: 'needed',
  daysSinceLastVisit: 28,
  visits: [
    {
      id: 'v1',
      date: '2026-01-08',
      services: ['Hair Coloring', 'Hair Cut'],
      staff: 'Amanda',
      total: 185,
      duration: '120 min',
      notes: 'Client very satisfied with color',
    },
    {
      id: 'v2',
      date: '2025-12-10',
      services: ['Hair Styling'],
      staff: 'Amanda',
      total: 95,
      duration: '60 min',
      notes: 'Regular styling appointment',
    },
    {
      id: 'v3',
      date: '2025-11-15',
      services: ['Hair Coloring', 'Hair Cut', 'Deep Conditioning'],
      staff: 'Amanda',
      total: 220,
      duration: '150 min',
      notes: 'Full service package',
    },
    {
      id: 'v4',
      date: '2025-10-18',
      services: ['Hair Cut'],
      staff: 'Amanda',
      total: 75,
      duration: '45 min',
      notes: 'Quick trim',
    },
  ],
  notes: [
    {
      id: 'n1',
      date: '2026-01-08',
      author: 'Amanda',
      content: 'Client mentioned she wants to try lighter highlights next time. Prefers warm tones.',
      type: 'preference',
    },
    {
      id: 'n2',
      date: '2025-12-10',
      author: 'Amanda',
      content: 'Allergic to sulfate-based products. Use only organic line.',
      type: 'alert',
    },
    {
      id: 'n3',
      date: '2025-11-15',
      author: 'Amanda',
      content: 'Prefers appointments on Saturday mornings. Usually books 4-6 weeks in advance.',
      type: 'preference',
    },
  ],
  preferences: {
    preferredDays: ['Saturday', 'Sunday'],
    preferredTime: 'Morning (9am-12pm)',
    preferredStaff: 'Amanda',
    allergies: 'Sulfate-based products',
    notifications: 'Email and SMS',
  },
};

export function ClientProfile() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'overview' | 'visits' | 'notes'>('overview');
  const [followUpDone, setFollowUpDone] = useState(false);

  // Detect user role to use appropriate layout
  const userRole = localStorage.getItem('userRole');
  const Layout = userRole === 'staff' ? StaffLayout : DashboardLayout;

  const handleFollowUpComplete = () => {
    setFollowUpDone(true);
  };

  return (
    <Layout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <Link
            to="/clients"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-3 sm:mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to clients
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            {/* Client Info */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg sm:text-2xl font-semibold text-blue-600">SM</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1 sm:mb-2">
                  <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">{clientData.name}</h1>
                  <div className="flex gap-2">
                    {clientData.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          tag === 'VIP'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {tag === 'VIP' && <Star className="w-3 h-3 mr-1" />}
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-gray-600">
                  <span className="truncate">{clientData.email}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>{clientData.phone}</span>
                  <span className="hidden sm:inline">•</span>
                  <span className="text-xs">Since {new Date(clientData.dateJoined).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons - Mobile Optimized */}
            <div className="flex flex-wrap gap-2">
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                <Phone className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Call</span>
              </button>
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                <Mail className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Email</span>
              </button>
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                <MessageSquare className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">SMS</span>
              </button>
              {/* Only Staff/Manager can book appointments, not Owners */}
              {userRole !== 'owner' && (
                <button className="w-full sm:w-auto px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-md text-xs sm:text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all">
                  <Calendar className="w-4 h-4 inline mr-1 sm:mr-2" />
                  Book Appointment
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Follow-up Alert */}
        {userRole !== 'owner' && clientData.followUpStatus === 'needed' && !followUpDone && (
          <div className="mb-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-orange-900 mb-1">Follow-up Needed</div>
                  <div className="text-sm text-orange-800">
                    Last visit was {clientData.daysSinceLastVisit} days ago. Consider reaching out to schedule next appointment.
                  </div>
                </div>
              </div>
              <button
                onClick={handleFollowUpComplete}
                className="w-full sm:w-auto sm:flex-shrink-0 px-4 py-2 bg-orange-600 text-white rounded-md text-sm font-medium hover:bg-orange-700 active:scale-95 transition-all"
              >
                Mark as Contacted
              </button>
            </div>
          </div>
        )}

        {userRole !== 'owner' && followUpDone && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div className="font-medium text-green-900">Client contacted successfully</div>
            </div>
          </div>
        )}

        {/* Tabs - Mobile Optimized */}
        <div className="mb-4 sm:mb-6 border-b border-gray-200 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <nav className="flex gap-4 sm:gap-8 min-w-max sm:min-w-0">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-3 sm:pb-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('visits')}
              className={`pb-3 sm:pb-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === 'visits'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Visits ({clientData.visits.length})
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`pb-3 sm:pb-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === 'notes'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Notes
            </button>
          </nav>
        </div>

        {/* Overview Tab - Mobile Responsive */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Stats */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              {/* Stats Cards - Mobile Optimized Grid */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-5">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Total Visits</div>
                  <div className="text-xl sm:text-3xl font-semibold text-gray-900">{clientData.totalVisits}</div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-5">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Lifetime Value</div>
                  <div className="text-xl sm:text-3xl font-semibold text-gray-900">₱{clientData.lifetimeValue}</div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-5">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Avg. Spend</div>
                  <div className="text-xl sm:text-3xl font-semibold text-gray-900">₱{clientData.averageSpend}</div>
                </div>
              </div>

              {/* Recent Visits */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Recent Visits</h3>
                  <button
                    onClick={() => setActiveTab('visits')}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    View all →
                  </button>
                </div>
                <div className="space-y-4">
                  {clientData.visits.slice(0, 3).map((visit) => (
                    <div key={visit.id} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0">
                      <div className="flex-shrink-0 w-16 text-sm">
                        <div className="text-gray-900 font-medium">{new Date(visit.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        <div className="text-gray-500">{new Date(visit.date).getFullYear()}</div>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 mb-1">
                          {visit.services.join(', ')}
                        </div>
                        <div className="text-sm text-gray-600">Staff: {visit.staff} • {visit.duration}</div>
                      </div>
                      <div className="flex-shrink-0 font-semibold text-gray-900">
                        ₱{visit.total}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Client Details & Preferences */}
            <div className="space-y-6">
              {/* Client Information */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Client Information</h3>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-gray-600 mb-1">Birthday</div>
                    <div className="text-gray-900">{new Date(clientData.birthday).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Address</div>
                    <div className="text-gray-900">{clientData.address}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Last Visit</div>
                    <div className="text-gray-900">{new Date(clientData.lastVisit).toLocaleDateString()} ({clientData.daysSinceLastVisit} days ago)</div>
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Preferences</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-gray-600 mb-1">Preferred Staff</div>
                    <div className="text-gray-900">{clientData.preferences.preferredStaff}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Preferred Time</div>
                    <div className="text-gray-900">{clientData.preferences.preferredTime}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">Preferred Days</div>
                    <div className="text-gray-900">{clientData.preferences.preferredDays.join(', ')}</div>
                  </div>
                </div>
              </div>

              {/* Alerts */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-red-900 text-sm mb-1">Allergy Alert</div>
                    <div className="text-sm text-red-800">{clientData.preferences.allergies}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Visit History Tab */}
        {activeTab === 'visits' && (
          <>
            {/* Mobile: Card Layout */}
            <div className="md:hidden space-y-3">
              {clientData.visits.map((visit) => (
                <div key={visit.id} className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">
                        {new Date(visit.date).toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <div className="text-sm text-gray-600">
                        {visit.staff} • {visit.duration}
                      </div>
                    </div>
                    <div className="text-lg font-bold text-gray-900">
                      ₱{visit.total}
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="text-sm font-medium text-gray-900 mb-1">
                      {visit.services.join(', ')}
                    </div>
                  </div>
                  {visit.notes && (
                    <div className="pt-3 border-t border-gray-100">
                      <div className="text-xs text-gray-500 mb-1">Notes:</div>
                      <div className="text-sm text-gray-700">{visit.notes}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop: Table Layout */}
            <div className="hidden md:block bg-white rounded-lg border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Services
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Staff
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Duration
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {clientData.visits.map((visit) => (
                      <tr key={visit.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(visit.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {visit.services.join(', ')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {visit.staff}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {visit.duration}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ₱{visit.total}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {visit.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Notes & Preferences Tab - Mobile Responsive */}
        {activeTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Notes */}
            <div className="lg:col-span-2 space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-3 sm:mb-4">
                <h3 className="font-semibold text-gray-900">Client Notes</h3>
                <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all">
                  Add Note
                </button>
              </div>
              {clientData.notes.map((note) => (
                <div
                  key={note.id}
                  className={`bg-white rounded-lg border p-4 ${
                    note.type === 'alert' ? 'border-red-200 bg-red-50' : 'border-gray-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">{note.author}</span>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                    </div>
                    {note.type === 'alert' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 w-fit">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Alert
                      </span>
                    )}
                    {note.type === 'preference' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 w-fit">
                        Preference
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-700">{note.content}</p>
                </div>
              ))}
            </div>

            {/* Preferences Summary */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Preferences</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4 text-sm">
                <div>
                  <div className="text-gray-600 mb-1.5">Preferred Staff</div>
                  <div className="text-gray-900">{clientData.preferences.preferredStaff}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1.5">Preferred Days</div>
                  <div className="text-gray-900">{clientData.preferences.preferredDays.join(', ')}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1.5">Preferred Time</div>
                  <div className="text-gray-900">{clientData.preferences.preferredTime}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1.5">Notifications</div>
                  <div className="text-gray-900">{clientData.preferences.notifications}</div>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-gray-600 mb-1">Allergies</div>
                      <div className="text-red-900 font-medium">{clientData.preferences.allergies}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}