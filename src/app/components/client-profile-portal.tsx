import { ClientPortalLayout } from './client-portal-layout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Calendar, Gift, Edit, User } from 'lucide-react';

const clientInfo = {
  name: 'Sarah Mitchell',
  email: 'sarah.mitchell@email.com',
  phone: '(555) 123-4567',
  birthday: '1988-06-12',
  address: '123 Main Street, New York, NY 10001',
  memberSince: '2024-03-15',
  totalVisits: 12,
  lifetimeSpent: 1840,
  preferences: {
    preferredStaff: 'Amanda',
    preferredTime: 'Morning (9am-12pm)',
    notifications: 'Email and SMS',
  },
};

export function ClientProfilePortal() {
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = () => {
    // Clear all user data from localStorage
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('assignedBranch');
    localStorage.removeItem('selectedBranch');
    navigate('/');
  };

  return (
    <ClientPortalLayout>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">My Profile</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your information and preferences.</p>
        </div>

        <div className="space-y-4">
          {/* Profile Header Card - Mobile Optimized */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl sm:text-3xl font-semibold text-white">SM</span>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 truncate">{clientInfo.name}</h2>
                <div className="text-sm text-gray-600">Member since {new Date(clientInfo.memberSince).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600">{clientInfo.totalVisits}</div>
                <div className="text-xs sm:text-sm text-gray-600">Total Visits</div>
              </div>
              <div className="bg-purple-50 rounded-xl p-4">
                <div className="text-2xl sm:text-3xl font-bold text-purple-600">₱{clientInfo.lifetimeSpent}</div>
                <div className="text-xs sm:text-sm text-gray-600">Lifetime Spent</div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 text-base sm:text-lg">Contact Information</h3>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="p-2 text-gray-400 hover:text-blue-600 rounded-lg active:scale-95 transition-all"
              >
                <Edit className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Email</div>
                  <div className="text-sm sm:text-base text-gray-900 break-all">{clientInfo.email}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Phone</div>
                  <a href={`tel:${clientInfo.phone}`} className="text-sm sm:text-base text-blue-600 hover:text-blue-700 font-medium">
                    {clientInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Address</div>
                  <div className="text-sm sm:text-base text-gray-900">{clientInfo.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Birthday</div>
                  <div className="text-sm sm:text-base text-gray-900">
                    {new Date(clientInfo.birthday).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 text-base sm:text-lg">Preferences</h3>
              <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg active:scale-95 transition-all">
                <Edit className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-xs sm:text-sm text-gray-600 mb-1.5">Preferred Stylist</div>
                <div className="text-sm sm:text-base font-medium text-gray-900">{clientInfo.preferences.preferredStaff}</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm text-gray-600 mb-1.5">Preferred Time</div>
                <div className="text-sm sm:text-base font-medium text-gray-900">{clientInfo.preferences.preferredTime}</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm text-gray-600 mb-1.5">Notifications</div>
                <div className="text-sm sm:text-base font-medium text-gray-900">{clientInfo.preferences.notifications}</div>
              </div>
            </div>
          </div>

          {/* Loyalty Info */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-5 sm:p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Gift className="w-5 h-5 sm:w-6 sm:h-6" />
              <h3 className="font-semibold text-base sm:text-lg">Loyalty Member</h3>
            </div>
            <div className="mb-4">
              <div className="text-3xl sm:text-4xl font-bold mb-1">{clientInfo.totalVisits} Visits</div>
              <div className="text-sm sm:text-base text-purple-100">You're doing amazing!</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-xs sm:text-sm text-purple-100 mb-2">Next reward in 3 visits</div>
              <div className="w-full bg-white/20 rounded-full h-2 mb-3">
                <div className="bg-white h-2 rounded-full" style={{ width: '75%' }} />
              </div>
              <div className="text-xs sm:text-sm font-medium">
                <strong>Your next reward:</strong> 20% off any service
              </div>
            </div>
          </div>

          {/* Account Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Account</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-3 text-left text-sm sm:text-base font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all active:scale-95">
                Change Password
              </button>
              <button className="w-full px-4 py-3 text-left text-sm sm:text-base font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all active:scale-95">
                Notification Settings
              </button>
              <button 
                onClick={handleSignOut}
                className="w-full px-4 py-3 text-left text-sm sm:text-base font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-all active:scale-95"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </ClientPortalLayout>
  );
}