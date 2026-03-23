import { X, DollarSign, User, Scissors, CreditCard } from 'lucide-react';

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
  notes?: string[];
}

interface CompleteServiceModalProps {
  order: ServiceOrder;
  onClose: () => void;
  onConfirm: () => void;
}

export function CompleteServiceModal({ order, onClose, onConfirm }: CompleteServiceModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Complete Service</h2>
            <p className="text-sm text-gray-500 mt-1">Proceed to checkout</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-mono text-gray-500">{order.id}</span>
            </div>

            <div className="flex items-start gap-2">
              <User className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">Client</div>
                <div className="font-medium text-gray-900">
                  {order.client || 'Walk-in Customer'}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Scissors className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">Services</div>
                <div className="font-medium text-gray-900">
                  {order.services.join(', ')}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <User className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">Staff</div>
                <div className="font-medium text-gray-900">{order.staff}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">₱{order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Tax</span>
                <span className="text-gray-900">₱{order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-base">
                <span className="text-gray-900">Total</span>
                <span className="text-gray-900">₱{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Info Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-2">
            <CreditCard className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              You'll be taken to the POS system to process the payment for this service.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="sm:hidden">Checkout</span>
            <span className="hidden sm:inline">Proceed to Checkout</span>
          </button>
        </div>
      </div>
    </div>
  );
}