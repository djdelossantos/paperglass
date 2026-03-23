import { DashboardLayout } from './dashboard-layout';
import { Link } from 'react-router-dom';
import { Search, Plus, Filter, Edit, MoreVertical, UserPlus } from 'lucide-react';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  specializations: string[];
  status: 'active' | 'inactive';
  email: string;
  phone: string;
  avatar?: string;
}

const mockStaff: StaffMember[] = [
  {
    id: '1',
    name: 'Amanda Foster',
    role: 'Senior Stylist',
    specializations: ['Hair Coloring', 'Balayage', 'Hair Cutting'],
    status: 'active',
    email: 'amanda@salon.com',
    phone: '(555) 123-4567',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Stylist',
    specializations: ['Men\'s Haircut', 'Beard Trim'],
    status: 'active',
    email: 'michael@salon.com',
    phone: '(555) 234-5678',
  },
  {
    id: '3',
    name: 'Jessica Martinez',
    role: 'Nail Technician',
    specializations: ['Manicure', 'Pedicure', 'Gel Nails'],
    status: 'active',
    email: 'jessica@salon.com',
    phone: '(555) 345-6789',
  },
  {
    id: '4',
    name: 'David Wilson',
    role: 'Colorist',
    specializations: ['Hair Coloring', 'Highlights', 'Color Correction'],
    status: 'active',
    email: 'david@salon.com',
    phone: '(555) 456-7890',
  },
  {
    id: '5',
    name: 'Rachel Kim',
    role: 'Esthetician',
    specializations: ['Facials', 'Waxing', 'Skin Treatments'],
    status: 'active',
    email: 'rachel@salon.com',
    phone: '(555) 567-8901',
  },
  {
    id: '6',
    name: 'Sophie Anderson',
    role: 'Receptionist',
    specializations: ['Front Desk', 'Customer Service'],
    status: 'active',
    email: 'sophie@salon.com',
    phone: '(555) 678-9012',
  },
  {
    id: '7',
    name: 'James Thompson',
    role: 'Senior Stylist',
    specializations: ['Hair Cutting', 'Styling', 'Keratin Treatments'],
    status: 'inactive',
    email: 'james@salon.com',
    phone: '(555) 789-0123',
  },
];

const roles = ['All', 'Senior Stylist', 'Stylist', 'Colorist', 'Nail Technician', 'Esthetician', 'Receptionist'];

export function StaffList() {
  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Staff Management</h1>
              <p className="text-sm text-gray-600 mt-1">{mockStaff.length} team members</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              <UserPlus className="w-4 h-4 inline mr-2" />
              Add Staff Member
            </button>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search staff by name or role..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4 inline mr-2" />
            Filters
          </button>
        </div>

        {/* Role Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex gap-6 overflow-x-auto">
            {roles.map((role) => (
              <button
                key={role}
                className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                  role === 'All'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {role}
              </button>
            ))}
          </nav>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="text-xs text-gray-600 mb-0">Total Staff</div>
            <div className="text-2xl font-semibold text-gray-900">{mockStaff.length}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="text-xs text-gray-600 mb-0">Active</div>
            <div className="text-2xl font-semibold text-green-600">
              {mockStaff.filter(s => s.status === 'active').length}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="text-xs text-gray-600 mb-0">Inactive</div>
            <div className="text-2xl font-semibold text-gray-600">
              {mockStaff.filter(s => s.status === 'inactive').length}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="text-xs text-gray-600 mb-0">Stylists</div>
            <div className="text-2xl font-semibold text-gray-900">
              {mockStaff.filter(s => s.role.includes('Stylist')).length}
            </div>
          </div>
        </div>

        {/* Staff Table */}
        <>
          {/* Mobile: Card Layout */}
          <div className="md:hidden space-y-3">
            {mockStaff.map((staff) => (
              <div key={staff.id} className="bg-white rounded-lg border border-gray-200 p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold">
                        {staff.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/staff/${staff.id}`}
                        className="font-semibold text-gray-900 hover:text-blue-600 block truncate"
                      >
                        {staff.name}
                      </Link>
                      <div className="text-sm text-gray-600">{staff.role}</div>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium flex-shrink-0 ${
                      staff.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {staff.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </div>

                {/* Contact Info */}
                <div className="mb-3 text-sm">
                  <div className="text-gray-600 truncate">{staff.email}</div>
                  <div className="text-gray-600">{staff.phone}</div>
                </div>

                {/* Specializations */}
                <div className="mb-3">
                  <div className="text-xs text-gray-500 mb-2">Specializations</div>
                  <div className="flex flex-wrap gap-1">
                    {staff.specializations.map((spec, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-3 border-t border-gray-200">
                  <Link
                    to={`/staff/${staff.id}`}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 text-center active:scale-95 transition-all"
                  >
                    View Details
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 active:scale-95 transition-all">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Table Layout */}
          <div className="hidden md:block bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Staff Member
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Specializations
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockStaff.map((staff) => (
                    <tr key={staff.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-semibold text-sm">
                              {staff.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <Link
                              to={`/staff/${staff.id}`}
                              className="font-medium text-gray-900 hover:text-blue-600 text-sm"
                            >
                              {staff.name}
                            </Link>
                            <div className="text-xs text-gray-500">{staff.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900">{staff.role}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-1">
                          {staff.specializations.slice(0, 2).map((spec, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700"
                            >
                              {spec}
                            </span>
                          ))}
                          {staff.specializations.length > 2 && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                              +{staff.specializations.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                            staff.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {staff.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/staff/${staff.id}`}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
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
    </DashboardLayout>
  );
}