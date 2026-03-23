import { StaffLayout } from './staff-layout';
import { useState } from 'react';
import { Clock, LogIn, LogOut, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

interface ClockRecord {
  id: string;
  date: string;
  clockIn: string;
  clockOut?: string;
  status: 'on-time' | 'late' | 'present';
  totalHours?: number;
}

const mockStaffData = {
  id: '1',
  name: 'Ana Reyes',
  role: 'Senior Stylist',
  scheduledStart: '09:00',
  scheduledEnd: '18:00',
  scheduledHours: 9,
};

const mockTodayRecord: ClockRecord | null = null;

const mockRecentRecords: ClockRecord[] = [
  { id: '1', date: '2026-02-08', clockIn: '08:55', clockOut: '18:05', status: 'on-time', totalHours: 9.17 },
  { id: '2', date: '2026-02-07', clockIn: '09:12', clockOut: '18:00', status: 'late', totalHours: 8.8 },
  { id: '3', date: '2026-02-06', clockIn: '08:58', clockOut: '18:10', status: 'on-time', totalHours: 9.2 },
  { id: '4', date: '2026-02-05', clockIn: '09:05', clockOut: '18:02', status: 'on-time', totalHours: 8.95 },
  { id: '5', date: '2026-02-04', clockIn: '09:15', clockOut: '17:58', status: 'late', totalHours: 8.72 },
];

export function StaffClock() {
  const [todayRecord, setTodayRecord] = useState<ClockRecord | null>(mockTodayRecord);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useState(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  });

  const handleClockIn = () => {
    const now = new Date();
    const timeString = now.toTimeString().slice(0, 5);
    const scheduledTime = new Date();
    const [schedHour, schedMin] = mockStaffData.scheduledStart.split(':').map(Number);
    scheduledTime.setHours(schedHour, schedMin, 0, 0);
    
    const isLate = now > scheduledTime;

    setTodayRecord({
      id: 'today',
      date: now.toISOString().split('T')[0],
      clockIn: timeString,
      status: isLate ? 'late' : 'on-time',
    });
  };

  const handleClockOut = () => {
    if (todayRecord) {
      const now = new Date();
      const timeString = now.toTimeString().slice(0, 5);
      
      // Calculate hours worked
      const [inHour, inMin] = todayRecord.clockIn.split(':').map(Number);
      const [outHour, outMin] = timeString.split(':').map(Number);
      const totalHours = ((outHour * 60 + outMin) - (inHour * 60 + inMin)) / 60;
      
      setTodayRecord({
        ...todayRecord,
        clockOut: timeString,
        totalHours: Math.round(totalHours * 100) / 100,
      });
    }
  };

  const isClockedIn = todayRecord && !todayRecord.clockOut;
  const isClockedOut = todayRecord && todayRecord.clockOut;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-time':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'late':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  // Calculate overtime or undertime
  const getWorkTimeBadge = (totalHours?: number) => {
    if (!totalHours) return null;
    
    const diff = totalHours - mockStaffData.scheduledHours;
    
    if (diff > 0.1) {
      // Overtime
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">
          +{diff.toFixed(1)}h Overtime
        </span>
      );
    } else if (diff < -0.1) {
      // Undertime
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700 border border-orange-200">
          {diff.toFixed(1)}h Undertime
        </span>
      );
    } else {
      // Exact hours
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
          ✓ Complete
        </span>
      );
    }
  };

  return (
    <StaffLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Time Clock</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">Track your work hours</p>
        </div>

        {/* Current Time Display - Mobile Optimized */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-6 sm:p-8 mb-6 text-white">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-xs sm:text-sm font-medium opacity-90">Current Time</span>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">{formatTime(currentTime)}</div>
            <div className="text-sm sm:text-base lg:text-lg opacity-90">{formatDate(currentTime)}</div>
          </div>
        </div>

        {/* Today's Status - Mobile Optimized */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900">Today's Status</h2>
            <div className="text-xs sm:text-sm text-gray-600">
              Scheduled: {mockStaffData.scheduledStart}
            </div>
          </div>

          {!todayRecord ? (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gray-100 rounded-full mb-4">
                <LogIn className="w-7 h-7 sm:w-8 sm:h-8 text-gray-400" />
              </div>
              <p className="text-sm sm:text-base text-gray-600 mb-6">You haven't clocked in yet today</p>
              <button
                onClick={handleClockIn}
                className="w-full sm:w-auto px-8 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors active:scale-95"
              >
                <LogIn className="w-5 h-5 inline mr-2" />
                Clock In
              </button>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <LogIn className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Clock In</div>
                    <div className="text-base sm:text-lg font-semibold text-gray-900">{todayRecord.clockIn}</div>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(todayRecord.status)}`}>
                  {todayRecord.status === 'on-time' ? 'On Time' : 'Late'}
                </span>
              </div>

              {todayRecord.clockOut ? (
                <>
                  <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <LogOut className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm text-gray-600">Clock Out</div>
                        <div className="text-base sm:text-lg font-semibold text-gray-900">{todayRecord.clockOut}h</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs sm:text-sm text-gray-600">Total Hours</div>
                      <div className="text-base sm:text-lg font-semibold text-gray-900">{todayRecord.totalHours}h</div>
                    </div>
                  </div>
                  
                  {/* Overtime/Undertime Badge */}
                  {todayRecord.totalHours && (
                    <div className="flex justify-center">
                      {getWorkTimeBadge(todayRecord.totalHours)}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center pt-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg mb-4">
                    <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Clocked In</span>
                  </div>
                  <button
                    onClick={handleClockOut}
                    className="w-full px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors active:scale-95"
                  >
                    <LogOut className="w-5 h-5 inline mr-2" />
                    Clock Out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Recent Activity - Mobile Optimized */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {mockRecentRecords.map((record) => (
              <div
                key={record.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors gap-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex items-center gap-2 min-w-[100px]">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-xs sm:text-sm font-medium text-gray-900">
                      {new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm">
                    <div>
                      <span className="text-gray-600">In: </span>
                      <span className="font-medium text-gray-900">{record.clockIn}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Out: </span>
                      <span className="font-medium text-gray-900">{record.clockOut}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                  <div className="text-xs sm:text-sm text-gray-600">
                    <span className="font-medium text-gray-900">{record.totalHours}h</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(record.status)}`}>
                      {record.status === 'on-time' ? (
                        <>
                          <CheckCircle className="w-3 h-3 mr-1" />
                          On Time
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Late
                        </>
                      )}
                    </span>
                    {getWorkTimeBadge(record.totalHours)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StaffLayout>
  );
}