import { useState } from 'react';
import { DashboardLayout } from './dashboard-layout';
import { Search, UserPlus, Mail, Shield, Edit2, Trash2 } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'invited' | 'inactive';
  lastActive?: string;
  avatar?: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@salon.com',
    role: 'Owner',
    status: 'active',
    lastActive: '2 hours ago',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@salon.com',
    role: 'Manager',
    status: 'active',
    lastActive: '1 day ago',
  },
  {
    id: '3',
    name: 'Mike Chen',
    email: 'mike@salon.com',
    role: 'Stylist',
    status: 'active',
    lastActive: '3 hours ago',
  },
  {
    id: '4',
    name: 'Emma Wilson',
    email: 'emma@salon.com',
    role: 'Receptionist',
    status: 'active',
    lastActive: '5 minutes ago',
  },
  {
    id: '5',
    name: 'Lisa Anderson',
    email: 'lisa@salon.com',
    role: 'Stylist',
    status: 'invited',
  },
];

const roles = [
  {
    name: 'Owner',
    description: 'Full system access, billing, and user management',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
  },
  {
    name: 'Manager',
    description: 'Manage staff, appointments, inventory, and reports',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
  },
  {
    name: 'Stylist',
    description: 'View schedule, manage own appointments, access POS',
    color: 'bg-green-100 text-green-700 border-green-200',
  },
  {
    name: 'Receptionist',
    description: 'Book appointments, check-in clients, basic POS',
    color: 'bg-amber-100 text-amber-700 border-amber-200',
  },
];

export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">User Management</h1>
          <p className="text-gray-600 text-sm">
            Manage team members and their permissions
          </p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
          {/* Search and Actions */}
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <div className="flex-1 sm:max-w-md">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search users..."
                    className="w-full pl-9 sm:pl-10 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <button
                onClick={() => setShowInviteModal(true)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-all font-medium text-sm"
              >
                <UserPlus className="w-4 h-4" />
                Invite User
              </button>
            </div>
          </div>

          {/* User List - Mobile: Cards / Desktop: List */}
          <div className="divide-y divide-gray-200">
            {mockUsers.map((user) => (
              <div key={user.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                {/* Mobile Layout */}
                <div className="md:hidden space-y-3">
                  {/* Header Row */}
                  <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold text-base">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-medium text-gray-900 truncate">{user.name}</h3>
                        {user.status === 'invited' && (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full flex-shrink-0">
                            Pending
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">{user.email}</p>
                      {user.lastActive && (
                        <p className="text-xs text-gray-500 mt-0.5">Last active {user.lastActive}</p>
                      )}
                    </div>
                  </div>

                  {/* Role & Actions Row */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-700">{user.role}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg active:scale-95 transition-all">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg active:scale-95 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>

                    {/* User Info */}
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-gray-900">{user.name}</h3>
                        {user.status === 'invited' && (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">
                            Pending
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      {user.lastActive && (
                        <p className="text-xs text-gray-500 mt-0.5">Last active {user.lastActive}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Role Badge */}
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-700">{user.role}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Roles & Permissions Section */}
        <div className="mt-6 sm:mt-8 bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Roles & Permissions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {roles.map((role) => (
              <div
                key={role.name}
                className={`p-4 border-2 rounded-lg ${role.color} cursor-pointer hover:shadow-md active:scale-[0.98] transition-all`}
                onClick={() => setSelectedRole(role.name)}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-sm sm:text-base">{role.name}</h4>
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 opacity-60 flex-shrink-0" />
                </div>
                <p className="text-xs sm:text-sm opacity-80">{role.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Invite Modal */}
        {showInviteModal && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowInviteModal(false)}
          >
            <div 
              className="bg-white rounded-lg shadow-xl max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Invite User</h3>
                <p className="text-sm text-gray-600 mt-1">Send an invitation to join your salon team</p>
              </div>

              <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="colleague@salon.com"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Role
                  </label>
                  <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Stylist</option>
                    <option>Receptionist</option>
                    <option>Manager</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Personal Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Welcome to the team!"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-gray-50 flex items-center justify-end gap-3 rounded-b-lg">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg active:scale-95 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Send Invitation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}