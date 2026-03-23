import { DashboardLayout } from './dashboard-layout';
import { useState, useEffect } from 'react';
import { CreditCard, Banknote, QrCode, Save, AlertCircle } from 'lucide-react';

export interface PaymentMethodConfig {
  id: 'card' | 'cash' | 'gcash' | 'maya' | 'qrph';
  name: string;
  icon: React.ReactNode;
  enabled: boolean;
  description: string;
}

const defaultPaymentMethods: PaymentMethodConfig[] = [
  {
    id: 'card',
    name: 'Card Payment',
    icon: <CreditCard className="w-5 h-5" />,
    enabled: true,
    description: 'Accept credit and debit card payments',
  },
  {
    id: 'cash',
    name: 'Cash Payment',
    icon: <Banknote className="w-5 h-5" />,
    enabled: true,
    description: 'Accept cash payments at the counter',
  },
  {
    id: 'gcash',
    name: 'GCash',
    icon: <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">G</div>,
    enabled: true,
    description: 'Accept GCash e-wallet payments (requires GCash Business account)',
  },
  {
    id: 'maya',
    name: 'Maya',
    icon: <div className="w-5 h-5 bg-green-600 rounded flex items-center justify-center text-white font-bold text-xs">M</div>,
    enabled: true,
    description: 'Accept Maya e-wallet payments (requires Maya for Merchants)',
  },
  {
    id: 'qrph',
    name: 'QR PH',
    icon: <QrCode className="w-5 h-5 text-purple-600" />,
    enabled: true,
    description: 'Accept InstaPay QR PH payments',
  },
];

const STORAGE_KEY = 'salon_payment_methods';

export function PaymentMethodsSettings() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodConfig[]>(defaultPaymentMethods);
  const [hasChanges, setHasChanges] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load saved settings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const savedMethods = JSON.parse(saved);
        // Merge saved settings with default config to handle new payment methods
        const mergedMethods = defaultPaymentMethods.map(method => {
          const savedMethod = savedMethods.find((m: PaymentMethodConfig) => m.id === method.id);
          return savedMethod ? { ...method, enabled: savedMethod.enabled } : method;
        });
        setPaymentMethods(mergedMethods);
      } catch (error) {
        console.error('Error loading payment methods:', error);
      }
    }
  }, []);

  const handleToggle = (id: string) => {
    setPaymentMethods(methods =>
      methods.map(method =>
        method.id === id ? { ...method, enabled: !method.enabled } : method
      )
    );
    setHasChanges(true);
    setSaveSuccess(false);
  };

  const handleSave = () => {
    // Check if at least one payment method is enabled
    const enabledCount = paymentMethods.filter(m => m.enabled).length;
    if (enabledCount === 0) {
      alert('At least one payment method must be enabled');
      return;
    }

    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(paymentMethods));
    setHasChanges(false);
    setSaveSuccess(true);

    // Hide success message after 3 seconds
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  const enabledCount = paymentMethods.filter(m => m.enabled).length;
  const disabledCount = paymentMethods.length - enabledCount;

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">Payment Methods</h1>
          <p className="text-gray-600 text-[14px]">
            Configure which payment methods are available at your salon's point of sale.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-6">
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-0">Total Methods</div>
                <div className="text-2xl font-semibold text-gray-900">{paymentMethods.length}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-0">Enabled</div>
                <div className="text-2xl font-semibold text-gray-900">{enabledCount}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-0">Disabled</div>
                <div className="text-2xl font-semibold text-gray-900">{disabledCount}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-blue-900 mb-1">About Payment Methods</h3>
            <p className="text-sm text-blue-800">
              Only enabled payment methods will appear in the POS checkout screen. Staff will only see payment options that you've activated below.
            </p>
          </div>
        </div>

        {/* Payment Methods List */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
            <h2 className="text-base font-semibold text-gray-900">Available Payment Methods</h2>
            <p className="text-sm text-gray-600 mt-1">Toggle payment methods on or off for your salon</p>
          </div>

          <div className="divide-y divide-gray-200">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="text-gray-600">
                    {method.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-900 mb-0.5">{method.name}</h3>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>

                {/* Toggle Switch */}
                <button
                  onClick={() => handleToggle(method.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    method.enabled ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                  role="switch"
                  aria-checked={method.enabled}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      method.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-6 flex items-center justify-between">
          <div>
            {saveSuccess && (
              <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Save className="w-3 h-3" />
                </div>
                Changes saved successfully!
              </div>
            )}
            {hasChanges && !saveSuccess && (
              <div className="text-sm text-amber-600 font-medium">
                You have unsaved changes
              </div>
            )}
          </div>

          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>

        {/* Warning for disabled methods */}
        {enabledCount === 1 && (
          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-amber-900 mb-1">Warning</h3>
              <p className="text-sm text-amber-800">
                You have only one payment method enabled. Consider enabling at least two payment methods to provide flexibility for your clients.
              </p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// Helper function to get enabled payment methods
export function getEnabledPaymentMethods(): ('card' | 'cash' | 'gcash' | 'maya' | 'qrph')[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const methods: PaymentMethodConfig[] = JSON.parse(saved);
      return methods.filter(m => m.enabled).map(m => m.id);
    } catch (error) {
      console.error('Error loading payment methods:', error);
    }
  }
  // Return all methods as enabled by default
  return ['card', 'cash', 'gcash', 'maya', 'qrph'];
}