import { ClientPortalLayout } from './client-portal-layout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, Check, X, Plus } from 'lucide-react';

const services = [
  {
    id: '1',
    name: 'Women\'s Haircut',
    duration: 45,
    price: 75,
    description: 'Professional haircut and styling',
  },
  {
    id: '3',
    name: 'Full Color',
    duration: 120,
    price: 135,
    description: 'Complete hair coloring service',
  },
  {
    id: '4',
    name: 'Highlights',
    duration: 150,
    price: 165,
    description: 'Partial or full highlights',
  },
  {
    id: '5',
    name: 'Balayage',
    duration: 180,
    price: 185,
    description: 'Hand-painted highlights',
  },
  {
    id: '6',
    name: 'Deep Conditioning',
    duration: 30,
    price: 45,
    description: 'Intensive conditioning treatment',
  },
  {
    id: '7',
    name: 'Blowout',
    duration: 45,
    price: 55,
    description: 'Professional blow dry and style',
  },
];

const staffMembers = [
  {
    id: '1',
    name: 'Amanda',
    title: 'Senior Stylist',
    specialty: 'Color & Styling',
    isPreferred: true,
  },
  {
    id: '2',
    name: 'Maria',
    title: 'Stylist',
    specialty: 'Cuts & Treatments',
    isPreferred: false,
  },
  {
    id: '3',
    name: 'Sarah',
    title: 'Senior Stylist',
    specialty: 'Color Specialist',
    isPreferred: false,
  },
];

