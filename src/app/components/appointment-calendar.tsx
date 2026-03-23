import { DashboardLayout } from './dashboard-layout';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Appointment {
  id: string;
  time: string;
  duration: number;
  client: string;
  service: string;
  staff: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  color: string;
}

const mockAppointments: Appointment[] = [
  {
    id: '1',
    time: '09:00',
    duration: 60,
    client: 'Sarah Mitchell',
    service: 'Hair Coloring',
    staff: 'Amanda',
    status: 'confirmed',
    color: 'blue',
  },
  {
    id: '2',
    time: '10:30',
    duration: 45,
    client: 'Jessica Lee',
    service: 'Women\'s Haircut',
    staff: 'Amanda',
    status: 'confirmed',
    color: 'blue',
  },
  {
    id: '3',
    time: '09:00',
    duration: 90,
    client: 'Rachel Chen',
    service: 'Balayage',
    staff: 'Maria',
    status: 'confirmed',
    color: 'purple',
  },
  {
    id: '4',
    time: '11:30',
    duration: 60,
    client: 'Emily Watson',
    service: 'Gel Manicure',
    staff: 'Maria',
    status: 'pending',
    color: 'purple',
  },
  {
    id: '5',
    time: '13:00',
    duration: 120,
    client: 'Lisa Thompson',
    service: 'Full Color',
    staff: 'Amanda',
    status: 'confirmed',
    color: 'blue',
  },
  {
    id: '6',
    time: '14:00',
    duration: 45,
    client: 'Nicole Brown',
    service: 'Manicure',
    staff: 'Maria',
    status: 'confirmed',
    color: 'purple',
  },
  {
    id: '7',
    time: '15:30',
    duration: 60,
    client: 'Maria Rodriguez',
    service: 'Facial Treatment',
    staff: 'Sarah',
    status: 'confirmed',
    color: 'green',
  },
  {
    id: '8',
    time: '16:00',
    duration: 45,
    client: 'Amanda Foster',
    service: 'Women\'s Haircut',
    staff: 'Amanda',
    status: 'pending',
    color: 'blue',
  },
];

const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00',
];

const staffMembers = [
  { id: '1', name: 'Amanda', color: 'blue' },
  { id: '2', name: 'Maria', color: 'purple' },
  { id: '3', name: 'Sarah', color: 'green' },
];

