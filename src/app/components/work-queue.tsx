import { DashboardLayout } from './dashboard-layout';
import { StaffLayout } from './staff-layout';
import { useState } from 'react';
import { Search, Filter, Download, CreditCard, Banknote, Clock, CheckCircle, TrendingUp, Users, QrCode, DollarSign, X, Plus, Trash2, Edit2, Save, MessageSquare } from 'lucide-react';
import { OrderDetailsModal } from './order-details-modal';
import { CompleteServiceModal } from './complete-service-modal';
import { useNavigate } from 'react-router-dom';
import { BranchRequiredMessage } from './branch-required-message';
import { useBranchScope } from '../hooks/use-branch-scope';

interface ServiceOrder {
  id: string;
  date: string;
  startTime: string;
  endTime?: string;
  client: string | null;
  services: string[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod?: 'card' | 'cash' | 'gcash' | 'maya' | 'qrph';
  staff: string;
  status: 'in-progress' | 'pending-payment' | 'completed' | 'cancelled';
  notes?: string[];
}

const mockOrders: ServiceOrder[] = [
  // In Progress
  {
    id: 'SO-1010',
    date: '2026-02-12',
    startTime: '10:00',
    client: 'Sarah Mitchell',
    services: ['Full Color', 'Deep Conditioning'],
    subtotal: 180,
    tax: 14.4,
    total: 194.4,
    staff: 'Amanda',
    status: 'in-progress',
    notes: ['Client requested a slightly lighter shade than usual', 'Using new organic hair color products per client preference'],
  },
  {
    id: 'SO-1011',
    date: '2026-02-12',
    startTime: '10:30',
    client: 'Walk-in Customer',
    services: ['Men\'s Haircut'],
    subtotal: 45,
    tax: 3.6,
    total: 48.6,
    staff: 'Maria',
    status: 'in-progress',
    notes: ['Client prefers clipper guard #3 on sides'],
  },
  {
    id: 'SO-1012',
    date: '2026-02-12',
    startTime: '11:00',
    client: 'Jessica Lee',
    services: ['Balayage', 'Deep Conditioning'],
    subtotal: 240,
    tax: 19.2,
    total: 259.2,
    staff: 'Amanda',
    status: 'in-progress',
    notes: ['Regular customer - knows preferred style', 'Asked for soft beach waves'],
  },
  // Pending Payment
  {
    id: 'SO-1013',
    date: '2026-02-12',
    startTime: '09:30',
    endTime: '11:15',
    client: 'Amanda Foster',
    services: ['Highlights', 'Women\'s Haircut'],
    subtotal: 240,
    tax: 19.2,
    total: 259.2,
    staff: 'Sarah',
    status: 'pending-payment',
    notes: ['Service completed', 'Waiting for client to complete payment'],
  },
  // Completed Today
  {
    id: 'SO-1009',
    date: '2026-02-12',
    startTime: '09:00',
    endTime: '10:30',
    client: 'Emily Watson',
    services: ['Women\'s Haircut', 'Deep Conditioning'],
    subtotal: 130,
    tax: 10.4,
    total: 140.4,
    paymentMethod: 'gcash',
    staff: 'Maria',
    status: 'completed',
  },
  {
    id: 'SO-1008',
    date: '2026-02-12',
    startTime: '08:30',
    endTime: '09:15',
    client: 'Rachel Chen',
    services: ['Gel Manicure'],
    subtotal: 50,
    tax: 4.0,
    total: 54.0,
    paymentMethod: 'maya',
    staff: 'Maria',
    status: 'completed',
  },
  {
    id: 'SO-1007',
    date: '2026-02-12',
    startTime: '08:00',
    endTime: '08:30',
    client: 'Walk-in Customer',
    services: ['Men\'s Haircut'],
    subtotal: 45,
    tax: 3.6,
    total: 48.6,
    paymentMethod: 'cash',
    staff: 'Sarah',
    status: 'completed',
  },
  {
    id: 'SO-1006',
    date: '2026-02-12',
    startTime: '07:30',
    endTime: '09:45',
    client: 'Lisa Brown',
    services: ['Highlights'],
    subtotal: 165,
    tax: 13.2,
    total: 178.2,
    paymentMethod: 'card',
    staff: 'Amanda',
    status: 'completed',
  },
  // Previous Day
  {
    id: 'SO-1005',
    date: '2026-02-11',
    startTime: '16:45',
    endTime: '19:00',
    client: 'Michael Taylor',
    services: ['Full Color'],
    subtotal: 135,
    tax: 10.8,
    total: 145.8,
    paymentMethod: 'qrph',
    staff: 'Amanda',
    status: 'completed',
  },
];

export function WorkQueue() {
  const [orders] = useState<ServiceOrder[]>(mockOrders);
  const [statusFilter, setStatusFilter] = useState<'in-progress' | 'completed'>('in-progress');
  const [selectedDate, setSelectedDate] = useState<string>('2026-02-12'); // Today
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<ServiceOrder | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isCompleteServiceModalOpen, setIsCompleteServiceModalOpen] = useState(false);
  const navigate = useNavigate();
  const branchScope = useBranchScope();
  
