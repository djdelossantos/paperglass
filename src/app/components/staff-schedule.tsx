import { DashboardLayout } from './dashboard-layout';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, Clock, AlertCircle, Plus, Settings } from 'lucide-react';
import { useState } from 'react';

interface StaffSchedule {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  schedule: {
    [date: string]: {
      shift: 'morning' | 'afternoon' | 'full' | 'off';
      hours: string;
      hasConflict?: boolean;
      conflictReason?: string;
    };
  };
}

const mockStaffSchedules: StaffSchedule[] = [
  {
    id: '1',
    name: 'Amanda Foster',
    role: 'Senior Stylist',
    schedule: {
      '2026-02-09': { shift: 'full', hours: '9:00 AM - 6:00 PM' },
      '2026-02-10': { shift: 'full', hours: '9:00 AM - 6:00 PM' },
      '2026-02-11': { shift: 'full', hours: '9:00 AM - 6:00 PM', hasConflict: true, conflictReason: '8 appointments booked' },
      '2026-02-12': { shift: 'full', hours: '9:00 AM - 8:00 PM' },
      '2026-02-13': { shift: 'full', hours: '9:00 AM - 8:00 PM' },
      '2026-02-14': { shift: 'morning', hours: '9:00 AM - 1:00 PM' },
      '2026-02-15': { shift: 'off', hours: 'Off' },
    },
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Stylist',
    schedule: {
      '2026-02-09': { shift: 'off', hours: 'Off' },
      '2026-02-10': { shift: 'full', hours: '10:00 AM - 7:00 PM' },
      '2026-02-11': { shift: 'full', hours: '10:00 AM - 7:00 PM' },
      '2026-02-12': { shift: 'full', hours: '10:00 AM - 7:00 PM' },
      '2026-02-13': { shift: 'afternoon', hours: '1:00 PM - 7:00 PM' },
      '2026-02-14': { shift: 'full', hours: '10:00 AM - 7:00 PM' },
      '2026-02-15': { shift: 'full', hours: '10:00 AM - 7:00 PM' },
    },
  },
  {
    id: '3',
    name: 'Jessica Martinez',
    role: 'Nail Technician',
    schedule: {
      '2026-02-09': { shift: 'full', hours: '9:00 AM - 5:00 PM' },
      '2026-02-10': { shift: 'full', hours: '9:00 AM - 5:00 PM' },
      '2026-02-11': { shift: 'full', hours: '9:00 AM - 5:00 PM' },
      '2026-02-12': { shift: 'full', hours: '9:00 AM - 5:00 PM' },
      '2026-02-13': { shift: 'full', hours: '9:00 AM - 5:00 PM' },
      '2026-02-14': { shift: 'off', hours: 'Off' },
      '2026-02-15': { shift: 'off', hours: 'Off' },
    },
  },
  {
    id: '4',
    name: 'David Wilson',
    role: 'Colorist',
    schedule: {
      '2026-02-09': { shift: 'afternoon', hours: '12:00 PM - 8:00 PM' },
      '2026-02-10': { shift: 'afternoon', hours: '12:00 PM - 8:00 PM' },
      '2026-02-11': { shift: 'afternoon', hours: '12:00 PM - 8:00 PM' },
      '2026-02-12': { shift: 'afternoon', hours: '12:00 PM - 8:00 PM', hasConflict: true, conflictReason: 'Double booked at 2 PM' },
      '2026-02-13': { shift: 'afternoon', hours: '12:00 PM - 8:00 PM' },
      '2026-02-14': { shift: 'full', hours: '10:00 AM - 8:00 PM' },
      '2026-02-15': { shift: 'off', hours: 'Off' },
    },
  },
  {
    id: '5',
    name: 'Rachel Kim',
    role: 'Esthetician',
    schedule: {
      '2026-02-09': { shift: 'morning', hours: '9:00 AM - 2:00 PM' },
      '2026-02-10': { shift: 'morning', hours: '9:00 AM - 2:00 PM' },
      '2026-02-11': { shift: 'full', hours: '9:00 AM - 6:00 PM' },
      '2026-02-12': { shift: 'full', hours: '9:00 AM - 6:00 PM' },
      '2026-02-13': { shift: 'full', hours: '9:00 AM - 6:00 PM' },
      '2026-02-14': { shift: 'morning', hours: '9:00 AM - 2:00 PM' },
      '2026-02-15': { shift: 'off', hours: 'Off' },
    },
  },
];

