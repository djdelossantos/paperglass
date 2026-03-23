import { DashboardLayout } from './dashboard-layout';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, Clock, Award, MapPin, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  seniority: string;
  specializations: string[];
  status: 'active' | 'inactive';
  email: string;
  phone: string;
  address: string;
  joinDate: string;
  workingHours: {
    monday: { start: string; end: string; isWorking: boolean };
    tuesday: { start: string; end: string; isWorking: boolean };
    wednesday: { start: string; end: string; isWorking: boolean };
    thursday: { start: string; end: string; isWorking: boolean };
    friday: { start: string; end: string; isWorking: boolean };
    saturday: { start: string; end: string; isWorking: boolean };
    sunday: { start: string; end: string; isWorking: boolean };
  };
}

const mockStaffData: StaffMember = {
  id: '1',
  name: 'Amanda Foster',
  role: 'Senior Stylist',
  seniority: '5 years',
  specializations: ['Hair Coloring', 'Balayage', 'Hair Cutting', 'Highlights', 'Color Correction'],
  status: 'active',
  email: 'amanda@salon.com',
  phone: '(555) 123-4567',
  address: '123 Main St, New York, NY 10001',
  joinDate: '2021-03-15',
  workingHours: {
    monday: { start: '09:00', end: '18:00', isWorking: true },
    tuesday: { start: '09:00', end: '18:00', isWorking: true },
    wednesday: { start: '09:00', end: '18:00', isWorking: true },
    thursday: { start: '09:00', end: '20:00', isWorking: true },
    friday: { start: '09:00', end: '20:00', isWorking: true },
    saturday: { start: '10:00', end: '16:00', isWorking: true },
    sunday: { start: '00:00', end: '00:00', isWorking: false },
  },
};

export function StaffProfile() {
  const { id } = useParams();
  const [staff] = useState<StaffMember>(mockStaffData);
  const [isActive, setIsActive] = useState(staff.status === 'active');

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

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            to="/staff"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Staff List
          </Link>
          <div className="flex flex-col gap-4">
            {/* Avatar and Name Section */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold text-xl sm:text-2xl">
                  {staff.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">{staff.name}</h1>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">{staff.role}</p>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {isActive ? 'Active' : 'Inactive'}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                    {staff.seniority} experience
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 sm:flex sm:justify-end gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition-all">
                <Edit2 className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Edit Profile</span>
                <span className="sm:hidden">Edit</span>
              </button>
              <button className="px-4 py-2 border border-red-300 rounded-lg text-sm font-medium text-red-700 bg-white hover:bg-red-50 active:scale-95 transition-all">
                <Trash2 className="w-4 h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Remove</span>
                <span className="sm:hidden">Remove</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Personal Details */}
          <div className="lg:col-span-1 space-y-4 sm:space-y-6">
            {/* Contact Information */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs sm:text-sm text-gray-600">Email</div>
                    <div className="text-sm text-gray-900 truncate">{staff.email}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-gray-600">Phone</div>
                    <div className="text-sm text-gray-900">{staff.phone}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-gray-600">Address</div>
                    <div className="text-sm text-gray-900">{staff.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-gray-600">Join Date</div>
                    <div className="text-sm text-gray-900">
                      {new Date(staff.joinDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Toggle */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Employment Status</h2>
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900">Active Status</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {isActive ? 'Currently active' : 'Inactive'}
                  </div>
                </div>
                <button
                  onClick={() => setIsActive(!isActive)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                    isActive ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isActive ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Role, Specializations, Schedule */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Role & Seniority */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Role & Seniority</h2>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <div className="text-xs sm:text-sm text-gray-600 mb-2">Position</div>
                  <div className="text-sm sm:text-base font-medium text-gray-900">{staff.role}</div>
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-gray-600 mb-2">Experience</div>
                  <div className="text-sm sm:text-base font-medium text-gray-900">{staff.seniority}</div>
                </div>
              </div>
            </div>

            {/* Specializations */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Specializations</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Edit
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {staff.specializations.map((spec, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200"
                  >
                    <Award className="w-4 h-4 flex-shrink-0" />
                    <span className="text-xs sm:text-sm">{spec}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-start sm:items-center justify-between mb-4 gap-2">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Working Hours & Availability</h2>
                <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium whitespace-nowrap">
                  Edit Schedule
                </button>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {daysOfWeek.map((day) => {
                  const schedule = staff.workingHours[day as keyof typeof staff.workingHours];
                  return (
                    <div
                      key={day}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        schedule.isWorking ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                        <Clock className={`w-4 h-4 flex-shrink-0 ${schedule.isWorking ? 'text-green-600' : 'text-gray-400'}`} />
                        <span className={`font-medium text-xs sm:text-sm ${schedule.isWorking ? 'text-gray-900' : 'text-gray-500'}`}>
                          {dayLabels[day]}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm flex-shrink-0">
                        {schedule.isWorking ? (
                          <span className="text-gray-900 font-medium">
                            {schedule.start} - {schedule.end}
                          </span>
                        ) : (
                          <span className="text-gray-500">Off</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}