  // Get user role to check if staff (staff always have branch access)
  const userRole = localStorage.getItem('userRole');

  // Check if branch selection is required (skip check for staff)
  if (branchScope.isAllBranches && userRole !== 'staff') {
    return (
      <DashboardLayout>
        <BranchRequiredMessage 
          featureName="Work Queue" 
          description="Work Queue requires a specific branch to be selected for real-time service order management."
        />
      </DashboardLayout>
    );
  }

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'in-progress' 
      ? (order.status === 'in-progress' || order.status === 'pending-payment')
      : order.status === statusFilter;
    const matchesDate = order.date === selectedDate;
    const matchesSearch = searchQuery === '' || 
      order.client?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.staff.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesDate && matchesSearch;
  });

  const inProgressOrders = filteredOrders.filter(o => o.status === 'in-progress' || o.status === 'pending-payment');
  const completedOrders = filteredOrders.filter(o => o.status === 'completed');

  // Sort in-progress orders: Pending Payment first, then In Progress
  const sortedInProgressOrders = inProgressOrders.sort((a, b) => {
    if (a.status === 'pending-payment' && b.status === 'in-progress') return -1;
    if (a.status === 'in-progress' && b.status === 'pending-payment') return 1;
    return 0;
  });

  // Calculate today's summary (should ignore status filter)
  const todayOrders = orders.filter(o => o.date === selectedDate);
  const todayInProgress = todayOrders.filter(o => o.status === 'in-progress' || o.status === 'pending-payment');
  const todayCompleted = todayOrders.filter(o => o.status === 'completed');
  const todayRevenue = todayCompleted.reduce((sum, o) => sum + o.total, 0);
  const avgTransaction = todayCompleted.length > 0 ? todayRevenue / todayCompleted.length : 0;
  const cardPayments = todayCompleted.filter(o => o.paymentMethod === 'card').length;
  const cashPayments = todayCompleted.filter(o => o.paymentMethod === 'cash').length;
  const cardPercentage = todayCompleted.length > 0 ? (cardPayments / todayCompleted.length) * 100 : 0;

  const getStatusBadge = (status: ServiceOrder['status']) => {
    switch (status) {
      case 'in-progress':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <Clock className="w-3 h-3 mr-1" />
            In Progress
          </span>
        );
      case 'pending-payment':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <DollarSign className="w-3 h-3 mr-1" />
            Pending Payment
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            Cancelled
          </span>
        );
    }
  };

  const calculateDuration = (startTime: string, endTime?: string) => {
    if (!endTime) return '-';
    
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    
    const startMinutes = startHour * 60 + startMin;
    const endMinutes = endHour * 60 + endMin;
    
    const durationMinutes = endMinutes - startMinutes;
    
    if (durationMinutes < 60) {
      return `${durationMinutes} min`;
    } else {
      const hours = Math.floor(durationMinutes / 60);
      const minutes = durationMinutes % 60;
      return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
    }
  };

  const getPaymentMethodDisplay = (method?: ServiceOrder['paymentMethod']) => {
    if (!method) return <span className="text-gray-400">-</span>;
    
    switch (method) {
      case 'card':
        return (
          <span className="inline-flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-gray-600" />
            <span>Card</span>
          </span>
        );
      case 'cash':
        return (
          <span className="inline-flex items-center gap-1.5">
            <Banknote className="w-4 h-4 text-gray-600" />
            <span>Cash</span>
          </span>
        );
      case 'gcash':
        return (
          <span className="inline-flex items-center gap-1.5">
            <div className="w-4 h-4 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-[8px]">G</div>
            <span>GCash</span>
          </span>
        );
      case 'maya':
        return (
          <span className="inline-flex items-center gap-1.5">
            <div className="w-4 h-4 bg-green-600 rounded flex items-center justify-center text-white font-bold text-[8px]">M</div>
            <span>Maya</span>
          </span>
        );
      case 'qrph':
        return (
          <span className="inline-flex items-center gap-1.5">
            <QrCode className="w-4 h-4 text-purple-600" />
            <span>QR PH</span>
          </span>
        );
    }
  };

  // Use StaffLayout for staff, DashboardLayout for others
  const Layout = userRole === 'staff' ? StaffLayout : DashboardLayout;

  return (
    <Layout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">Work Queue</h1>
          <p className="text-gray-600 text-[14px]">Monitor ongoing services, completed orders, and daily performance.</p>
        </div>

        {/* Today's Summary Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-medium text-gray-600 mb-0">In Progress</div>
                <div className="text-2xl font-semibold text-gray-900">{todayInProgress.length}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-medium text-gray-600 mb-0">Completed Today</div>
                <div className="text-2xl font-semibold text-gray-900">{todayCompleted.length}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-medium text-gray-600 mb-0">Today's Revenue</div>
                <div className="text-2xl font-semibold text-gray-900">₱{todayRevenue.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search - Improved UI */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
          {/* Filter Header */}
          <div className="bg-gradient-to-r from-gray-50 to-white px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                <h3 className="text-sm sm:text-base font-semibold text-gray-900">Filters & Search</h3>
              </div>
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('in-progress');
                  }}
                  className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          <div className="p-4 sm:p-6">
            {/* Row 1: Search and Date */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
              {/* Search - Takes priority space */}
              <div className={statusFilter === 'completed' ? 'lg:col-span-2' : 'lg:col-span-3'}>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Search Orders
                </label>
                <div className="relative">
                  <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <input
                    type="text"
                    placeholder="Search by client, staff, or order ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 sm:pl-12 pr-10 sm:pr-4 py-2.5 sm:py-3 text-sm border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-gray-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <p className="mt-2 text-xs text-gray-500">
                    Found {filteredOrders.length} {filteredOrders.length === 1 ? 'result' : 'results'}
                  </p>
                )}
              </div>

              {/* Date Selector - Only for Completed */}
              {statusFilter === 'completed' && (
                <div className="lg:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Row 2: Status Filter - Segmented Control */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Filter by Status
              </label>
              <div className="bg-gray-100 rounded-lg p-1 grid grid-cols-2 gap-1">
                <button
                  onClick={() => setStatusFilter('in-progress')}
                  className={`px-4 py-3 text-sm font-medium rounded-md transition-all ${
                    statusFilter === 'in-progress'
                      ? 'bg-blue-50 text-blue-700 border border-blue-600'
                      : 'text-gray-600 hover:text-gray-900 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4 hidden md:block" />
                    <span>In Progress</span>
                    <span className={`hidden md:inline-flex items-center justify-center min-w-[24px] px-2 py-0.5 rounded-full text-xs font-semibold ${
                      statusFilter === 'in-progress'
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      {todayInProgress.length}
                    </span>
                  </div>
                </button>
                <button
                  onClick={() => setStatusFilter('completed')}
                  className={`px-4 py-3 text-sm font-medium rounded-md transition-all ${
                    statusFilter === 'completed'
                      ? 'bg-blue-50 text-blue-700 border border-blue-600'
                      : 'text-gray-600 hover:text-gray-900 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4 hidden md:block" />
                    <span>Completed</span>
                    <span className={`hidden md:inline-flex items-center justify-center min-w-[24px] px-2 py-0.5 rounded-full text-xs font-semibold ${
                      statusFilter === 'completed'
                        ? 'bg-blue-600 text-white'
                        : 'bg-green-100 text-green-600'
                    }`}>
                      {todayCompleted.length}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions Footer */}
          <div className="bg-gray-50 px-4 sm:px-6 py-3 border-t border-gray-200 flex items-center justify-between">
            <p className="text-xs sm:text-sm text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredOrders.length}</span> of{' '}
              <span className="font-semibold text-gray-900">{todayOrders.length}</span> orders
            </p>
            <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:shadow-sm transition-all text-sm font-medium">
              <Download className="w-4 h-4" />
              Export Results
            </button>
          </div>
        </div>

        {/* Service Orders List */}
        <div className="space-y-4">
          {/* In Progress Section */}
          {statusFilter === 'in-progress' && sortedInProgressOrders.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                In Progress ({sortedInProgressOrders.length})
              </h2>
              <div className="space-y-3">
                {sortedInProgressOrders.map((order) => (
                  <div
                    key={order.id}
                    className={`bg-white rounded-lg p-4 hover:shadow-md transition-shadow ${
                      order.status === 'pending-payment' 
                        ? 'border border-yellow-400' 
                        : 'border border-blue-200'
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono text-gray-500">{order.id}</span>
                        {getStatusBadge(order.status)}
                        <span className="text-sm font-semibold text-gray-900">
                          {order.client || 'Walk-in Customer'}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">Started: {order.startTime}</div>
                    </div>

                    {/* Details Grid - Mobile Optimized */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3 text-sm">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Services</div>
                        <div className="text-gray-900 font-medium text-xs sm:text-sm">
                          {order.services.join(', ')}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Staff</div>
                        <div className="text-gray-900 font-medium">{order.staff}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Total</div>
                        <div className="text-gray-900 font-bold">₱{order.total.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Notes</div>
                        {order.notes && order.notes.length > 0 ? (
                          <div className="flex items-start gap-1">
                            <p className="text-xs text-gray-700 line-clamp-2">
                              {order.notes[order.notes.length - 1]}
                            </p>
                          </div>
                        ) : (
                          <button className="text-blue-600 hover:text-blue-700 text-xs font-medium">
                            Add note
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons - Mobile Optimized */}
                    <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-gray-100">
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsCompleteServiceModalOpen(true);
                        }}
                        className="w-full sm:flex-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
                      >
                        {order.status === 'pending-payment' ? 'Process Payment' : 'Complete Service'}
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsEditMode(false);
                        }}
                        className="w-full sm:w-auto px-3 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm font-medium"
                      >
                        View Details
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsEditMode(true);
                        }}
                        className="w-full sm:w-auto px-3 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm font-medium"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Completed Section */}
          {statusFilter === 'completed' && completedOrders.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Completed ({completedOrders.length})
              </h2>
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          SO #
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Duration
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Client
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Services
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Staff
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Payment
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Total
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {completedOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                            {order.id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {calculateDuration(order.startTime, order.endTime)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {order.client || 'Walk-in'}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {order.services.join(', ')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {order.staff}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {getPaymentMethodDisplay(order.paymentMethod)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                            ₱{order.total.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button
                              onClick={() => {
                                setSelectedOrder(order);
                                setIsEditMode(false);
                              }}
                              className="px-3 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm font-medium"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {filteredOrders.length === 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No service orders found</h3>
              <p className="text-gray-600">
                {searchQuery ? 'Try adjusting your search criteria.' : 'No services for the selected date and status.'}
              </p>
            </div>
          )}
        </div>
      </div>
      {selectedOrder && !isCompleteServiceModalOpen && (
        <OrderDetailsModal
          order={selectedOrder}
          isEditMode={isEditMode}
          onClose={() => {
            setSelectedOrder(null);
            setIsEditMode(false);
          }}
          onEditToggle={() => setIsEditMode(!isEditMode)}
        />
      )}
      {isCompleteServiceModalOpen && selectedOrder && (
        <CompleteServiceModal
          order={selectedOrder}
          onClose={() => {
            setIsCompleteServiceModalOpen(false);
            setSelectedOrder(null);
          }}
          onConfirm={() => {
            // Navigate to POS with pre-filled order data
            navigate('/pos', { state: { serviceOrder: selectedOrder } });
          }}
        />
      )}
    </Layout>
  );
}