export function StaffSchedule() {
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date('2026-02-09'));

  // Generate week dates
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentWeekStart);
    date.setDate(date.getDate() + i);
    return date;
  });

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const formatDayHeader = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentWeekStart(newDate);
  };

  const getShiftStyle = (shift: string) => {
    switch (shift) {
      case 'full':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'morning':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'afternoon':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'off':
        return 'bg-gray-100 text-gray-500 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Staff Schedule</h1>
              <p className="text-sm text-gray-600 mt-1">Manage team availability and shifts</p>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                <Settings className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Settings</span>
                <span className="sm:hidden">Settings</span>
              </button>
              <button className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all">
                <Plus className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Add Shift</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mb-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">Total Staff</div>
            <div className="text-2xl sm:text-2xl font-semibold text-gray-900">{mockStaffSchedules.length}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">Total Shifts</div>
            <div className="text-2xl sm:text-2xl font-semibold text-blue-600">28</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">Conflicts</div>
            <div className="text-2xl sm:text-2xl font-semibold text-red-600">2</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">Coverage Rate</div>
            <div className="text-2xl sm:text-2xl font-semibold text-green-600">94%</div>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="mb-6 flex items-center justify-between bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
          <button
            onClick={() => navigateWeek('prev')}
            className="p-2 hover:bg-gray-100 rounded-lg active:scale-95 transition-all flex-shrink-0"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="flex items-center gap-2 min-w-0">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 flex-shrink-0" />
            <span className="font-semibold text-gray-900 text-xs sm:text-base truncate">
              {weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          <button
            onClick={() => navigateWeek('next')}
            className="p-2 hover:bg-gray-100 rounded-lg active:scale-95 transition-all flex-shrink-0"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Legend */}
        <div className="mb-4 flex flex-wrap gap-3 sm:gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-100 border border-blue-200 rounded"></div>
            <span className="text-gray-600">Full Day</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-100 border border-amber-200 rounded"></div>
            <span className="text-gray-600">Morning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-100 border border-purple-200 rounded"></div>
            <span className="text-gray-600">Afternoon</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-100 border border-gray-200 rounded"></div>
            <span className="text-gray-600">Off</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span className="text-gray-600">Conflict</span>
          </div>
        </div>

        {/* Mobile: Card Layout */}
        <div className="lg:hidden space-y-4">
          {mockStaffSchedules.map((staff) => (
            <div key={staff.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              {/* Staff Header */}
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">
                      {staff.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/staff/${staff.id}/schedule`}
                      className="font-semibold text-gray-900 hover:text-blue-600 block truncate"
                    >
                      {staff.name}
                    </Link>
                    <div className="text-xs text-gray-600">{staff.role}</div>
                  </div>
                </div>
              </div>

              {/* Week Schedule Grid */}
              <div className="p-3">
                <div className="grid grid-cols-2 gap-2">
                  {weekDates.map((date) => {
                    const dateStr = formatDate(date);
                    const daySchedule = staff.schedule[dateStr];
                    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                    const dayDate = date.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' });

                    if (!daySchedule) {
                      return (
                        <div key={dateStr} className="border border-dashed border-gray-300 rounded-lg p-2 text-center">
                          <div className="text-xs font-medium text-gray-500 mb-1">{dayName} {dayDate}</div>
                          <button className="text-xs text-gray-400 hover:text-blue-600">
                            + Add
                          </button>
                        </div>
                      );
                    }

                    return (
                      <button
                        key={dateStr}
                        className={`relative rounded-lg p-2 border text-left transition-all active:scale-95 ${getShiftStyle(
                          daySchedule.shift
                        )}`}
                      >
                        <div className="text-xs font-medium mb-1 flex items-center justify-between">
                          <span>{dayName} {dayDate}</span>
                          {daySchedule.hasConflict && (
                            <AlertCircle className="w-3 h-3 text-red-600 flex-shrink-0" />
                          )}
                        </div>
                        <div className="text-xs font-semibold capitalize">{daySchedule.shift}</div>
                        <div className="text-xs opacity-75 mt-0.5">{daySchedule.hours}</div>
                        {daySchedule.hasConflict && (
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full"></div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Schedule Table */}
        <div className="hidden lg:block bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-max">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50 z-10 min-w-[180px]">
                    Staff Member
                  </th>
                  {weekDates.map((date) => (
                    <th
                      key={formatDate(date)}
                      className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[140px]"
                    >
                      <div>{formatDayHeader(date)}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mockStaffSchedules.map((staff) => (
                  <tr key={staff.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 sticky left-0 bg-white z-10 border-r border-gray-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-semibold text-sm">
                            {staff.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <Link
                            to={`/staff/${staff.id}/schedule`}
                            className="font-medium text-gray-900 hover:text-blue-600 text-sm block truncate"
                          >
                            {staff.name}
                          </Link>
                          <div className="text-xs text-gray-500 truncate">{staff.role}</div>
                        </div>
                      </div>
                    </td>
                    {weekDates.map((date) => {
                      const dateStr = formatDate(date);
                      const daySchedule = staff.schedule[dateStr];
                      
                      if (!daySchedule) {
                        return (
                          <td key={dateStr} className="px-4 py-4 text-center">
                            <button className="w-full py-2 text-xs text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded border border-dashed border-gray-300 transition-colors">
                              + Add
                            </button>
                          </td>
                        );
                      }

                      return (
                        <td key={dateStr} className="px-4 py-4">
                          <div className="relative">
                            <button
                              className={`w-full p-2 rounded border text-xs font-medium transition-all hover:shadow-sm ${getShiftStyle(
                                daySchedule.shift
                              )}`}
                            >
                              <div className="flex items-center justify-center gap-1 mb-1">
                                {daySchedule.hasConflict && (
                                  <AlertCircle className="w-3 h-3 text-red-600" />
                                )}
                                <Clock className="w-3 h-3" />
                              </div>
                              <div className="font-semibold capitalize">{daySchedule.shift}</div>
                              <div className="text-xs opacity-75 mt-1">{daySchedule.hours}</div>
                            </button>
                            {daySchedule.hasConflict && (
                              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full"></div>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}