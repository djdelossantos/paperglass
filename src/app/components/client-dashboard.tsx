import { ClientPortalLayout } from './client-portal-layout';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Star, Gift, Phone, Mail, MapPin } from 'lucide-react';

const upcomingAppointment = {
  id: '1',
  date: '2026-02-10',
  time: '10:00 AM',
  service: 'Hair Coloring',
  staff: 'Amanda',
  duration: 120,
  price: 135,
};

const recentVisits = [
  {
    id: '1',
    date: '2026-01-08',
    service: 'Hair Coloring',
    staff: 'Amanda',
    price: 185,
  },
  {
    id: '2',
    date: '2025-12-10',
    service: 'Hair Styling',
    staff: 'Amanda',
    price: 95,
  },
  {
    id: '3',
    date: '2025-11-15',
    service: 'Hair Coloring',
    staff: 'Amanda',
    price: 220,
  },
];

export function ClientDashboard() {
  return (
    <ClientPortalLayout>
      <div>
        {/* Welcome Section */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">Welcome back, Sarah!</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your appointments and explore our services.</p>
        </div>

        {/* Upcoming Appointment - Mobile Optimized */}
        {upcomingAppointment && (
          <div className="mb-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 sm:p-6 text-white shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div>
                <div className="text-blue-100 text-xs sm:text-sm mb-1">Your Next Appointment</div>
                <h2 className="text-xl sm:text-2xl font-semibold">{upcomingAppointment.service}</h2>
              </div>
              <Link
                to="/client/appointments"
                className="inline-flex items-center justify-center px-4 py-2 bg-white text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors"
              >
                View Details
              </Link>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-100 flex-shrink-0" />
                <span className="font-medium text-sm sm:text-base">
                  {new Date(upcomingAppointment.date).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-100 flex-shrink-0" />
                <span className="font-medium text-sm sm:text-base">{upcomingAppointment.time}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-blue-400">
              <div>
                <div className="text-blue-100 text-xs mb-1">Stylist</div>
                <div className="font-medium text-sm">{upcomingAppointment.staff}</div>
              </div>
              <div className="text-center">
                <div className="text-blue-100 text-xs mb-1">Duration</div>
                <div className="font-medium text-sm">{upcomingAppointment.duration} min</div>
              </div>
              <div className="text-right">
                <div className="text-blue-100 text-xs mb-1">Price</div>
                <div className="font-medium text-sm">₱{upcomingAppointment.price}</div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions - Mobile Optimized */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
          <Link
            to="/client/book"
            className="bg-white rounded-xl border-2 border-gray-200 p-4 sm:p-6 hover:border-blue-500 hover:shadow-lg transition-all active:scale-95"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">Book Appointment</h3>
            <p className="text-xs sm:text-sm text-gray-600">Schedule your next visit</p>
          </Link>

          <Link
            to="/client/appointments"
            className="bg-white rounded-xl border-2 border-gray-200 p-4 sm:p-6 hover:border-blue-500 hover:shadow-lg transition-all active:scale-95"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">My Appointments</h3>
            <p className="text-xs sm:text-sm text-gray-600">View your history</p>
          </Link>
        </div>

        {/* Recent Visits - Mobile Optimized */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Visits</h2>
            <Link to="/client/appointments" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View all →
            </Link>
          </div>
          
          <div className="space-y-3">
            {recentVisits.map((visit) => (
              <div key={visit.id} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <div className="text-center flex-shrink-0">
                    <div className="text-sm font-medium text-gray-900">
                      {new Date(visit.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(visit.date).getFullYear()}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-gray-900 text-sm sm:text-base truncate">{visit.service}</div>
                    <div className="text-xs sm:text-sm text-gray-600">with {visit.staff}</div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <div className="font-semibold text-gray-900 text-sm sm:text-base">₱{visit.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Cards - Mobile Stacked */}
        <div className="space-y-4 sm:space-y-6">
          {/* Loyalty Card - Mobile Optimized */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Gift className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-gray-900">Loyalty Rewards</h3>
            </div>
            <div className="mb-4">
              <div className="text-3xl sm:text-4xl font-bold text-gray-900">12</div>
              <div className="text-sm text-gray-600">Total Visits</div>
            </div>
            <div className="mb-4">
              <div className="text-sm text-gray-600 mb-2">Next reward in 3 visits</div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="bg-purple-600 h-3 rounded-full transition-all" style={{ width: '75%' }} />
              </div>
            </div>
            <div className="text-xs sm:text-sm text-gray-700 bg-purple-50 border border-purple-100 rounded-lg p-3">
              <strong>Your next reward:</strong> 20% off any service
            </div>
          </div>

          {/* Preferred Stylist - Mobile Optimized */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-yellow-500" />
              <h3 className="font-semibold text-gray-900">Preferred Stylist</h3>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-semibold text-blue-600">A</span>
              </div>
              <div>
                <div className="font-medium text-gray-900 text-lg">Amanda</div>
                <div className="text-sm text-gray-600">Senior Stylist</div>
              </div>
            </div>
            <Link
              to="/client/book"
              className="w-full block text-center px-4 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
            >
              Book with Amanda
            </Link>
          </div>

          {/* Contact Info - Mobile Optimized */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Salon Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="text-gray-700">
                  123 Main Street<br />
                  New York, NY 10001
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <a href="tel:555-123-4567" className="text-blue-600 hover:text-blue-700 font-medium">
                  (555) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <a href="mailto:hello@downtownbeauty.com" className="text-blue-600 hover:text-blue-700 font-medium break-all">
                  hello@downtownbeauty.com
                </a>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="text-xs font-medium text-gray-700 mb-2">Hours</div>
              <div className="text-xs text-gray-600 space-y-1">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ClientPortalLayout>
  );
}