import { DashboardLayout } from './dashboard-layout';
import { StaffLayout } from './staff-layout';
import { useState, useEffect } from 'react';
import { Search, X, Plus, Minus, CreditCard, Banknote, QrCode, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BranchRequiredMessage } from './branch-required-message';
import { useBranchScope } from '../hooks/use-branch-scope';
import { getEnabledPaymentMethods } from './payment-methods-settings';

interface Service {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartItem extends Service {}

const availableServices = [
  { id: '1', name: 'Women\'s Haircut', price: 75, category: 'Hair Styling' },
  { id: '2', name: 'Men\'s Haircut', price: 45, category: 'Hair Styling' },
  { id: '3', name: 'Full Color', price: 135, category: 'Hair Coloring' },
  { id: '4', name: 'Highlights', price: 165, category: 'Hair Coloring' },
  { id: '5', name: 'Balayage', price: 185, category: 'Hair Coloring' },
  { id: '6', name: 'Deep Conditioning', price: 45, category: 'Hair Treatments' },
  { id: '7', name: 'Keratin Treatment', price: 250, category: 'Hair Treatments' },
  { id: '8', name: 'Manicure', price: 35, category: 'Nail Services' },
  { id: '9', name: 'Pedicure', price: 55, category: 'Nail Services' },
  { id: '10', name: 'Gel Manicure', price: 50, category: 'Nail Services' },
  { id: '11', name: 'Facial Treatment', price: 95, category: 'Spa Services' },
  { id: '12', name: 'Makeup Application', price: 65, category: 'Makeup' },
];

const recentClients = [
  { id: '1', name: 'Sarah Mitchell' },
  { id: '2', name: 'Jessica Lee' },
  { id: '3', name: 'Rachel Chen' },
  { id: '4', name: 'Maria Rodriguez' },
  { id: '5', name: 'Emily Watson' },
];

export function POSCheckout() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false); // NEW: Modal for adding services on mobile
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'card' | 'cash' | 'gcash' | 'maya' | 'qrph' | null>(null);
  const [serviceOrderId, setServiceOrderId] = useState<string | null>(null);
  const [clientName, setClientName] = useState<string | null>(null);
  const [staffName, setStaffName] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const branchScope = useBranchScope();

  // Get enabled payment methods from settings
  const enabledPaymentMethods = getEnabledPaymentMethods();

  const filteredServices = availableServices.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (service: typeof availableServices[0]) => {
    const existingItem = cart.find(item => item.id === service.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === service.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...service, quantity: 1 }]);
    }
  };

  const removeFromCart = (serviceId: string) => {
    setCart(cart.filter(item => item.id !== serviceId));
  };

  const updateQuantity = (serviceId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === serviceId) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length > 0) {
      setShowPaymentModal(true);
    }
  };

  const handlePaymentComplete = (method: 'card' | 'cash' | 'gcash' | 'maya' | 'qrph') => {
    setSelectedPaymentMethod(method);
    setShowPaymentModal(false);
    setCart([]);
    setSelectedClient(null);
    // Show success message
    setShowSuccessModal(true);
  };

  // Pre-fill cart from Work Queue if service order data is provided
  useEffect(() => {
    const serviceOrder = location.state?.serviceOrder;
    if (serviceOrder) {
      console.log('Service Order received:', serviceOrder);
      
      // Set the order metadata
      setServiceOrderId(serviceOrder.id);
      setClientName(serviceOrder.client);
      setStaffName(serviceOrder.staff);
      
      // Map services to cart items
      const cartItems: CartItem[] = serviceOrder.services.map((serviceName: string) => {
        // Find the service in availableServices
        const matchedService = availableServices.find(s => s.name === serviceName);
        if (matchedService) {
          return {
            id: matchedService.id,
            name: matchedService.name,
            price: matchedService.price,
            quantity: 1,
          };
        }
        // If service not found in available services, create a generic one
        return {
          id: `custom-${Math.random()}`,
          name: serviceName,
          price: 0, // Price will need to be calculated from serviceOrder.subtotal
          quantity: 1,
        };
      });
      
      setCart(cartItems);
      
      // Clear the navigation state to prevent re-populating on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Get user role to check if staff (staff always have branch access)
  const userRole = localStorage.getItem('userRole');

  // Check if branch selection is required (skip check for staff)
  if (branchScope.isAllBranches && userRole !== 'staff') {
    return (
      <DashboardLayout>
        <BranchRequiredMessage 
          featureName="Point of Sale (POS)" 
          description="POS requires a specific branch to be selected for transaction processing and inventory management."
        />
      </DashboardLayout>
    );
  }

  // Use StaffLayout for staff, DashboardLayout for others
  const Layout = userRole === 'staff' ? StaffLayout : DashboardLayout;

  return (
    <Layout>
      {/* MOBILE VIEW: Cart is primary, services in modal */}
      <div className="md:hidden h-screen flex flex-col bg-gray-50">
        {/* Mobile Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl font-semibold text-gray-900">Point of Sale</h1>
            {serviceOrderId && (
              <button
                onClick={() => navigate('/work-queue')}
                className="text-gray-500 hover:text-gray-700 transition-colors"
                title="Back to Work Queue"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
          </div>
          
          {/* Client Selection */}
          <div className="flex gap-2 flex-wrap">
            {recentClients.slice(0, 3).map(client => (
              <button
                key={client.id}
                onClick={() => setSelectedClient(client.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  selectedClient === client.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {client.name.split(' ')[0]}
              </button>
            ))}
            <button className="px-3 py-1.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200">
              + Walk-in
            </button>
          </div>
        </div>

        {/* Mobile Cart Content */}
        <div className="flex-1 overflow-auto p-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-3">
                <QrCode className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">No Items Added</h3>
              <p className="text-sm text-gray-600 mb-4">Add services to start transaction</p>
              <button
                onClick={() => setShowServiceModal(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Service
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map(item => (
                <div key={item.id} className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-600">₱{item.price} each</div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 active:scale-95"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 active:scale-95"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="font-semibold text-gray-900">
                      ₱{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Bottom Bar - Totals & Actions */}
        <div className="bg-white border-t border-gray-200 p-4 space-y-3">
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900">₱{subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax (8%)</span>
              <span className="text-gray-900">₱{tax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200">
              <span className="text-gray-900">Total</span>
              <span className="text-gray-900">₱{total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setShowServiceModal(true)}
              className="px-4 py-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5 hidden md:block" />
              Add Service
            </button>
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP VIEW: Side-by-side layout */}
      <div className="hidden md:flex h-screen flex-row">
        {/* Left side - Services */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto bg-gray-50">
          <div className="mb-4 sm:mb-6">
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">Point of Sale</h1>
            
            {/* Search Services */}
            <div className="relative mb-3 sm:mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-lg"
              />
            </div>

            {/* Recent Clients Quick Select */}
            <div className="mb-4 sm:mb-6">
              <div className="text-xs sm:text-sm font-medium text-gray-700 mb-2">Recent Clients</div>
              <div className="flex gap-2 flex-wrap">
                {recentClients.map(client => (
                  <button
                    key={client.id}
                    onClick={() => setSelectedClient(client.id)}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                      selectedClient === client.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {client.name}
                  </button>
                ))}
                <button className="px-2.5 sm:px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium bg-white text-gray-700 border border-gray-300 hover:bg-gray-50">
                  + Walk-in
                </button>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredServices.map(service => (
              <button
                key={service.id}
                onClick={() => addToCart(service)}
                className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 text-left hover:border-blue-500 hover:shadow-sm transition-all active:scale-95"
              >
                <div className="font-medium text-gray-900 mb-1 text-sm sm:text-base">{service.name}</div>
                <div className="text-xs sm:text-sm text-gray-500 mb-2">{service.category}</div>
                <div className="text-base sm:text-lg font-semibold text-gray-900">₱{service.price}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Right side - Cart */}
        <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
          {/* Cart Header */}
          <div className="p-6 border-b border-gray-200">
            {serviceOrderId ? (
              <>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg font-semibold text-gray-900">Service Order Checkout</h2>
                  <button
                    onClick={() => navigate('/work-queue')}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                    title="Back to Work Queue"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="text-gray-600">
                    Order ID: <span className="font-mono font-medium text-gray-900">{serviceOrderId}</span>
                  </div>
                  {clientName && (
                    <div className="text-gray-600">
                      Client: <span className="font-medium text-gray-900">{clientName}</span>
                    </div>
                  )}
                  {staffName && (
                    <div className="text-gray-600">
                      Staff: <span className="font-medium text-gray-900">{staffName}</span>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold text-gray-900">Current Transaction</h2>
                {selectedClient && (
                  <div className="mt-2 text-sm text-gray-600">
                    Client: <span className="font-medium text-gray-900">
                      {recentClients.find(c => c.id === selectedClient)?.name}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-2">
                  <QrCode className="w-12 h-12 mx-auto" />
                </div>
                <p className="text-base text-gray-600">Add services to start transaction</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 text-base">{item.name}</div>
                        <div className="text-sm text-gray-600">₱{item.price} each</div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 active:scale-95"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium text-base">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 active:scale-95"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="font-semibold text-gray-900 text-base">
                        ₱{(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          <div className="border-t border-gray-200 p-6">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">₱{subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (8%)</span>
                <span className="text-gray-900">₱{tax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200">
                <span className="text-gray-900">Total</span>
                <span className="text-gray-900">₱{total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-base font-medium active:scale-95"
              >
                Checkout
              </button>
              <button
                onClick={() => setCart([])}
                disabled={cart.length === 0}
                className="w-full py-2 text-gray-700 hover:text-gray-900 disabled:text-gray-400 disabled:cursor-not-allowed text-sm"
              >
                Clear Transaction
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE: Add Service Modal (Full Screen) */}
      {showServiceModal && (
        <div className="fixed inset-0 bg-white z-50 md:hidden flex flex-col">
          {/* Modal Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-gray-900">Add Services</h2>
              <button
                onClick={() => setShowServiceModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Services Grid */}
          <div className="flex-1 overflow-auto p-4 bg-gray-50">
            <div className="grid grid-cols-2 gap-3">
              {filteredServices.map(service => (
                <button
                  key={service.id}
                  onClick={() => addToCart(service)}
                  className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:border-blue-500 hover:shadow-sm transition-all active:scale-95"
                >
                  <div className="font-medium text-gray-900 mb-1 text-sm">{service.name}</div>
                  <div className="text-xs text-gray-500 mb-2">{service.category}</div>
                  <div className="text-base font-semibold text-gray-900">₱{service.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="bg-white border-t border-gray-200 p-4">
            <button
              onClick={() => setShowServiceModal(false)}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Done ({cart.length} {cart.length === 1 ? 'item' : 'items'})
            </button>
          </div>
        </div>
      )}

      {/* Payment Complete Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Complete Payment</h2>
                <p className="text-sm text-gray-500 mt-1">Select payment method</p>
              </div>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Amount</span>
                  <span className="text-2xl font-bold text-gray-900">₱{total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Traditional Payments */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Traditional Payments</h3>
                <div className="space-y-2">
                  {enabledPaymentMethods.includes('card') && (
                    <button
                      onClick={() => handlePaymentComplete('card')}
                      className="w-full flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      <CreditCard className="w-6 h-6 text-gray-600" />
                      <span className="font-medium text-gray-900">Card Payment</span>
                    </button>
                  )}
                  {enabledPaymentMethods.includes('cash') && (
                    <button
                      onClick={() => handlePaymentComplete('cash')}
                      className="w-full flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      <Banknote className="w-6 h-6 text-gray-600" />
                      <span className="font-medium text-gray-900">Cash Payment</span>
                    </button>
                  )}
                </div>
              </div>

              {/* E-Wallet & QR Payments */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">E-Wallet & QR Payments</h3>
                <div className="space-y-2">
                  {enabledPaymentMethods.includes('gcash') && (
                    <button
                      onClick={() => handlePaymentComplete('gcash')}
                      className="w-full flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">G</div>
                      <span className="font-medium text-gray-900">GCash</span>
                    </button>
                  )}
                  {enabledPaymentMethods.includes('maya') && (
                    <button
                      onClick={() => handlePaymentComplete('maya')}
                      className="w-full flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      <div className="w-6 h-6 bg-green-600 rounded flex items-center justify-center text-white font-bold text-xs">M</div>
                      <span className="font-medium text-gray-900">Maya</span>
                    </button>
                  )}
                  {enabledPaymentMethods.includes('qrph') && (
                    <button
                      onClick={() => handlePaymentComplete('qrph')}
                      className="w-full flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      <QrCode className="w-6 h-6 text-purple-600" />
                      <span className="font-medium text-gray-900">QR PH</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Payment Successful!</h2>
                <p className="text-sm text-gray-500 mt-1">Service order has been completed</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-green-600" />
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Paid</span>
                  <span className="text-lg font-bold text-gray-900">₱{total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                {selectedPaymentMethod && (
                  <div className="flex justify-between items-center text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Payment Method</span>
                    <div className="flex items-center gap-2">
                      {selectedPaymentMethod === 'card' && (
                        <>
                          <CreditCard className="w-4 h-4 text-gray-600" />
                          <span className="font-medium text-gray-900">Card</span>
                        </>
                      )}
                      {selectedPaymentMethod === 'cash' && (
                        <>
                          <Banknote className="w-4 h-4 text-gray-600" />
                          <span className="font-medium text-gray-900">Cash</span>
                        </>
                      )}
                      {selectedPaymentMethod === 'gcash' && (
                        <>
                          <div className="w-4 h-4 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-[8px]">G</div>
                          <span className="font-medium text-gray-900">GCash</span>
                        </>
                      )}
                      {selectedPaymentMethod === 'maya' && (
                        <>
                          <div className="w-4 h-4 bg-green-600 rounded flex items-center justify-center text-white font-bold text-[8px]">M</div>
                          <span className="font-medium text-gray-900">Maya</span>
                        </>
                      )}
                      {selectedPaymentMethod === 'qrph' && (
                        <>
                          <QrCode className="w-4 h-4 text-purple-600" />
                          <span className="font-medium text-gray-900">QR PH</span>
                        </>
                      )}
                    </div>
                  </div>
                )}
                {serviceOrderId && (
                  <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Order ID</span>
                    <span className="font-mono font-medium text-gray-900">{serviceOrderId}</span>
                  </div>
                )}
                {clientName && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Client</span>
                    <span className="font-medium text-gray-900">{clientName}</span>
                  </div>
                )}
                {staffName && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Staff</span>
                    <span className="font-medium text-gray-900">{staffName}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 p-6 border-t border-gray-200">
              {serviceOrderId ? (
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    setServiceOrderId(null);
                    setClientName(null);
                    setStaffName(null);
                    navigate('/work-queue');
                  }}
                  className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Back to Work Queue
                </button>
              ) : (
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  New Transaction
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}