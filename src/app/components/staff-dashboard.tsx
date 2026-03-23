import { StaffLayout } from './staff-layout';
import { Calendar, Clock, User, Phone, Mail, CheckCircle, AlertCircle, Heart, LogIn, LogOut, X, Plus, Trash2, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';

interface Appointment {
  id: string;
  time: string;
  client: string;
  clientPhone: string;
  service: string;
  servicePrice: number;
  duration: number;
  status: 'upcoming' | 'in-progress' | 'for-payment' | 'completed';
  notes?: string;
  clientPreferences?: string[];
  startedAt?: string;
}

interface Service {
  id: string;
  name: string;
  price: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
}

const availableServices: Service[] = [
  { id: '1', name: 'Hair Coloring', price: 800 },
  { id: '2', name: "Women's Haircut", price: 500 },
  { id: '3', name: 'Hair Styling', price: 350 },
  { id: '4', name: 'Hair Treatment', price: 600 },
  { id: '5', name: 'Blowdry', price: 300 },
];

const availableProducts: Product[] = [
  { id: '1', name: 'Hair Serum', price: 450 },
  { id: '2', name: 'Shampoo', price: 350 },
  { id: '3', name: 'Conditioner', price: 350 },
  { id: '4', name: 'Hair Spray', price: 280 },
];

const initialAppointments: Appointment[] = [
  {
    id: '1',
    time: '09:00',
    client: 'Sarah Mitchell',
    clientPhone: '(555) 123-4567',
    service: 'Hair Coloring',
    servicePrice: 800,
    duration: 60,
    status: 'for-payment',
    clientPreferences: ['Prefers cool tones', 'Sensitive scalp'],
    startedAt: '09:05',
  },
  {
    id: '2',
    time: '10:30',
    client: 'Jessica Lee',
    clientPhone: '(555) 234-5678',
    service: "Women's Haircut",
    servicePrice: 500,
    duration: 45,
    status: 'in-progress',
    notes: 'Client prefers layers',
    clientPreferences: ['Regular client - 6 week cycle', 'Likes layered cuts'],
    startedAt: '10:32',
  },
  {
    id: '3',
    time: '13:00',
    client: 'Lisa Thompson',
    clientPhone: '(555) 789-0123',
    service: 'Full Color',
    servicePrice: 1200,
    duration: 120,
    status: 'upcoming',
    notes: 'Allergic to sulfate products - use organic line only',
    clientPreferences: ['Sulfate allergy - organic only', 'Prefers quiet environment'],
  },
  {
    id: '4',
    time: '16:00',
    client: 'Amanda Foster',
    clientPhone: '(555) 678-9012',
    service: "Women's Haircut",
    servicePrice: 500,
    duration: 45,
    status: 'upcoming',
    clientPreferences: ['First-time client'],
  },
];

export function StaffDashboard() {
  const staffName = localStorage.getItem('userName') || 'Staff';
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isClockedIn] = useState(true);
  const [clockInTime] = useState('08:55');
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [additionalServices, setAdditionalServices] = useState<Service[]>([]);
  const [additionalProducts, setAdditionalProducts] = useState<Product[]>([]);
  const [completionNotes, setCompletionNotes] = useState('');
  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const serviceDropdownRef = useRef<HTMLDivElement>(null);
  const productDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (serviceDropdownRef.current && !serviceDropdownRef.current.contains(event.target as Node)) {
        setShowServiceDropdown(false);
      }
      if (productDropdownRef.current && !productDropdownRef.current.contains(event.target as Node)) {
        setShowProductDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Update time every second
  useState(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  });

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  // Calculate service duration
  const calculateDuration = (startTime: string) => {
    const [startHour, startMin] = startTime.split(':').map(Number);
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const startMinTotal = startHour * 60 + startMin;
    const diffMin = nowMin - startMinTotal;
    
    const hours = Math.floor(diffMin / 60);
    const minutes = diffMin % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  // Handle Start Service
  const handleStartService = (appointmentId: string) => {
    const now = new Date();
    const startTime = now.toTimeString().slice(0, 5);
    
    setAppointments(appointments.map(apt => 
      apt.id === appointmentId 
        ? { ...apt, status: 'in-progress' as const, startedAt: startTime }
        : apt
    ));
  };

  // Handle Mark Complete - Open Modal
  const handleOpenCompleteModal = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setAdditionalServices([]);
    setAdditionalProducts([]);
    setCompletionNotes('');
    setShowCompleteModal(true);
  };

  // Handle Submit for Checkout
  const handleSubmitForCheckout = () => {
    if (!selectedAppointment) return;

    setAppointments(appointments.map(apt => 
      apt.id === selectedAppointment.id 
        ? { ...apt, status: 'for-payment' as const }
        : apt
    ));

    setShowCompleteModal(false);
    setSelectedAppointment(null);
    setAdditionalServices([]);
    setAdditionalProducts([]);
    setCompletionNotes('');
  };

  // Calculate total for modal
  const calculateTotal = () => {
    if (!selectedAppointment) return 0;
    
    const serviceTotal = selectedAppointment.servicePrice;
    const additionalServicesTotal = additionalServices.reduce((sum, s) => sum + s.price, 0);
    const additionalProductsTotal = additionalProducts.reduce((sum, p) => sum + p.price, 0);
    
    return serviceTotal + additionalServicesTotal + additionalProductsTotal;
  };

  // Add additional service
  const addAdditionalService = (service: Service) => {
    setAdditionalServices([...additionalServices, service]);
  };

  // Remove additional service
  const removeAdditionalService = (index: number) => {
    setAdditionalServices(additionalServices.filter((_, i) => i !== index));
  };

  // Add additional product
  const addAdditionalProduct = (product: Product) => {
    setAdditionalProducts([...additionalProducts, product]);
  };

  // Remove additional product
  const removeAdditionalProduct = (index: number) => {
    setAdditionalProducts(additionalProducts.filter((_, i) => i !== index));
  };

  // Helper function for status badges
  const getStatusBadge = (status: Appointment['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Completed
          </span>
        );
      case 'in-progress':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            In Progress
          </span>
        );
      case 'upcoming':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            Upcoming
          </span>
        );
      case 'for-payment':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            For Payment
          </span>
        );
    }
  };

  // Calculate appointment stats
  const inProgressAppointment = appointments.find(a => a.status === 'in-progress');
  const completedCount = appointments.filter(a => a.status === 'completed').length;
  const upcomingAppointments = appointments.filter(a => a.status === 'upcoming');

  return (
    <StaffLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header with Clock Status */}
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">Welcome, {staffName}</h1>
            <p className="text-xs sm:text-sm text-gray-600">{formatDate(currentTime)} • {formatTime(currentTime)}</p>
          </div>
          
          {/* Clock In/Out Widget - Mobile Optimized */}
          <div className="w-full sm:w-auto bg-white rounded-lg border border-gray-200 p-4 sm:min-w-[280px]">
            {isClockedIn ? (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-green-700">Clocked In</span>
                  </div>
                  <div className="text-xs text-gray-600">
                    Since {clockInTime}
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-3 text-center">
                  {(() => {
                    const [hours, minutes] = clockInTime.split(':').map(Number);
                    const clockInDate = new Date();
                    clockInDate.setHours(hours, minutes, 0, 0);
                    
                    const now = currentTime;
                    const diffMs = now.getTime() - clockInDate.getTime();
                    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
                    const diffSeconds = Math.floor((diffMs % (1000 * 60)) / 1000);
                    
                    return `${diffHours}h ${diffMinutes}m ${diffSeconds}s`;
                  })()}
                </div>
                <Link
                  to="/staff/clock"
                  className="block w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium text-center hover:bg-gray-200 transition-colors"
                >
                  <LogOut className="w-4 h-4 inline mr-2" />
                  Go to Time Clock
                </Link>
              </div>
            ) : (
              <div>
                <div className="text-sm text-gray-600 mb-3">Not clocked in</div>
                <Link
                  to="/staff/clock"
                  className="block w-full px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium text-center hover:bg-green-700 transition-colors"
                >
                  <LogIn className="w-4 h-4 inline mr-2" />
                  Clock In Now
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Current Appointment Alert - Mobile Optimized */}
        {inProgressAppointment && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="flex-1 w-full">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Current Appointment</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    In Progress {inProgressAppointment.startedAt && `• ${calculateDuration(inProgressAppointment.startedAt)}`}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3">
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600 mb-1">Client</div>
                    <div className="text-sm sm:text-base font-medium text-gray-900">{inProgressAppointment.client}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{inProgressAppointment.clientPhone}</div>
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600 mb-1">Service</div>
                    <div className="text-sm sm:text-base font-medium text-gray-900">{inProgressAppointment.service}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{inProgressAppointment.duration} minutes</div>
                  </div>
                </div>
                {inProgressAppointment.notes && (
                  <div className="bg-white border border-blue-200 rounded-md p-3">
                    <div className="text-xs sm:text-sm font-medium text-gray-900 mb-1">Notes</div>
                    <div className="text-xs sm:text-sm text-gray-700">{inProgressAppointment.notes}</div>
                  </div>
                )}
              </div>
              <button 
                onClick={() => handleOpenCompleteModal(inProgressAppointment)}
                className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 active:scale-95 transition-all"
              >
                Mark Complete
              </button>
            </div>
          </div>
        )}

        {/* Today's Stats - Mobile Responsive Grid */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Today's Overview</h2>
          
          {/* Mobile: Stacked Compact Cards */}
          <div className="md:hidden space-y-2">
            <div className="bg-white rounded-lg border border-gray-200 p-2 px-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">{appointments.length}</div>
                <div className="text-sm text-gray-600">Total Appointments</div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-2 px-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">{completedCount}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-2 px-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">{upcomingAppointments.length}</div>
                <div className="text-sm text-gray-600">Remaining</div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-2 px-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">
                  {new Set(appointments.map(a => a.client)).size}
                </div>
                <div className="text-sm text-gray-600">Unique Clients</div>
              </div>
            </div>
          </div>

          {/* Desktop: Grid Layout */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-1">
                {appointments.length}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Total Appointments</div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-1">{completedCount}</div>
              <div className="text-xs sm:text-sm text-gray-600">Completed</div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-1">
                {upcomingAppointments.length}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Remaining</div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-1">
                {new Set(appointments.map(a => a.client)).size}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Unique Clients</div>
            </div>
          </div>
        </div>

        {/* Today's Schedule - Mobile Optimized */}
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Today's Schedule</h2>
          
          {/* Mobile Card View */}
          <div className="md:hidden space-y-3">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className={`bg-white border rounded-lg p-4 ${
                  appointment.status === 'in-progress'
                    ? 'border-blue-300 bg-blue-50'
                    : appointment.status === 'for-payment'
                    ? 'border-yellow-300 bg-yellow-50'
                    : appointment.status === 'completed'
                    ? 'border-gray-300 bg-gray-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="font-semibold text-gray-900">{appointment.time}</span>
                      {appointment.startedAt && appointment.status === 'in-progress' && (
                        <span className="text-xs text-blue-600 font-medium">
                          • {calculateDuration(appointment.startedAt)}
                        </span>
                      )}
                    </div>
                    <div className="font-medium text-gray-900">{appointment.client}</div>
                    <div className="text-sm text-gray-600">{appointment.service}</div>
                  </div>
                  {getStatusBadge(appointment.status)}
                </div>
                
                {appointment.notes && (
                  <div className="mb-3 p-2 bg-orange-50 border border-orange-200 rounded text-xs text-gray-700">
                    <AlertCircle className="w-3 h-3 inline mr-1 text-orange-500" />
                    {appointment.notes}
                  </div>
                )}
                
                <div className="flex gap-2">
                  {appointment.status === 'upcoming' && (
                    <>
                      <button 
                        onClick={() => handleStartService(appointment.id)}
                        className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
                      >
                        Start Service
                      </button>
                      <button className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 active:scale-95 transition-all">
                        <Phone className="w-4 h-4" />
                      </button>
                    </>
                  )}
                  {appointment.status === 'in-progress' && (
                    <button 
                      onClick={() => handleOpenCompleteModal(appointment)}
                      className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 active:scale-95 transition-all"
                    >
                      Mark Complete
                    </button>
                  )}
                  {appointment.status === 'for-payment' && (
                    <div className="flex-1 text-center text-sm text-yellow-700 font-medium py-2">
                      ⏳ Pending Payment
                    </div>
                  )}
                  {appointment.status === 'completed' && (
                    <div className="flex-1 text-center text-sm text-green-600 font-medium py-2">
                      ✓ Paid & Done
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block bg-white rounded-lg border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Client
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Service
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Duration
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Notes
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {appointments.map((appointment) => (
                    <tr
                      key={appointment.id}
                      className={`${
                        appointment.status === 'in-progress'
                          ? 'bg-blue-50'
                          : appointment.status === 'for-payment'
                          ? 'bg-yellow-50'
                          : appointment.status === 'completed'
                          ? 'bg-gray-50'
                          : ''
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900">{appointment.time}</span>
                          {appointment.startedAt && appointment.status === 'in-progress' && (
                            <span className="text-xs text-blue-600 font-medium">
                              • {calculateDuration(appointment.startedAt)}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium text-gray-900">{appointment.client}</div>
                          <div className="text-sm text-gray-500">{appointment.clientPhone}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{appointment.service}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{appointment.duration} min</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(appointment.status)}</td>
                      <td className="px-6 py-4">
                        {appointment.notes ? (
                          <div className="flex items-start gap-2 max-w-xs">
                            <AlertCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-700">{appointment.notes}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">No notes</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          {appointment.status === 'upcoming' && (
                            <>
                              <button
                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                title="Call client"
                              >
                                <Phone className="w-4 h-4" />
                              </button>
                              <button
                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                title="Email client"
                              >
                                <Mail className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleStartService(appointment.id)}
                                className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
                              >
                                Start Service
                              </button>
                            </>
                          )}
                          {appointment.status === 'in-progress' && (
                            <button 
                              onClick={() => handleOpenCompleteModal(appointment)}
                              className="px-3 py-1.5 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700"
                            >
                              Mark Complete
                            </button>
                          )}
                          {appointment.status === 'for-payment' && (
                            <span className="text-sm text-yellow-700 font-medium">⏳ Pending Payment</span>
                          )}
                          {appointment.status === 'completed' && (
                            <span className="text-sm text-green-600 font-medium">✓ Paid & Done</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Reference - Desktop Only */}
        <div className="mt-8 hidden lg:grid grid-cols-3 gap-6">
          {/* Client Preferences */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-gray-900">Client Preferences</h3>
            </div>
            <div className="space-y-4">
              {appointments
                .filter(apt => apt.clientPreferences && apt.clientPreferences.length > 0)
                .slice(0, 3)
                .map((appointment) => (
                  <div key={appointment.id} className="pb-4 border-b border-gray-200 last:border-0 last:pb-0">
                    <div className="font-medium text-gray-900 text-sm mb-2">{appointment.client}</div>
                    <div className="space-y-1">
                      {appointment.clientPreferences?.map((pref, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1 text-xs">•</span>
                          <span className="text-xs text-gray-700">{pref}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Tips</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Review client notes before each appointment</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Mark appointments as complete to keep schedule accurate</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Contact clients if running late</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Next Appointment</h3>
            {upcomingAppointments.length > 0 ? (
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-600">
                      {upcomingAppointments[0].client.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{upcomingAppointments[0].client}</div>
                    <div className="text-sm text-gray-600">{upcomingAppointments[0].service}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {upcomingAppointments[0].time}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {upcomingAppointments[0].duration} min
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">No upcoming appointments</p>
            )}
          </div>
        </div>
      </div>

      {/* Complete Service Modal */}
      {showCompleteModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Complete Service</h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">{selectedAppointment.client}</p>
              </div>
              <button
                onClick={() => setShowCompleteModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 space-y-6">
              {/* Original Service */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Original Service</h3>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-gray-900">{selectedAppointment.service}</div>
                      <div className="text-sm text-gray-600 mt-1">
                        Duration: {selectedAppointment.startedAt && calculateDuration(selectedAppointment.startedAt)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">₱{selectedAppointment.servicePrice}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Services */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Additional Services</h3>
                {additionalServices.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {additionalServices.map((service, index) => (
                      <div key={index} className="flex justify-between items-center bg-blue-50 rounded-lg p-3 border border-blue-200">
                        <span className="text-sm text-gray-900">{service.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">₱{service.price}</span>
                          <button
                            onClick={() => removeAdditionalService(index)}
                            className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="relative" ref={serviceDropdownRef}>
                  <button
                    onClick={() => setShowServiceDropdown(!showServiceDropdown)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                  >
                    <span className="text-gray-700">+ Add Service</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showServiceDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showServiceDropdown && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {availableServices.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => {
                            addAdditionalService(service);
                            setShowServiceDropdown(false);
                          }}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex justify-between items-center"
                        >
                          <span className="text-gray-900">{service.name}</span>
                          <span className="text-gray-600">₱{service.price}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Additional Products */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Additional Products</h3>
                {additionalProducts.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {additionalProducts.map((product, index) => (
                      <div key={index} className="flex justify-between items-center bg-purple-50 rounded-lg p-3 border border-purple-200">
                        <span className="text-sm text-gray-900">{product.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">₱{product.price}</span>
                          <button
                            onClick={() => removeAdditionalProduct(index)}
                            className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="relative" ref={productDropdownRef}>
                  <button
                    onClick={() => setShowProductDropdown(!showProductDropdown)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                  >
                    <span className="text-gray-700">+ Add Product</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showProductDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showProductDropdown && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {availableProducts.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => {
                            addAdditionalProduct(product);
                            setShowProductDropdown(false);
                          }}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex justify-between items-center"
                        >
                          <span className="text-gray-900">{product.name}</span>
                          <span className="text-gray-600">₱{product.price}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Notes for Manager (Optional)</h3>
                <textarea
                  value={completionNotes}
                  onChange={(e) => setCompletionNotes(e.target.value)}
                  placeholder="Add any notes about the service, client feedback, or special observations..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={3}
                />
              </div>

              {/* Total */}
              <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-300">
                <div className="flex justify-between items-center">
                  <span className="text-base font-semibold text-gray-900">Total Amount</span>
                  <span className="text-2xl font-bold text-gray-900">₱{calculateTotal()}</span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
              <button
                onClick={() => setShowCompleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitForCheckout}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 active:scale-95 transition-all"
              >
                Submit for Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </StaffLayout>
  );
}