import { ClientPortalLayout } from './client-portal-layout';
import { useState } from 'react';
import { Calendar, Clock, MapPin, Phone, X, CheckCircle, ChevronRight } from 'lucide-react';

interface Appointment {
  id: string;
  date: string;
  time: string;
  service: string;
  staff: string;
  duration: number;
  price: number;
  status: 'upcoming' | 'completed' | 'cancelled';
}

const mockAppointments: Appointment[] = [
  {
    id: '1',
    date: '2026-02-10',
    time: '10:00 AM',
    service: 'Hair Coloring',
    staff: 'Amanda',
    duration: 120,
    price: 135,
    status: 'upcoming',
  },
  {
    id: '2',
    date: '2026-01-08',
    time: '9:00 AM',
    service: 'Hair Coloring',
    staff: 'Amanda',
    duration: 60,
    price: 185,
    status: 'completed',
  },
  {
    id: '3',
    date: '2025-12-10',
    time: '2:00 PM',
    service: 'Hair Styling',
    staff: 'Amanda',
    duration: 45,
    price: 95,
    status: 'completed',
  },
  {
    id: '4',
    date: '2025-11-15',
    time: '10:00 AM',
    service: 'Hair Coloring',
    staff: 'Amanda',
    duration: 150,
    price: 220,
    status: 'completed',
  },
  {
    id: '5',
    date: '2025-10-18',
    time: '11:30 AM',
    service: 'Women\'s Haircut',
    staff: 'Amanda',
    duration: 45,
    price: 75,
    status: 'completed',
  },
];

export function ClientAppointments() {
  const [appointments] = useState<Appointment[]>(mockAppointments);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const filteredAppointments = appointments.filter((apt) => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return apt.status === 'upcoming';
    if (filter === 'past') return apt.status === 'completed' || apt.status === 'cancelled';
    return true;
  });

  const upcomingCount = appointments.filter(a => a.status === 'upcoming').length;
  const completedCount = appointments.filter(a => a.status === 'completed').length;
  const lifetimeSpent = appointments.filter(a => a.status === 'completed').reduce((sum, a) => sum + a.price, 0);

  const handleCancelClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowCancelModal(true);
  };

  const handleConfirmCancel = () => {
    setShowCancelModal(false);
    setSelectedAppointment(null);
  };

  return (
    <ClientPortalLayout>
      <div>
        {/* Header - Mobile Optimized */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-1 md:mb-2">My Appointments</h1>
          <p className="text-sm md:text-base text-gray-600">View and manage your appointments.</p>
        </div>

        {/* Stats - Mobile Optimized */}
        <div className="grid grid-cols-3 gap-3 md:gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <div className="text-xs md:text-sm text-gray-600 mb-1">Upcoming</div>
            <div className="text-2xl md:text-3xl font-semibold text-blue-600">{upcomingCount}</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <div className="text-xs md:text-sm text-gray-600 mb-1">Total Visits</div>
            <div className="text-2xl md:text-3xl font-semibold text-gray-900">{completedCount}</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <div className="text-xs md:text-sm text-gray-600 mb-1">Spent</div>
            <div className="text-xl md:text-2xl font-semibold text-gray-900">
              ₱{lifetimeSpent}
            </div>
          </div>
        </div>

        {/* Filters - Mobile Optimized */}
        <div className="mb-5 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2.5 md:py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap active:scale-95 ${
              filter === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300'
            }`}
          >
            All Appointments
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-4 py-2.5 md:py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap active:scale-95 ${
              filter === 'upcoming'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300'
            }`}
          >
            Upcoming ({upcomingCount})
          </button>
          <button
            onClick={() => setFilter('past')}
            className={`px-4 py-2.5 md:py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap active:scale-95 ${
              filter === 'past'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300'
            }`}
          >
            Past
          </button>
        </div>

        {/* Appointments List - Mobile Optimized */}
        <div className="space-y-4">
          {filteredAppointments.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 md:p-12 text-center">
              <Calendar className="w-12 h-12 md:w-16 md:h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-base md:text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
              <p className="text-sm md:text-base text-gray-600 mb-6">You don't have any {filter} appointments.</p>
            </div>
          ) : (
            filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className={`bg-white rounded-xl border-2 p-5 md:p-6 transition-all ${
                  appointment.status === 'upcoming'
                    ? 'border-blue-200 shadow-sm'
                    : 'border-gray-200'
                }`}
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
                        {appointment.service}
                      </h3>
                      {appointment.status === 'upcoming' && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                          Upcoming
                        </span>
                      )}
                      {appointment.status === 'completed' && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-gray-700">
                      <Calendar className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-sm md:text-base font-medium">
                        {new Date(appointment.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-sm md:text-base">{appointment.time} • {appointment.duration} min</span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                    <div>
                      <div className="text-xs md:text-sm text-gray-600 mb-1">Stylist</div>
                      <div className="font-semibold text-gray-900 text-sm md:text-base">{appointment.staff}</div>
                    </div>
                    <div>
                      <div className="text-xs md:text-sm text-gray-600 mb-1">Price</div>
                      <div className="font-semibold text-gray-900 text-sm md:text-base">₱{appointment.price}</div>
                    </div>
                  </div>

                  {/* Location for upcoming */}
                  {appointment.status === 'upcoming' && (
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-start gap-3 text-sm text-gray-600">
                        <MapPin className="w-5 h-5 flex-shrink-0 text-gray-400" />
                        <div>
                          Downtown Beauty Studio<br />
                          123 Main Street, New York, NY 10001
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions for upcoming - Mobile Optimized */}
                  {appointment.status === 'upcoming' && (
                    <div className="pt-4 border-t border-gray-200 space-y-2">
                      <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 active:scale-95 transition-all">
                        Reschedule Appointment
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleCancelClick(appointment)}
                          className="px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 active:scale-95 transition-all"
                        >
                          Cancel
                        </button>
                        <a
                          href="tel:555-123-4567"
                          className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 active:scale-95 transition-all"
                        >
                          <Phone className="w-4 h-4" />
                          Call Salon
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Cancel Confirmation Modal - Mobile Optimized */}
      {showCancelModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full md:max-w-md">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Cancel Appointment</h2>
              <button
                onClick={() => setShowCancelModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 space-y-4">
              <p className="text-sm text-gray-700">
                Are you sure you want to cancel your appointment for{' '}
                <strong>{selectedAppointment.service}</strong> on{' '}
                <strong>
                  {new Date(selectedAppointment.date).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </strong>{' '}
                at <strong>{selectedAppointment.time}</strong>?
              </p>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-800">
                  Please cancel at least 24 hours in advance to avoid a cancellation fee.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Keep Appointment
              </button>
              <button
                onClick={handleConfirmCancel}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 active:scale-95 transition-all"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </ClientPortalLayout>
  );
}