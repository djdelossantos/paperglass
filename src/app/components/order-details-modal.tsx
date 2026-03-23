import { X, Plus, Trash2, Edit2, Save, MessageSquare, ChevronDown } from 'lucide-react';
import { useState } from 'react';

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
  paymentMethod?: 'card' | 'cash';
  staff: string;
  status: 'in-progress' | 'completed' | 'cancelled';
}

interface ServiceItem {
  name: string;
  price: number;
}

interface Note {
  id: string;
  text: string;
  author: string;
  timestamp: string;
}

interface OrderDetailsModalProps {
  order: ServiceOrder;
  isEditMode: boolean;
  onClose: () => void;
  onEditToggle: () => void;
}

// Mock available services
const availableServices: ServiceItem[] = [
  { name: 'Hair Coloring', price: 120 },
  { name: 'Deep Conditioning', price: 60 },
  { name: 'Men\'s Haircut', price: 45 },
  { name: 'Women\'s Haircut', price: 80 },
  { name: 'Balayage', price: 180 },
  { name: 'Blowout', price: 50 },
  { name: 'Highlights', price: 165 },
  { name: 'Gel Manicure', price: 50 },
  { name: 'Pedicure', price: 45 },
];

// Mock staff members
const availableStaff = ['Amanda', 'Maria', 'Sarah', 'Jessica'];

// Mock clients from database
const availableClients = [
  'Sarah Mitchell',
  'Emily Watson',
  'Rachel Chen',
  'Jessica Lee',
  'Lisa Brown',
  'Michael Taylor',
  'Walk-in Customer',
];

// Mock notes
const mockNotes: Note[] = [
  {
    id: '1',
    text: 'Client requested a slightly lighter shade than usual',
    author: 'Amanda',
    timestamp: '2026-02-12 10:15 AM',
  },
  {
    id: '2',
    text: 'Using new organic hair color products per client preference',
    author: 'Amanda',
    timestamp: '2026-02-12 10:30 AM',
  },
];