export function AppointmentCalendar() {
  const [view, setView] = useState<'day' | 'week'>('day');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 5)); // Feb 5, 2026
  const [selectedStaff, setSelectedStaff] = useState<string>('all'); // NEW: For mobile staff filter

  const getAppointmentPosition = (time: string, duration: number) => {
    const [hours, minutes] = time.split(':').map(Number);
    const startMinutes = hours * 60 + minutes;
    const startOfDay = 8 * 60; // 8:00 AM
    const top = ((startMinutes - startOfDay) / 30) * 60; // 60px per 30min slot
    const height = (duration / 30) * 60;
    return { top, height };
  };

  // Filter appointments for mobile list view
  const filteredAppointments = selectedStaff === 'all' 
    ? mockAppointments 
    : mockAppointments.filter(apt => apt.staff === selectedStaff);

  // Sort appointments by time
  const sortedAppointments = [...filteredAppointments].sort((a, b) => {
    return a.time.localeCompare(b.time);
  });

  return (
    <DashboardLayout>
      {/* MOBILE VIEW: List format */}
      <div className="md:hidden h-screen flex flex-col bg-gray-50">
        {/* Mobile Header - Sticky */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          {/* Date Navigation */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-xl font-semibold text-gray-900">Appointments</h1>
              <Link
                to="/appointments/new"
                className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <Plus className="w-5 h-5" />
              </Link>
            </div>
            
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentDate(new Date(currentDate.setDate(currentDate.getDate() - 1)))}
                className="p-2 hover:bg-gray-100 rounded-md"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              
              <div className="text-center">
                <div className="text-sm font-semibold text-gray-900">
                  {currentDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </div>
                <button
                  onClick={() => setCurrentDate(new Date())}
                  className="text-xs text-blue-600 font-medium"
                >
                  Today
                </button>
              </div>
              
              <button
                onClick={() => setCurrentDate(new Date(currentDate.setDate(currentDate.getDate() + 1)))}
                className="p-2 hover:bg-gray-100 rounded-md"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="px-4 py-3 bg-gray-50 flex justify-around text-center">
            <div>
              <div className="text-xl font-bold text-gray-900">{mockAppointments.length}</div>
              <div className="text-xs text-gray-600">Total</div>
            </div>
            <div>
              <div className="text-xl font-bold text-green-600">{mockAppointments.filter(a => a.status === 'confirmed').length}</div>
              <div className="text-xs text-gray-600">Confirmed</div>
            </div>
            <div>
              <div className="text-xl font-bold text-yellow-600">{mockAppointments.filter(a => a.status === 'pending').length}</div>
              <div className="text-xs text-gray-600">Pending</div>
            </div>
          </div>

          {/* Staff Filter Tabs */}
          <div className="px-4 py-3 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              <button
                onClick={() => setSelectedStaff('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedStaff === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                All Staff ({mockAppointments.length})
              </button>
              {staffMembers.map((staff) => {
                const count = mockAppointments.filter(apt => apt.staff === staff.name).length;
                return (
                  <button
                    key={staff.id}
                    onClick={() => setSelectedStaff(staff.name)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedStaff === staff.name
                        ? staff.color === 'blue'
                          ? 'bg-blue-600 text-white'
                          : staff.color === 'purple'
                          ? 'bg-purple-600 text-white'
                          : 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {staff.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Appointments List */}
        <div className="flex-1 overflow-auto p-4">
          {sortedAppointments.length === 0 ? (
            <div className="text-center py-12">
              <CalendarIcon className="w-16 h-16 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-1">No Appointments</h3>
              <p className="text-sm text-gray-600 mb-4">
                {selectedStaff === 'all' 
                  ? 'No appointments scheduled for this day.'
                  : `No appointments for ${selectedStaff} today.`}
              </p>
              <Link
                to="/appointments/new"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                Book Appointment
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className={`bg-white rounded-lg p-4 border-l-4 shadow-sm ${
                    apt.color === 'blue'
                      ? 'border-blue-500'
                      : apt.color === 'purple'
                      ? 'border-purple-500'
                      : 'border-green-500'
                  }`}
                >
                  {/* Time & Status */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-semibold text-gray-900">
                        {apt.time}
                      </span>
                      <span className="text-sm text-gray-600">
                        • {apt.duration} min
                      </span>
                    </div>
                    {apt.status === 'pending' ? (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded">
                        Pending
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                        Confirmed
                      </span>
                    )}
                  </div>

                  {/* Client & Service */}
                  <div className="mb-3">
                    <div className="text-base font-semibold text-gray-900 mb-1">
                      {apt.client}
                    </div>
                    <div className="text-sm text-gray-700">{apt.service}</div>
                  </div>

                  {/* Staff */}
                  <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      with <span className="font-medium text-gray-900">{apt.staff}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP VIEW: Calendar Grid */}
      <div className="hidden md:flex h-full flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-semibold text-gray-900">Appointments</h1>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentDate(new Date(currentDate.setDate(currentDate.getDate() - 1)))}
                  className="p-2 hover:bg-gray-100 rounded-md"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={() => setCurrentDate(new Date())}
                  className="px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md"
                >
                  Today
                </button>
                <button
                  onClick={() => setCurrentDate(new Date(currentDate.setDate(currentDate.getDate() + 1)))}
                  className="p-2 hover:bg-gray-100 rounded-md"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
                <div className="text-lg font-semibold text-gray-900 ml-2">
                  {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex border border-gray-300 rounded-md">
                <button
                  onClick={() => setView('day')}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    view === 'day'
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Day
                </button>
                <button
                  onClick={() => setView('week')}
                  className={`px-4 py-2 text-sm font-medium transition-colors border-l border-gray-300 ${
                    view === 'week'
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Week
                </button>
              </div>
              <Link
                to="/appointments/new"
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 inline mr-2" />
                New Appointment
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                <span className="font-medium text-gray-900">{mockAppointments.length}</span> appointments today
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                <span className="font-medium text-gray-900">
                  {mockAppointments.filter(a => a.status === 'confirmed').length}
                </span> confirmed
              </span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                <span className="font-medium text-gray-900">{staffMembers.length}</span> staff working
              </span>
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        {view === 'day' && (
          <div className="flex-1 overflow-auto p-6 bg-gray-50">
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="grid grid-cols-4">
                {/* Time column */}
                <div className="border-r border-gray-200">
                  <div className="h-12 border-b border-gray-200 bg-gray-50 px-4 flex items-center">
                    <span className="text-sm font-medium text-gray-600">Time</span>
                  </div>
                  {timeSlots.map((time) => (
                    <div key={time} className="h-[60px] border-b border-gray-200 px-4 flex items-start pt-2">
                      <span className="text-sm text-gray-600">{time}</span>
                    </div>
                  ))}
                </div>

                {/* Staff columns */}
                {staffMembers.map((staff) => (
                  <div key={staff.id} className="border-r border-gray-200 last:border-r-0 relative">
                    <div className="h-12 border-b border-gray-200 bg-gray-50 px-4 flex items-center">
                      <span className="text-sm font-medium text-gray-900">{staff.name}</span>
                    </div>
                    <div className="relative" style={{ height: timeSlots.length * 60 }}>
                      {/* Time slot grid */}
                      {timeSlots.map((time, index) => (
                        <div
                          key={time}
                          className="absolute w-full border-b border-gray-200"
                          style={{ top: index * 60, height: 60 }}
                        />
                      ))}
                      
                      {/* Appointments */}
                      {mockAppointments
                        .filter((apt) => apt.staff === staff.name)
                        .map((apt) => {
                          const { top, height } = getAppointmentPosition(apt.time, apt.duration);
                          return (
                            <div
                              key={apt.id}
                              className={`absolute left-1 right-1 rounded-md p-2 cursor-pointer hover:shadow-md transition-shadow ${
                                apt.color === 'blue'
                                  ? 'bg-blue-100 border border-blue-300'
                                  : apt.color === 'purple'
                                  ? 'bg-purple-100 border border-purple-300'
                                  : 'bg-green-100 border border-green-300'
                              }`}
                              style={{ top: `${top}px`, height: `${height}px` }}
                            >
                              <div className="text-xs font-semibold text-gray-900 mb-0.5">
                                {apt.client}
                              </div>
                              <div className="text-xs text-gray-700 mb-0.5">{apt.service}</div>
                              <div className="text-xs text-gray-600">
                                {apt.time} • {apt.duration}min
                              </div>
                              {apt.status === 'pending' && (
                                <div className="mt-1">
                                  <span className="text-xs bg-yellow-200 text-yellow-800 px-1.5 py-0.5 rounded">
                                    Pending
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'week' && (
          <div className="flex-1 overflow-auto p-6 bg-gray-50">
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="grid grid-cols-8">
                {/* Time column */}
                <div className="border-r border-gray-200">
                  <div className="h-12 border-b border-gray-200 bg-gray-50" />
                  {timeSlots.map((time) => (
                    <div key={time} className="h-[60px] border-b border-gray-200 px-2 flex items-start pt-2">
                      <span className="text-xs text-gray-600">{time}</span>
                    </div>
                  ))}
                </div>

                {/* Day columns */}
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dayIndex) => (
                  <div key={day} className="border-r border-gray-200 last:border-r-0 relative">
                    <div className="h-12 border-b border-gray-200 bg-gray-50 px-2 flex flex-col items-center justify-center">
                      <span className="text-xs font-medium text-gray-600">{day}</span>
                      <span className={`text-sm font-semibold ${dayIndex === 3 ? 'text-blue-600' : 'text-gray-900'}`}>
                        {dayIndex + 3}
                      </span>
                    </div>
                    <div className="relative" style={{ height: timeSlots.length * 60 }}>
                      {timeSlots.map((time, index) => (
                        <div
                          key={time}
                          className="absolute w-full border-b border-gray-200"
                          style={{ top: index * 60, height: 60 }}
                        />
                      ))}
                      
                      {/* Only show appointments on Thursday (current day) */}
                      {dayIndex === 3 &&
                        mockAppointments.slice(0, 3).map((apt) => {
                          const { top, height } = getAppointmentPosition(apt.time, apt.duration);
                          return (
                            <div
                              key={apt.id}
                              className={`absolute left-0.5 right-0.5 rounded p-1 ${
                                apt.color === 'blue'
                                  ? 'bg-blue-100 border border-blue-300'
                                  : apt.color === 'purple'
                                  ? 'bg-purple-100 border border-purple-300'
                                  : 'bg-green-100 border border-green-300'
                              }`}
                              style={{ top: `${top}px`, height: `${height}px` }}
                            >
                              <div className="text-xs font-semibold text-gray-900 truncate">
                                {apt.client}
                              </div>
                              <div className="text-xs text-gray-600 truncate">{apt.time}</div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}