import { DashboardLayout } from './dashboard-layout';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Calendar, Clock, User, Star, CheckCircle, XCircle, Award } from 'lucide-react';

const clients = [
  { id: '1', name: 'Sarah Mitchell', phone: '(555) 123-4567', preferredStaff: '1' },
  { id: '2', name: 'Jessica Lee', phone: '(555) 234-5678', preferredStaff: '3' },
  { id: '3', name: 'Rachel Chen', phone: '(555) 345-6789', preferredStaff: null },
  { id: '4', name: 'Maria Rodriguez', phone: '(555) 456-7890', preferredStaff: '2' },
  { id: '5', name: 'Emily Watson', phone: '(555) 567-8901', preferredStaff: null },
];

const services = [
  { id: '1', name: 'Women\'s Haircut', duration: 45, price: 75, category: 'hair' },
  { id: '2', name: 'Men\'s Haircut', duration: 30, price: 45, category: 'hair' },
  { id: '3', name: 'Full Color', duration: 120, price: 135, category: 'color' },
  { id: '4', name: 'Highlights', duration: 150, price: 165, category: 'color' },
  { id: '5', name: 'Balayage', duration: 180, price: 185, category: 'color' },
  { id: '6', name: 'Deep Conditioning', duration: 30, price: 45, category: 'hair' },
  { id: '7', name: 'Manicure', duration: 45, price: 35, category: 'nails' },
  { id: '8', name: 'Pedicure', duration: 60, price: 55, category: 'nails' },
  { id: '9', name: 'Gel Manicure', duration: 60, price: 50, category: 'nails' },
];

const staffMembers = [
  { 
    id: '1', 
    name: 'Amanda Foster', 
    role: 'Senior Stylist',
    specializations: ['Hair Coloring', 'Balayage', 'Hair Cutting', 'Highlights'],
    categories: ['hair', 'color'],
    rating: 4.9,
    appointmentsToday: 6,
    isAvailable: true,
  },
  { 
    id: '2', 
    name: 'Michael Chen', 
    role: 'Stylist',
    specializations: ['Men\'s Haircut', 'Beard Trim', 'Hair Cutting'],
    categories: ['hair'],
    rating: 4.7,
    appointmentsToday: 4,
    isAvailable: true,
  },
  { 
    id: '3', 
    name: 'Jessica Martinez', 
    role: 'Nail Technician',
    specializations: ['Manicure', 'Pedicure', 'Gel Nails'],
    categories: ['nails'],
    rating: 4.8,
    appointmentsToday: 7,
    isAvailable: true,
  },
  { 
    id: '4', 
    name: 'David Wilson', 
    role: 'Colorist',
    specializations: ['Hair Coloring', 'Highlights', 'Color Correction', 'Balayage'],
    categories: ['color'],
    rating: 4.9,
    appointmentsToday: 5,
    isAvailable: false,
  },
  { 
    id: '5', 
    name: 'Rachel Kim', 
    role: 'Esthetician',
    specializations: ['Facials', 'Waxing', 'Skin Treatments'],
    categories: ['skin'],
    rating: 4.6,
    appointmentsToday: 3,
    isAvailable: true,
  },
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
];