export function OrderDetailsModal({ order, isEditMode, onClose, onEditToggle }: OrderDetailsModalProps) {
  const [editedOrder, setEditedOrder] = useState(order);
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>(
    order.services.map(s => availableServices.find(as => as.name === s) || { name: s, price: 0 })
  );
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [newNote, setNewNote] = useState('');
  const [isStaffDropdownOpen, setIsStaffDropdownOpen] = useState(false);
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);

  // Calculate pricing
  const subtotal = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const discountAmount = (subtotal * discount) / 100;
  const afterDiscount = subtotal - discountAmount;
  const tax = afterDiscount * 0.08; // 8% tax
  const total = afterDiscount + tax;

  const handleAddService = (service: ServiceItem) => {
    setSelectedServices([...selectedServices, service]);
  };

  const handleRemoveService = (index: number) => {
    setSelectedServices(selectedServices.filter((_, i) => i !== index));
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      const note: Note = {
        id: Date.now().toString(),
        text: newNote,
        author: 'Admin', // Would be current user
        timestamp: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
      };
      setNotes([...notes, note]);
      setNewNote('');
    }
  };

  const handleSave = () => {
    // Save changes logic here
    console.log('Saving changes:', {
      ...editedOrder,
      services: selectedServices.map(s => s.name),
      subtotal: afterDiscount,
      tax,
      total,
      discount,
    });
    onEditToggle();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="relative bg-white rounded-t-xl sm:rounded-xl shadow-2xl w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 sm:px-6 sm:py-4 z-10">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg sm:text-2xl font-bold">Order Details</h2>
                  <p className="text-xs sm:text-sm text-blue-100 mt-1">
                    {order.id} • {order.date} at {order.startTime}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* Desktop Edit Button */}
                  {!isEditMode ? (
                    <button
                      onClick={onEditToggle}
                      className="hidden sm:flex px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Order
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleSave}
                        className="hidden sm:flex px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium text-sm items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        Save Changes
                      </button>
                      <button
                        onClick={onEditToggle}
                        className="hidden sm:block px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors font-medium text-sm"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(95vh-65px)] sm:max-h-[calc(90vh-80px)] pb-20 sm:pb-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Client & Staff Information */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                      Client & Staff
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Client Name</div>
                        <div className="text-sm font-medium text-gray-900">
                          {order.client || 'Walk-in Customer'}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Assigned Staff</div>
                        {isEditMode ? (
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => setIsStaffDropdownOpen(!isStaffDropdownOpen)}
                              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md text-sm text-left bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                              {editedOrder.staff}
                              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            </button>
                            
                            {isStaffDropdownOpen && (
                              <>
                                <div 
                                  className="fixed inset-0 z-10" 
                                  onClick={() => setIsStaffDropdownOpen(false)}
                                />
                                <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                                  {availableStaff.map(staff => (
                                    <button
                                      key={staff}
                                      type="button"
                                      onClick={() => {
                                        setEditedOrder({ ...editedOrder, staff });
                                        setIsStaffDropdownOpen(false);
                                      }}
                                      className={`w-full px-3 py-2 text-left text-sm hover:bg-blue-50 ${
                                        editedOrder.staff === staff ? 'bg-blue-100 font-medium' : ''
                                      }`}
                                    >
                                      {staff}
                                    </button>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        ) : (
                          <div className="text-sm font-medium text-gray-900">{order.staff}</div>
                        )}
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Status</div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          order.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'completed' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {order.status === 'in-progress' ? 'In Progress' :
                           order.status === 'completed' ? 'Completed' : 'Cancelled'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                        Services
                      </h3>
                      {isEditMode && (
                        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                          Add Service
                        </button>
                      )}
                    </div>
                    <div className="space-y-2">
                      {selectedServices.map((service, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">{service.name}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-sm font-semibold text-gray-900">₱{service.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                            {isEditMode && (
                              <button
                                onClick={() => handleRemoveService(index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                      {isEditMode && (
                        <div className="pt-2">
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => setIsServiceDropdownOpen(!isServiceDropdownOpen)}
                              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md text-sm text-left bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-600"
                            >
                              + Select service to add
                              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            </button>
                            
                            {isServiceDropdownOpen && (
                              <>
                                <div 
                                  className="fixed inset-0 z-10" 
                                  onClick={() => setIsServiceDropdownOpen(false)}
                                />
                                <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                                  {availableServices.map(service => (
                                    <button
                                      key={service.name}
                                      type="button"
                                      onClick={() => {
                                        handleAddService(service);
                                        setIsServiceDropdownOpen(false);
                                      }}
                                      className="w-full px-3 py-2 text-left text-sm hover:bg-blue-50 flex justify-between items-center"
                                    >
                                      <span className="text-gray-900">{service.name}</span>
                                      <span className="text-gray-600">₱{service.price}</span>
                                    </button>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Discount */}
                  {isEditMode && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                        Special Discount
                      </h3>
                      <div className="flex items-center gap-3">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={discount}
                          onChange={(e) => setDiscount(Number(e.target.value))}
                          className="w-24 px-3 py-2 border border-gray-300 rounded-md text-sm"
                        />
                        <span className="text-sm text-gray-600">% discount</span>
                        {discount > 0 && (
                          <span className="ml-auto text-sm font-semibold text-yellow-700">
                            -₱{discountAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Price Breakdown */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
                      Price Breakdown
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium text-gray-900">₱{subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Discount ({discount}%)</span>
                          <span className="font-medium text-yellow-700">-₱{discountAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Tax (8%)</span>
                        <span className="font-medium text-gray-900">₱{tax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className="border-t border-gray-300 my-2"></div>
                      <div className="flex justify-between text-lg">
                        <span className="font-semibold text-gray-900">Total</span>
                        <span className="font-bold text-blue-600">₱{total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Order Notes
                    </h3>
                    
                    {/* Add Note */}
                    <div className="mb-4">
                      <textarea
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        placeholder="Add a note about this order..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none"
                        rows={3}
                      />
                      <button
                        onClick={handleAddNote}
                        disabled={!newNote.trim()}
                        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm font-medium"
                      >
                        Add Note
                      </button>
                    </div>

                    {/* Notes List */}
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {notes.length === 0 ? (
                        <p className="text-sm text-gray-500 italic">No notes yet</p>
                      ) : (
                        notes.map(note => (
                          <div key={note.id} className="bg-white rounded-lg p-3 border border-gray-200">
                            <p className="text-sm text-gray-900 mb-2">{note.text}</p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span className="font-medium">{note.author}</span>
                              <span>•</span>
                              <span>{note.timestamp}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Floating Action Button */}
            <div className="sm:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-lg z-20">
              {!isEditMode ? (
                <button
                  onClick={onEditToggle}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors font-semibold text-base flex items-center justify-center gap-2 shadow-md"
                >
                  <Edit2 className="w-5 h-5" />
                  Edit Order
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={onEditToggle}
                    className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 active:bg-gray-400 transition-colors font-semibold text-base"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex-1 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 active:bg-green-700 transition-colors font-semibold text-base flex items-center justify-center gap-2 shadow-md"
                  >
                    <Save className="w-5 h-5" />
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}