import { DashboardLayout } from './dashboard-layout';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, Download, Filter, CheckCircle, AlertCircle, XCircle, Clock } from 'lucide-react';
import { useState } from 'react';

interface AttendanceRecord {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  date: string;
  clockIn?: string;
  clockOut?: string;
  status: 'on-time' | 'late' | 'absent';
  totalHours?: number;
  scheduledStart: string;
}

const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: '1',
    staffId: '1',
    staffName: 'Amanda Foster',
    role: 'Senior Stylist',
    date: '2026-02-09',
    clockIn: '08:55',
    clockOut: '18:05',
    status: 'on-time',
    totalHours: 9.17,
    scheduledStart: '09:00',
  },
  {
    id: '2',
    staffId: '2',
    staffName: 'Michael Chen',
    role: 'Stylist',
    date: '2026-02-09',
    clockIn: '10:12',
    clockOut: '19:00',
    status: 'late',
    totalHours: 8.8,
    scheduledStart: '10:00',
  },
  {
    id: '3',
    staffId: '3',
    staffName: 'Jessica Martinez',
    role: 'Nail Technician',
    date: '2026-02-09',
    clockIn: '08:58',
    clockOut: '17:05',
    status: 'on-time',
    totalHours: 8.12,
    scheduledStart: '09:00',
  },
  {
    id: '4',
    staffId: '4',
    staffName: 'David Wilson',
    role: 'Colorist',
    date: '2026-02-09',
    status: 'absent',
    scheduledStart: '12:00',
  },
  {
    id: '5',
    staffId: '5',
    staffName: 'Rachel Kim',
    role: 'Esthetician',
    date: '2026-02-09',
    clockIn: '09:02',
    status: 'on-time',
    scheduledStart: '09:00',
  },
];

const statusFilters = ['All', 'On Time', 'Late', 'Absent', 'Present'];

