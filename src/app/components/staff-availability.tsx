import { DashboardLayout } from './dashboard-layout';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, AlertCircle, Edit2, Save, X, Calendar, Plus } from 'lucide-react';
import { useState } from 'react';

interface TimeSlot {
  id: string;
  start: string;
  end: string;
  isOverride?: boolean;
  overrideReason?: string;
}

interface DaySchedule {
  isWorking: boolean;
  slots: TimeSlot[];
  hasConflict?: boolean;
  conflictReason?: string;
}

interface WeekSchedule {
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule;
  sunday: DaySchedule;
}

const mockStaffData = {
  id: '1',
  name: 'Amanda Foster',
  role: 'Senior Stylist',
  weeklySchedule: {
    monday: {
      isWorking: true,
      slots: [{ id: '1', start: '09:00', end: '18:00' }],
    },
    tuesday: {
      isWorking: true,
      slots: [{ id: '2', start: '09:00', end: '18:00' }],
    },
    wednesday: {
      isWorking: true,
      slots: [{ id: '3', start: '09:00', end: '18:00' }],
      hasConflict: true,
      conflictReason: '8 appointments scheduled exceeds recommended limit of 6',
    },
    thursday: {
      isWorking: true,
      slots: [{ id: '4', start: '09:00', end: '20:00', isOverride: true, overrideReason: 'Extended hours for holiday weekend' }],
    },
    friday: {
      isWorking: true,
      slots: [{ id: '5', start: '09:00', end: '20:00' }],
    },
    saturday: {
      isWorking: true,
      slots: [{ id: '6', start: '10:00', end: '16:00' }],
    },
    sunday: {
      isWorking: false,
      slots: [],
    },
  } as WeekSchedule,
};

