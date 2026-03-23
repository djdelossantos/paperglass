import { DashboardLayout } from './dashboard-layout';
import { CreditCard, TrendingUp, Calendar, Check, ArrowUpRight, Download, Zap } from 'lucide-react';

const currentPlan = {
  name: 'Professional',
  price: 149,
  billingCycle: 'monthly',
  nextBillingDate: 'March 15, 2026',
  features: [
    'Up to 10 staff members',
    'Unlimited appointments',
    'Advanced analytics',
    'Inventory management',
    'Client loyalty program',
    'Email & SMS notifications',
    'Priority support',
  ],
};

const plans = [
  {
    name: 'Starter',
    price: 49,
    description: 'Perfect for solo stylists or small salons',
    features: [
      'Up to 3 staff members',
      'Unlimited appointments',
      'Basic analytics',
      'Client management',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    price: 149,
    description: 'Ideal for growing salons',
    features: [
      'Up to 10 staff members',
      'Unlimited appointments',
      'Advanced analytics',
      'Inventory management',
      'Client loyalty program',
      'Email & SMS notifications',
      'Priority support',
    ],
    popular: true,
    current: true,
  },
  {
    name: 'Enterprise',
    price: 299,
    description: 'For multi-location salon chains',
    features: [
      'Unlimited staff members',
      'Unlimited appointments',
      'Custom analytics & reports',
      'Multi-location management',
      'Advanced inventory',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
    ],
  },
];

const usage = [
  { label: 'Active Staff', current: 7, limit: 10, percentage: 70 },
  { label: 'Appointments This Month', current: 342, limit: null, percentage: 100 },
  { label: 'Storage Used', current: 2.3, limit: 10, percentage: 23, unit: 'GB' },
];

const invoices = [
  { id: 'INV-2026-02', date: 'Feb 15, 2026', amount: 149, status: 'Paid' },
  { id: 'INV-2026-01', date: 'Jan 15, 2026', amount: 149, status: 'Paid' },
  { id: 'INV-2025-12', date: 'Dec 15, 2025', amount: 149, status: 'Paid' },
  { id: 'INV-2025-11', date: 'Nov 15, 2025', amount: 149, status: 'Paid' },
];

export function BillingSettings() {
  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">Billing & Plans</h1>
          <p className="text-gray-600 text-sm">
            Manage your subscription, billing, and payment methods
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {/* Current Plan */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg p-4 sm:p-6 text-white">
            <div className="flex flex-col sm:flex-row items-start sm:items-start sm:justify-between gap-4 mb-4 sm:mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5" />
                  <span className="text-sm font-medium opacity-90">Current Plan</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">{currentPlan.name}</h2>
                <p className="text-base sm:text-lg mt-1 opacity-90">
                  ${currentPlan.price}/{currentPlan.billingCycle}
                </p>
              </div>
              <button className="w-full sm:w-auto px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 active:scale-95 transition-all text-sm">
                Manage Plan
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="bg-white bg-opacity-10 backdrop-blur rounded-lg p-3 sm:p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-75" />
                  <span className="text-xs sm:text-sm opacity-75">Next Billing</span>
                </div>
                <p className="font-semibold text-sm sm:text-base">{currentPlan.nextBillingDate}</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur rounded-lg p-3 sm:p-4">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-75" />
                  <span className="text-xs sm:text-sm opacity-75">Monthly Cost</span>
                </div>
                <p className="font-semibold text-sm sm:text-base">${currentPlan.price}.00</p>
              </div>
            </div>

            <div className="border-t border-white border-opacity-20 pt-4">
              <p className="text-sm font-medium mb-2 opacity-90">Plan Features:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentPlan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs sm:text-sm">
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Usage Stats */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Usage Overview</h3>
            <div className="space-y-4">
              {usage.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                    <span className="text-xs sm:text-sm text-gray-600">
                      {item.current}{item.unit || ''} 
                      {item.limit && ` / ${item.limit}${item.unit || ''}`}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        item.percentage > 80 ? 'bg-red-500' : item.percentage > 50 ? 'bg-amber-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Plans */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Available Plans</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative border-2 rounded-lg p-4 sm:p-6 ${
                    plan.current
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  } transition-all`}
                >
                  {plan.popular && !plan.current && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-semibold rounded-full">
                        POPULAR
                      </span>
                    </div>
                  )}
                  {plan.current && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                        CURRENT PLAN
                      </span>
                    </div>
                  )}

                  <div className="mb-4">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900">{plan.name}</h4>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">{plan.description}</p>
                  </div>

                  <div className="mb-4 sm:mb-6">
                    <span className="text-3xl sm:text-4xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-sm sm:text-base text-gray-600">/month</span>
                  </div>

                  <ul className="space-y-2 mb-4 sm:mb-6">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs sm:text-sm">
                        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    disabled={plan.current}
                    className={`w-full py-2 rounded-lg font-medium text-sm transition-all ${
                      plan.current
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
                    }`}
                  >
                    {plan.current ? 'Current Plan' : 'Upgrade'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">Payment Method</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Update
              </button>
            </div>
            <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-10 h-7 sm:w-12 sm:h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm sm:text-base">Visa ending in 4242</p>
                <p className="text-xs sm:text-sm text-gray-600">Expires 12/2027</p>
              </div>
            </div>
          </div>

          {/* Billing History */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">Billing History</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                <span className="hidden sm:inline">View All</span>
                <span className="sm:hidden">All</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile: Card Layout */}
            <div className="md:hidden space-y-3">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{invoice.id}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{invoice.date}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      <Check className="w-3 h-3" />
                      {invoice.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                    <p className="font-semibold text-gray-900">${invoice.amount}.00</p>
                    <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop: Table Layout */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Invoice</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{invoice.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{invoice.date}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">${invoice.amount}.00</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          <Check className="w-3 h-3" />
                          {invoice.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}