const availableDates = [
  { date: '2026-02-10', slots: ['9:00 AM', '10:00 AM', '2:00 PM', '4:00 PM'] },
  { date: '2026-02-11', slots: ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM'] },
  { date: '2026-02-12', slots: ['10:00 AM', '12:00 PM', '2:00 PM', '5:00 PM'] },
  { date: '2026-02-13', slots: ['9:00 AM', '10:30 AM', '1:00 PM', '4:30 PM'] },
  { date: '2026-02-14', slots: ['11:00 AM', '1:00 PM', '3:00 PM'] },
];

export function ClientBookAppointment() {
  const navigate = useNavigate();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedStaff, setSelectedStaff] = useState<string>('1'); // Default to Amanda (preferred)
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const selectedServicesData = services.filter(s => selectedServices.includes(s.id));
  const selectedStaffData = staffMembers.find(s => s.id === selectedStaff);
  const selectedDateData = availableDates.find(d => d.date === selectedDate);

  const totalPrice = selectedServicesData.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selectedServicesData.reduce((sum, s) => sum + s.duration, 0);

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleBookAppointment = () => {
    setShowConfirmation(true);
  };

  const handleConfirmBooking = () => {
    // Mock booking
    navigate('/client/appointments');
  };

  if (showConfirmation) {
    return (
      <ClientPortalLayout>
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Appointment Confirmed!</h2>
            <p className="text-gray-600 mb-6">We've sent a confirmation to your email.</p>
            
            <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left">
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-gray-600 mb-1.5">Services ({selectedServicesData.length})</div>
                  <div className="space-y-1">
                    {selectedServicesData.map(service => (
                      <div key={service.id} className="text-sm font-medium text-gray-900">
                        • {service.name}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Stylist</div>
                    <div className="font-medium text-gray-900">{selectedStaffData?.name}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Total</div>
                    <div className="font-medium text-gray-900">₱{totalPrice}</div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Date & Time</div>
                  <div className="font-medium text-gray-900">
                    {selectedDate && new Date(selectedDate).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric' 
                    })} at {selectedTime}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Duration: {totalDuration} minutes</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleConfirmBooking}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
              >
                View My Appointments
              </button>
              <button
                onClick={() => navigate('/client')}
                className="w-full px-6 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </ClientPortalLayout>
    );
  }

  return (
    <ClientPortalLayout>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">Book an Appointment</h1>
          <p className="text-sm sm:text-base text-gray-600">Choose services, stylist, and time that works for you.</p>
        </div>

        {/* Mobile-First Stepper */}
        <div className="space-y-4">
          {/* Step 1: Choose Services (Multiple) */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  selectedServices.length > 0 ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'
                }`}>
                  {selectedServices.length > 0 ? <Check className="w-5 h-5" /> : '1'}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Choose Services</h2>
                  {selectedServices.length > 0 && (
                    <div className="text-xs text-gray-600">{selectedServices.length} selected</div>
                  )}
                </div>
              </div>
              {selectedServices.length > 0 && (
                <button
                  onClick={() => setSelectedServices([])}
                  className="text-xs text-red-600 hover:text-red-700 font-medium active:scale-95 transition-all"
                >
                  Clear all
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((service) => {
                const isSelected = selectedServices.includes(service.id);
                return (
                  <button
                    key={service.id}
                    onClick={() => handleServiceToggle(service.id)}
                    className={`relative p-4 border-2 rounded-xl text-left transition-all active:scale-95 ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div className="font-medium text-gray-900 mb-1 pr-6">{service.name}</div>
                    <div className="text-sm text-gray-600 mb-2">{service.description}</div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{service.duration} min</span>
                      <span className="font-semibold text-gray-900">₱{service.price}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedServices.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Duration:</span>
                  <span className="font-semibold text-gray-900">{totalDuration} minutes</span>
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Choose Stylist */}
          {selectedServices.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  selectedStaff ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'
                }`}>
                  {selectedStaff ? <Check className="w-5 h-5" /> : '2'}
                </div>
                <h2 className="text-lg font-semibold text-gray-900">Choose Your Stylist</h2>
              </div>
              
              <div className="space-y-3">
                {staffMembers.map((staff) => (
                  <button
                    key={staff.id}
                    onClick={() => setSelectedStaff(staff.id)}
                    className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl text-left transition-all active:scale-95 ${
                      selectedStaff === staff.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg font-medium text-gray-600">
                        {staff.name[0]}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-medium text-gray-900">{staff.name}</div>
                        {staff.isPreferred && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            Your Stylist
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600">{staff.title} • {staff.specialty}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Choose Date & Time */}
          {selectedServices.length > 0 && selectedStaff && (
            <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  selectedDate && selectedTime ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'
                }`}>
                  {selectedDate && selectedTime ? <Check className="w-5 h-5" /> : '3'}
                </div>
                <h2 className="text-lg font-semibold text-gray-900">Choose Date & Time</h2>
              </div>
              
              <div className="space-y-4">
                {/* Date Selection */}
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-3">Select Date</div>
                  <div className="space-y-2">
                    {availableDates.map((dateOption) => (
                      <button
                        key={dateOption.date}
                        onClick={() => {
                          setSelectedDate(dateOption.date);
                          setSelectedTime(null);
                        }}
                        className={`w-full flex items-center justify-between p-4 border-2 rounded-xl text-left transition-all active:scale-95 ${
                          selectedDate === dateOption.date
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div>
                          <div className="font-medium text-gray-900">
                            {new Date(dateOption.date).toLocaleDateString('en-US', { 
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                        </div>
                        <div className="text-sm text-gray-600">
                          {dateOption.slots.length} slots
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                {selectedDate && (
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-3">Select Time</div>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedDateData?.slots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTime(slot)}
                          className={`py-3 px-3 border-2 rounded-xl font-medium text-sm transition-all active:scale-95 ${
                            selectedTime === slot
                              ? 'border-blue-500 bg-blue-500 text-white'
                              : 'border-gray-200 text-gray-900 hover:border-gray-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Summary Card - Mobile Sticky */}
          {selectedServices.length > 0 && (
            <div className="bg-white rounded-xl border-2 border-blue-200 p-5 sticky bottom-20 md:bottom-0 shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Booking Summary</h3>
                <span className="text-xl font-bold text-gray-900">₱{totalPrice}</span>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Services ({selectedServices.length}):</div>
                  <div className="space-y-1">
                    {selectedServicesData.map(service => (
                      <div key={service.id} className="flex justify-between items-center">
                        <span className="font-medium text-gray-900 text-sm">{service.name}</span>
                        <span className="text-gray-600 text-xs">₱{service.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="pt-2 border-t border-gray-200">
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium text-gray-900">{totalDuration} min</span>
                  </div>
                </div>

                {selectedStaffData && (
                  <div className="flex justify-between">
                    <span>Stylist:</span>
                    <span className="font-medium text-gray-900">{selectedStaffData.name}</span>
                  </div>
                )}
                {selectedDate && (
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium text-gray-900">
                      {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                )}
                {selectedTime && (
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium text-gray-900">{selectedTime}</span>
                  </div>
                )}
              </div>

              <button
                onClick={handleBookAppointment}
                disabled={selectedServices.length === 0 || !selectedStaff || !selectedDate || !selectedTime}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed active:scale-95 transition-all"
              >
                Confirm Booking
              </button>
            </div>
          )}
        </div>
      </div>
    </ClientPortalLayout>
  );
}