export function AttendanceLog() {
  const [selectedDate, setSelectedDate] = useState(new Date('2026-02-09'));
  const [selectedFilter, setSelectedFilter] = useState('All');

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 1 : -1));
    setSelectedDate(newDate);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-time':
        return {
          bg: 'bg-green-100 text-green-700 border-green-200',
          icon: CheckCircle,
          label: 'On Time',
        };
      case 'late':
        return {
          bg: 'bg-amber-100 text-amber-700 border-amber-200',
          icon: AlertCircle,
          label: 'Late',
        };
      case 'absent':
        return {
          bg: 'bg-red-100 text-red-700 border-red-200',
          icon: XCircle,
          label: 'Absent',
        };
      default:
        return {
          bg: 'bg-blue-100 text-blue-700 border-blue-200',
          icon: Clock,
          label: 'Present',
        };
    }
  };

  const stats = {
    total: mockAttendanceRecords.length,
    present: mockAttendanceRecords.filter(r => r.clockIn).length,
    onTime: mockAttendanceRecords.filter(r => r.status === 'on-time').length,
    late: mockAttendanceRecords.filter(r => r.status === 'late').length,
    absent: mockAttendanceRecords.filter(r => r.status === 'absent').length,
  };

  const filteredRecords = mockAttendanceRecords.filter(record => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Present') return record.clockIn !== undefined;
    if (selectedFilter === 'On Time') return record.status === 'on-time';
    if (selectedFilter === 'Late') return record.status === 'late';
    if (selectedFilter === 'Absent') return record.status === 'absent';
    return true;
  });

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Attendance Log</h1>
              <p className="text-sm text-gray-600 mt-1">Track staff attendance and hours</p>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                <Filter className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Filters</span>
                <span className="sm:hidden">Filter</span>
              </button>
              <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                <Download className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export</span>
                <span className="sm:hidden">Export</span>
              </button>
            </div>
          </div>
        </div>

        {/* Date Navigation */}
        <div className="mb-6 flex items-center justify-between bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
          <button
            onClick={() => navigateDate('prev')}
            className="p-2 hover:bg-gray-100 rounded-lg active:scale-95 transition-all flex-shrink-0"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="flex items-center gap-2 min-w-0">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 flex-shrink-0" />
            <span className="font-semibold text-gray-900 text-xs sm:text-base text-center">
              {formatDate(selectedDate)}
            </span>
          </div>

          <button
            onClick={() => navigateDate('next')}
            className="p-2 hover:bg-gray-100 rounded-lg active:scale-95 transition-all flex-shrink-0"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">Total Staff</div>
            <div className="text-2xl sm:text-2xl font-semibold text-gray-900">{stats.total}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">Present</div>
            <div className="text-2xl sm:text-2xl font-semibold text-blue-600">{stats.present}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">On Time</div>
            <div className="text-2xl sm:text-2xl font-semibold text-green-600">{stats.onTime}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">Late</div>
            <div className="text-2xl sm:text-2xl font-semibold text-amber-600">{stats.late}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="text-xs sm:text-sm text-gray-600 mb-0">Absent</div>
            <div className="text-2xl sm:text-2xl font-semibold text-red-600">{stats.absent}</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-4 border-b border-gray-200">
          <nav className="flex gap-4 sm:gap-6 overflow-x-auto">
            {statusFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`pb-3 sm:pb-4 px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  filter === selectedFilter
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </nav>
        </div>

        {/* Mobile: Card Layout */}
        <div className="md:hidden space-y-3">
          {filteredRecords.map((record) => {
            const statusConfig = getStatusBadge(record.status);
            const StatusIcon = statusConfig.icon;

            return (
              <div key={record.id} className="bg-white rounded-lg border border-gray-200 p-4">
                {/* Staff Info */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold">
                        {record.staffName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/staff/${record.staffId}`}
                        className="font-semibold text-gray-900 hover:text-blue-600 block truncate"
                      >
                        {record.staffName}
                      </Link>
                      <div className="text-sm text-gray-600">{record.role}</div>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border flex-shrink-0 ${statusConfig.bg}`}>
                    <StatusIcon className="w-3 h-3 mr-1" />
                    {statusConfig.label}
                  </span>
                </div>

                {/* Time Info Grid */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Scheduled</div>
                    <div className="text-sm font-medium text-gray-900">{record.scheduledStart}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Clock In</div>
                    <div className="text-sm font-medium text-gray-900">
                      {record.clockIn || <span className="text-gray-400">-</span>}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Clock Out</div>
                    <div className="text-sm font-medium text-gray-900">
                      {record.clockOut ? (
                        record.clockOut
                      ) : record.clockIn ? (
                        <span className="inline-flex items-center gap-1 text-xs text-green-600">
                          <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                          Active
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Total Hours</div>
                    <div className="text-sm font-medium text-gray-900">
                      {record.totalHours ? `${record.totalHours}h` : <span className="text-gray-400">-</span>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop: Attendance Table */}
        <div className="hidden md:block bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Staff Member
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Scheduled
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Clock In
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Clock Out
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Hours
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRecords.map((record) => {
                  const statusConfig = getStatusBadge(record.status);
                  const StatusIcon = statusConfig.icon;

                  return (
                    <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-semibold text-sm">
                              {record.staffName.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <Link
                              to={`/staff/${record.staffId}`}
                              className="font-medium text-gray-900 hover:text-blue-600 text-sm"
                            >
                              {record.staffName}
                            </Link>
                            <div className="text-xs text-gray-500">{record.role}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="text-sm text-gray-900">{record.scheduledStart}</span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        {record.clockIn ? (
                          <span className="text-sm font-medium text-gray-900">{record.clockIn}</span>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center">
                        {record.clockOut ? (
                          <span className="text-sm font-medium text-gray-900">{record.clockOut}</span>
                        ) : record.clockIn ? (
                          <span className="inline-flex items-center gap-1 text-xs text-green-600">
                            <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                            Active
                          </span>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center">
                        {record.totalHours ? (
                          <span className="text-sm font-medium text-gray-900">{record.totalHours}h</span>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.bg}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusConfig.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-800">
              <div className="font-medium mb-1">Daily Summary</div>
              <div>
                {stats.present} out of {stats.total} staff members are present today. 
                {stats.late > 0 && ` ${stats.late} arrived late.`}
                {stats.absent > 0 && ` ${stats.absent} marked as absent.`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}