export function CreateAppointment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [searchClient, setSearchClient] = useState('');
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('2026-02-05');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchClient.toLowerCase()) ||
    client.phone.includes(searchClient)
  );

  const selectedServicesData = services.filter(s => selectedServices.includes(s.id));
  const selectedStaffData = staffMembers.find(s => s.id === selectedStaff);
  const selectedClientData = clients.find(c => c.id === selectedClient);

  // Calculate total duration and price
  const totalDuration = selectedServicesData.reduce((sum, service) => sum + service.duration, 0);
  const totalPrice = selectedServicesData.reduce((sum, service) => sum + service.price, 0);

  // Get all unique categories from selected services
  const selectedCategories = [...new Set(selectedServicesData.flatMap(s => s.category))];

  // Helper function to get recommended staff based on service and client preference
  const getRecommendedStaff = () => {
    if (selectedCategories.length === 0) return null;
    
    // Filter staff who can handle ALL selected service categories
    const qualifiedStaff = staffMembers.filter(staff => 
      selectedCategories.every(cat => staff.categories.includes(cat)) && staff.isAvailable
    );

    // If client has preferred staff and they're qualified, recommend them
    if (selectedClientData?.preferredStaff) {
      const preferredStaff = qualifiedStaff.find(s => s.id === selectedClientData.preferredStaff);
      if (preferredStaff) return preferredStaff.id;
    }

    // Otherwise, recommend highest rated available staff with fewer appointments
    if (qualifiedStaff.length > 0) {
      const sorted = [...qualifiedStaff].sort((a, b) => {
        // Prioritize rating first
        if (b.rating !== a.rating) return b.rating - a.rating;
        // Then prioritize fewer appointments (less busy)
        return a.appointmentsToday - b.appointmentsToday;
      });
      return sorted[0].id;
    }

    return null;
  };

  // Filter staff based on selected services
  const getFilteredStaff = () => {
    if (selectedCategories.length === 0) return staffMembers;
    // Show staff who can handle ANY of the selected service categories
    // (In a real system, you might book multiple staff for different services)
    return staffMembers.filter(staff => 
      selectedCategories.some(cat => staff.categories.includes(cat))
    );
  };

  const recommendedStaffId = step === 3 ? getRecommendedStaff() : null;
  const filteredStaff = step === 3 ? getFilteredStaff() : staffMembers;

  const handleCreateAppointment = () => {
    // Mock appointment creation
    navigate('/appointments');
  };

  const canProceed = () => {
    if (step === 1) return selectedClient !== null;
    if (step === 2) return selectedServices.length > 0;
    if (step === 3) return selectedStaff !== null && selectedDate && selectedTime !== null;
    return false;
  };

  return (
    <DashboardLayout>
      {/* MOBILE VIEW: Stepped Form */}
      <div className="md:hidden h-screen flex flex-col bg-gray-50">
        {/* Mobile Header - Sticky */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <Link
                to="/appointments"
                className="p-2 hover:bg-gray-100 rounded-md -ml-2"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </Link>
              <h1 className="text-lg font-semibold text-gray-900">New Appointment</h1>
              <div className="w-9" /> {/* Spacer for centering */}
            </div>

            {/* Progress Dots */}
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3].map((stepNum) => (
                <div key={stepNum} className="flex items-center">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      stepNum === step
                        ? 'w-8 bg-blue-600'
                        : stepNum < step
                        ? 'w-2 bg-green-600'
                        : 'w-2 bg-gray-300'
                    }`}
                  />
                </div>
              ))}
            </div>
            
            {/* Step Title */}
            <div className="text-center mt-3">
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                Step {step} of 3
              </div>
              <div className="text-sm font-semibold text-gray-900 mt-0.5">
                {step === 1 && 'Select Client'}
                {step === 2 && 'Choose Services'}
                {step === 3 && 'Pick Schedule'}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4">
          {/* Step 1: Select Client */}
          {step === 1 && (
            <div>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or phone..."
                  value={searchClient}
                  onChange={(e) => setSearchClient(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="space-y-3">
                {filteredClients.map((client) => (
                  <button
                    key={client.id}
                    onClick={() => setSelectedClient(client.id)}
                    className={`w-full flex items-center gap-3 p-4 border rounded-lg text-left transition-all ${
                      selectedClient === client.id
                        ? 'border-blue-500 bg-blue-50 shadow-sm'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold text-sm">
                        {client.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{client.name}</div>
                      <div className="text-sm text-gray-500">{client.phone}</div>
                    </div>
                    {selectedClient === client.id && (
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    )}
                  </button>
                ))}
                
                <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors text-sm font-medium">
                  + Add New Client
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Choose Services */}
          {step === 2 && (
            <div>
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="text-xs text-gray-600 mb-0.5">Selected</div>
                <div className="text-sm font-medium text-gray-900">
                  {selectedServices.length} {selectedServices.length === 1 ? 'service' : 'services'}
                  {selectedServicesData.length > 0 && ` • ${totalDuration} min • ₱${totalPrice}`}
                </div>
              </div>

              <div className="space-y-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => {
                      if (selectedServices.includes(service.id)) {
                        setSelectedServices(selectedServices.filter(id => id !== service.id));
                      } else {
                        setSelectedServices([...selectedServices, service.id]);
                      }
                    }}
                    className={`w-full flex items-start gap-3 p-4 border rounded-lg text-left transition-all ${
                      selectedServices.includes(service.id)
                        ? 'border-blue-500 bg-blue-50 shadow-sm'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">{service.name}</div>
                      <div className="text-sm text-gray-600">
                        <Clock className="w-3.5 h-3.5 inline mr-1" />
                        {service.duration} min • ₱{service.price}
                      </div>
                    </div>
                    {selectedServices.includes(service.id) && (
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Schedule */}
          {step === 3 && (
            <div className="space-y-6">
              {/* Staff Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">Select Staff</h3>
                  <span className="text-xs text-gray-500">
                    {filteredStaff.length} available
                  </span>
                </div>

                {/* Client's preferred stylist hint */}
                {selectedClientData?.preferredStaff && (
                  <div className="mb-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <User className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <span className="font-medium text-purple-900">Preferred: </span>
                        <span className="text-purple-700">
                          {staffMembers.find(s => s.id === selectedClientData.preferredStaff)?.name}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {filteredStaff.map((staff) => {
                    const isRecommended = staff.id === recommendedStaffId;
                    const isClientPreferred = staff.id === selectedClientData?.preferredStaff;
                    
                    return (
                      <button
                        key={staff.id}
                        onClick={() => staff.isAvailable && setSelectedStaff(staff.id)}
                        disabled={!staff.isAvailable}
                        className={`w-full flex items-start gap-3 p-4 border rounded-lg text-left transition-all relative ${
                          selectedStaff === staff.id
                            ? 'border-blue-500 bg-blue-50 shadow-sm'
                            : staff.isAvailable
                            ? 'border-gray-200 bg-white hover:border-gray-300'
                            : 'border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed'
                        }`}
                      >
                        {/* Recommended Badge */}
                        {isRecommended && staff.isAvailable && (
                          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            Best
                          </div>
                        )}

                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-semibold">
                            {staff.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <div className="font-medium text-gray-900">{staff.name}</div>
                            {isClientPreferred && (
                              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-700">
                                Preferred
                              </span>
                            )}
                          </div>
                          
                          <div className="text-xs text-gray-600 mb-2">{staff.role}</div>

                          {/* Rating and Availability */}
                          <div className="flex items-center gap-3 text-xs">
                            <div className="flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              <span className="font-medium text-gray-900">{staff.rating}</span>
                            </div>
                            
                            {staff.isAvailable ? (
                              <div className="flex items-center gap-1 text-green-600">
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span className="font-medium">Available</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-red-600">
                                <XCircle className="w-3.5 h-3.5" />
                                <span className="font-medium">Busy</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {selectedStaff === staff.id && (
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date & Time */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Date & Time</h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">Time Slot</label>
                    <span className="text-xs text-gray-500">{totalDuration} min duration</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2.5 px-3 border rounded-lg text-sm font-medium transition-colors ${
                          selectedTime === time
                            ? 'border-blue-500 bg-blue-50 text-blue-600'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Special requests or instructions..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Bar - Sticky */}
        <div className="bg-white border-t border-gray-200 p-4">
          {/* Summary Bar */}
          {(selectedClientData || selectedServicesData.length > 0) && (
            <div className="mb-3 p-3 bg-gray-50 rounded-lg text-xs space-y-1">
              {selectedClientData && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Client:</span>
                  <span className="font-medium text-gray-900">{selectedClientData.name}</span>
                </div>
              )}
              {selectedServicesData.length > 0 && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Services:</span>
                    <span className="font-medium text-gray-900">{selectedServicesData.length} selected</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-gray-200">
                    <span className="text-gray-900 font-semibold">Total:</span>
                    <span className="text-gray-900 font-semibold">₱{totalPrice}</span>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Back
            </button>
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className="px-4 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handleCreateAppointment}
                disabled={!canProceed()}
                className="px-4 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Create
              </button>
            )}
          </div>
        </div>
      </div>

      {/* DESKTOP VIEW: Original side-by-side layout (keeping existing code exactly as is) */}
      <div className="hidden md:block p-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            to="/appointments"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to calendar
          </Link>
          <h1 className="text-2xl font-semibold text-gray-900">Create Appointment</h1>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left side - Form */}
          <div className="col-span-2 space-y-6">
            {/* Progress Steps */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-8">
                {[1, 2, 3].map((stepNum) => (
                  <div key={stepNum} className="flex items-center flex-1">
                    <div className="flex items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                          stepNum === step
                            ? 'bg-blue-600 text-white'
                            : stepNum < step
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {stepNum}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">
                          {stepNum === 1 && 'Select Client'}
                          {stepNum === 2 && 'Choose Service'}
                          {stepNum === 3 && 'Schedule'}
                        </div>
                      </div>
                    </div>
                    {stepNum < 3 && (
                      <div className="flex-1 h-0.5 bg-gray-200 mx-4" />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Select Client */}
              {step === 1 && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Client</h2>
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by name or phone..."
                      value={searchClient}
                      onChange={(e) => setSearchClient(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2 max-h-96 overflow-auto">
                    {filteredClients.map((client) => (
                      <button
                        key={client.id}
                        onClick={() => setSelectedClient(client.id)}
                        className={`w-full flex items-center gap-3 p-4 border rounded-md text-left transition-colors ${
                          selectedClient === client.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-medium text-gray-600">
                            {client.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{client.name}</div>
                          <div className="text-sm text-gray-500">{client.phone}</div>
                        </div>
                      </button>
                    ))}
                    <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors">
                      + Add New Client
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Choose Service */}
              {step === 2 && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Choose Service</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => {
                          if (selectedServices.includes(service.id)) {
                            setSelectedServices(selectedServices.filter(id => id !== service.id));
                          } else {
                            setSelectedServices([...selectedServices, service.id]);
                          }
                        }}
                        className={`p-4 border rounded-md text-left transition-colors ${
                          selectedServices.includes(service.id)
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium text-gray-900 mb-1">{service.name}</div>
                        <div className="text-sm text-gray-600">
                          {service.duration} min • ₱{service.price}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Schedule */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-lg font-semibold text-gray-900">Select Staff</h2>
                      <span className="text-xs text-gray-500">
                        {filteredStaff.length} {filteredStaff.length === 1 ? 'stylist' : 'stylists'} available for this service
                      </span>
                    </div>
                    
                    {/* Client's preferred stylist hint */}
                    {selectedClientData?.preferredStaff && (
                      <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <User className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div className="text-sm">
                            <span className="font-medium text-blue-900">Client's preferred stylist: </span>
                            <span className="text-blue-700">
                              {staffMembers.find(s => s.id === selectedClientData.preferredStaff)?.name}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      {filteredStaff.map((staff) => {
                        const isRecommended = staff.id === recommendedStaffId;
                        const isClientPreferred = staff.id === selectedClientData?.preferredStaff;
                        
                        return (
                          <button
                            key={staff.id}
                            onClick={() => staff.isAvailable && setSelectedStaff(staff.id)}
                            disabled={!staff.isAvailable}
                            className={`w-full flex items-start gap-3 p-4 border rounded-lg text-left transition-all relative ${
                              selectedStaff === staff.id
                                ? 'border-blue-500 bg-blue-50 shadow-sm'
                                : staff.isAvailable
                                ? 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                                : 'border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed'
                            }`}
                          >
                            {/* Recommended Badge */}
                            {isRecommended && staff.isAvailable && (
                              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md flex items-center gap-1">
                                <Star className="w-3 h-3 fill-current" />
                                Recommended
                              </div>
                            )}

                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-white font-semibold">
                                {staff.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <div className="font-medium text-gray-900">{staff.name}</div>
                                {isClientPreferred && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-700">
                                    Client's Choice
                                  </span>
                                )}
                              </div>
                              
                              <div className="text-sm text-gray-600 mb-2">{staff.role}</div>

                              {/* Specializations */}
                              <div className="flex flex-wrap gap-1 mb-2">
                                {staff.specializations.slice(0, 3).map((spec, index) => (
                                  <span
                                    key={index}
                                    className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-700"
                                  >
                                    {spec}
                                  </span>
                                ))}
                                {staff.specializations.length > 3 && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">
                                    +{staff.specializations.length - 3}
                                  </span>
                                )}
                              </div>

                              {/* Rating and Availability */}
                              <div className="flex items-center gap-4 text-xs">
                                <div className="flex items-center gap-1">
                                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                  <span className="font-medium text-gray-900">{staff.rating}</span>
                                  <span className="text-gray-500">rating</span>
                                </div>
                                
                                {staff.isAvailable ? (
                                  <div className="flex items-center gap-1 text-green-600">
                                    <CheckCircle className="w-3.5 h-3.5" />
                                    <span className="font-medium">Available</span>
                                    <span className="text-gray-500">({staff.appointmentsToday} appts today)</span>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1 text-red-600">
                                    <XCircle className="w-3.5 h-3.5" />
                                    <span className="font-medium">Unavailable</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}

                      {/* No staff available message */}
                      {filteredStaff.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                          <Award className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                          <p className="text-sm font-medium">No staff available for this service</p>
                          <p className="text-xs mt-1">Please select a different service or contact support</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Date & Time</h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Date</label>
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration</label>
                        <input
                          type="text"
                          value={`${totalDuration} minutes`}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Available Times</label>
                      <div className="grid grid-cols-4 gap-2">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 px-3 border rounded-md text-sm font-medium transition-colors ${
                              selectedTime === time
                                ? 'border-blue-500 bg-blue-50 text-blue-600'
                                : 'border-gray-200 text-gray-700 hover:border-gray-300'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes (Optional)</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                      placeholder="Add any special instructions or notes..."
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <button
                onClick={() => setStep(Math.max(1, step - 1))}
                disabled={step === 1}
                className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Back
              </button>
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={handleCreateAppointment}
                  disabled={!canProceed()}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Appointment
                </button>
              )}
            </div>
          </div>

          {/* Right side - Summary */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 h-fit sticky top-8">
            <h3 className="font-semibold text-gray-900 mb-4">Appointment Summary</h3>
            <div className="space-y-4">
              {selectedClientData ? (
                <div>
                  <div className="text-sm text-gray-600 mb-1">Client</div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <div className="font-medium text-gray-900">{selectedClientData.name}</div>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-500 italic">No client selected</div>
              )}

              {selectedServicesData.length > 0 ? (
                <div>
                  <div className="text-sm text-gray-600 mb-1">Services ({selectedServicesData.length})</div>
                  <div className="space-y-1.5">
                    {selectedServicesData.map(service => (
                      <div key={service.id} className="text-sm">
                        <div className="font-medium text-gray-900">{service.name}</div>
                        <div className="text-gray-600">{service.duration} min • ₱{service.price}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-500 italic">No services selected</div>
              )}

              {selectedStaffData ? (
                <div>
                  <div className="text-sm text-gray-600 mb-1">Staff</div>
                  <div className="font-medium text-gray-900">{selectedStaffData.name}</div>
                  <div className="text-sm text-gray-600">{selectedStaffData.role}</div>
                </div>
              ) : step >= 3 ? (
                <div className="text-sm text-gray-500 italic">No staff selected</div>
              ) : null}

              {selectedDate && selectedTime ? (
                <div>
                  <div className="text-sm text-gray-600 mb-1">Date & Time</div>
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div className="font-medium text-gray-900">
                      {new Date(selectedDate).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <div className="font-medium text-gray-900">{selectedTime}</div>
                  </div>
                </div>
              ) : step >= 3 ? (
                <div className="text-sm text-gray-500 italic">No time selected</div>
              ) : null}

              {selectedServicesData.length > 0 && (
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">Total Duration</span>
                    <span className="text-sm font-medium text-gray-900">{totalDuration} min</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">Total Price</span>
                    <span className="text-lg font-semibold text-gray-900">
                      ₱{totalPrice}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