const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const dayLabels: Record<string, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export function StaffAvailability() {
  const { id } = useParams();
  const [staff] = useState(mockStaffData);
  const [editingDay, setEditingDay] = useState<string | null>(null);
  const [schedule, setSchedule] = useState<WeekSchedule>(staff.weeklySchedule);

  const handleToggleDay = (day: string) => {
    setSchedule({
      ...schedule,
      [day]: {
        ...schedule[day as keyof WeekSchedule],
        isWorking: !schedule[day as keyof WeekSchedule].isWorking,
      },
    });
  };

  const handleSaveDay = (day: string) => {
    setEditingDay(null);
    // In real app, save to backend
  };

  const handleCancelEdit = () => {
    setEditingDay(null);
    // Reset changes
    setSchedule(staff.weeklySchedule);
  };

  const addTimeSlot = (day: string) => {
    const daySchedule = schedule[day as keyof WeekSchedule];
    const newSlot: TimeSlot = {
      id: `new-${Date.now()}`,
      start: '09:00',
      end: '17:00',
    };
    
    setSchedule({
      ...schedule,
      [day]: {
        ...daySchedule,
        slots: [...daySchedule.slots, newSlot],
      },
    });
  };

  const updateTimeSlot = (day: string, slotId: string, field: 'start' | 'end', value: string) => {
    const daySchedule = schedule[day as keyof WeekSchedule];
    const updatedSlots = daySchedule.slots.map(slot =>
      slot.id === slotId ? { ...slot, [field]: value } : slot
    );
    
    setSchedule({
      ...schedule,
      [day]: {
        ...daySchedule,
        slots: updatedSlots,
      },
    });
  };

  const removeTimeSlot = (day: string, slotId: string) => {
    const daySchedule = schedule[day as keyof WeekSchedule];
    setSchedule({
      ...schedule,
      [day]: {
        ...daySchedule,
        slots: daySchedule.slots.filter(slot => slot.id !== slotId),
      },
    });
  };

  const getTotalHours = () => {
    let total = 0;
    Object.keys(schedule).forEach(day => {
      const daySchedule = schedule[day as keyof WeekSchedule];
      if (daySchedule.isWorking) {
        daySchedule.slots.forEach(slot => {
          const [startH, startM] = slot.start.split(':').map(Number);
          const [endH, endM] = slot.end.split(':').map(Number);
          const hours = (endH * 60 + endM - (startH * 60 + startM)) / 60;
          total += hours;
        });
      }
    });
    return total;
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            to="/staff-schedule"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Schedule Overview
          </Link>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold text-xl">
                  {staff.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{staff.name}</h1>
                <p className="text-gray-600 mt-1">{staff.role}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Weekly Availability Schedule</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Total Hours/Week</div>
            <div className="text-2xl font-semibold text-gray-900">{getTotalHours()}h</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Working Days</div>
            <div className="text-2xl font-semibold text-blue-600">
              {Object.values(schedule).filter(day => day.isWorking).length}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Schedule Conflicts</div>
            <div className="text-2xl font-semibold text-red-600">
              {Object.values(schedule).filter(day => day.hasConflict).length}
            </div>
          </div>
        </div>

        {/* Weekly Schedule */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Weekly Schedule</h2>
            <div className="text-xs text-gray-500">
              Click on a day to edit availability
            </div>
          </div>

          <div className="space-y-4">
            {daysOfWeek.map((day) => {
              const daySchedule = schedule[day as keyof WeekSchedule];
              const isEditing = editingDay === day;

              return (
                <div
                  key={day}
                  className={`border rounded-lg transition-all ${
                    daySchedule.hasConflict
                      ? 'border-red-300 bg-red-50'
                      : isEditing
                      ? 'border-blue-500 bg-blue-50'
                      : daySchedule.isWorking
                      ? 'border-gray-200 bg-white'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleToggleDay(day)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            daySchedule.isWorking ? 'bg-blue-600' : 'bg-gray-200'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              daySchedule.isWorking ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                        <div>
                          <div className="font-medium text-gray-900">{dayLabels[day]}</div>
                          {!daySchedule.isWorking && (
                            <div className="text-xs text-gray-500">Day off</div>
                          )}
                        </div>
                      </div>

                      {daySchedule.isWorking && (
                        <div className="flex items-center gap-2">
                          {daySchedule.hasConflict && (
                            <div className="flex items-center gap-1 text-xs text-red-600 bg-red-100 px-2 py-1 rounded">
                              <AlertCircle className="w-3 h-3" />
                              <span>Conflict</span>
                            </div>
                          )}
                          {!isEditing ? (
                            <button
                              onClick={() => setEditingDay(day)}
                              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                          ) : (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleSaveDay(day)}
                                className="p-2 text-green-600 hover:bg-green-100 rounded transition-colors"
                              >
                                <Save className="w-4 h-4" />
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                className="p-2 text-red-600 hover:bg-red-100 rounded transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {daySchedule.isWorking && (
                      <div className="space-y-2">
                        {daySchedule.slots.map((slot) => (
                          <div
                            key={slot.id}
                            className={`flex items-center gap-3 p-3 rounded-lg ${
                              slot.isOverride ? 'bg-amber-50 border border-amber-200' : 'bg-gray-50'
                            }`}
                          >
                            <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            
                            {isEditing ? (
                              <div className="flex items-center gap-2 flex-1">
                                <input
                                  type="time"
                                  value={slot.start}
                                  onChange={(e) => updateTimeSlot(day, slot.id, 'start', e.target.value)}
                                  className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-gray-500">to</span>
                                <input
                                  type="time"
                                  value={slot.end}
                                  onChange={(e) => updateTimeSlot(day, slot.id, 'end', e.target.value)}
                                  className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button
                                  onClick={() => removeTimeSlot(day, slot.id)}
                                  className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors ml-auto"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 flex-1">
                                <span className="font-medium text-gray-900">
                                  {slot.start} - {slot.end}
                                </span>
                                {slot.isOverride && (
                                  <div className="flex items-center gap-1">
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-700">
                                      Override
                                    </span>
                                    {slot.overrideReason && (
                                      <span className="text-xs text-gray-600">• {slot.overrideReason}</span>
                                    )}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        ))}

                        {isEditing && (
                          <button
                            onClick={() => addTimeSlot(day)}
                            className="w-full py-2 text-sm text-blue-600 hover:bg-blue-50 rounded border border-dashed border-blue-300 transition-colors"
                          >
                            <Plus className="w-4 h-4 inline mr-1" />
                            Add Time Slot
                          </button>
                        )}

                        {daySchedule.hasConflict && (
                          <div className="mt-2 p-3 bg-red-100 border border-red-200 rounded-lg">
                            <div className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                              <div className="text-sm text-red-800">
                                <div className="font-medium mb-1">Schedule Conflict</div>
                                <div>{daySchedule.conflictReason}</div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-3">
          <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            Save All Changes
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            Reset to Default
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
