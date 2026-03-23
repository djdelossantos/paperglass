import { DashboardLayout } from './dashboard-layout';
import { useState } from 'react';
import { Search, Filter, Download, CreditCard, Banknote, Receipt } from 'lucide-react';

interface Transaction {
  id: string;
  date: string;
  time: string;
  client: string | null;
  services: string[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: 'card' | 'cash';
  staff: string;
  status: 'completed' | 'refunded';
}

const mockTransactions: Transaction[] = [
  {
    id: 'TXN-1001',
    date: '2026-02-05',
    time: '14:30',
    client: 'Sarah Mitchell',
    services: ['Women\'s Haircut', 'Deep Conditioning'],
    subtotal: 120,
    tax: 9.6,
    total: 129.6,
    paymentMethod: 'card',
    staff: 'Amanda',
    status: 'completed',
  },
  {
    id: 'TXN-1000',
    date: '2026-02-05',
    time: '13:15',
    client: 'Walk-in Customer',
    services: ['Men\'s Haircut'],
    subtotal: 45,
    tax: 3.6,
    total: 48.6,
    paymentMethod: 'cash',
    staff: 'Amanda',
    status: 'completed',
  },
  {
    id: 'TXN-0999',
    date: '2026-02-05',
    time: '11:00',
    client: 'Jessica Lee',
    services: ['Full Color', 'Women\'s Haircut'],
    subtotal: 210,
    tax: 16.8,
    total: 226.8,
    paymentMethod: 'card',
    staff: 'Amanda',
    status: 'completed',
  },
  {
    id: 'TXN-0998',
    date: '2026-02-05',
    time: '10:00',
    client: 'Rachel Chen',
    services: ['Gel Manicure'],
    subtotal: 50,
    tax: 4.0,
    total: 54.0,
    paymentMethod: 'card',
    staff: 'Maria',
    status: 'completed',
  },
  {
    id: 'TXN-0997',
    date: '2026-02-04',
    time: '16:45',
    client: 'Emily Watson',
    services: ['Balayage', 'Deep Conditioning'],
    subtotal: 230,
    tax: 18.4,
    total: 248.4,
    paymentMethod: 'card',
    staff: 'Amanda',
    status: 'completed',
  },
  {
    id: 'TXN-0996',
    date: '2026-02-04',
    time: '15:20',
    client: 'Walk-in Customer',
    services: ['Manicure', 'Pedicure'],
    subtotal: 90,
    tax: 7.2,
    total: 97.2,
    paymentMethod: 'cash',
    staff: 'Maria',
    status: 'completed',
  },
  {
    id: 'TXN-0995',
    date: '2026-02-04',
    time: '14:00',
    client: 'Lisa Thompson',
    services: ['Highlights', 'Women\'s Haircut'],
    subtotal: 240,
    tax: 19.2,
    total: 259.2,
    paymentMethod: 'card',
    staff: 'Amanda',
    status: 'completed',
  },
  {
    id: 'TXN-0994',
    date: '2026-02-04',
    time: '12:30',
    client: 'Maria Rodriguez',
    services: ['Facial Treatment'],
    subtotal: 95,
    tax: 7.6,
    total: 102.6,
    paymentMethod: 'card',
    staff: 'Sarah',
    status: 'completed',
  },
  {
    id: 'TXN-0993',
    date: '2026-02-04',
    time: '11:00',
    client: 'Nicole Brown',
    services: ['Women\'s Haircut', 'Makeup Application'],
    subtotal: 140,
    tax: 11.2,
    total: 151.2,
    paymentMethod: 'card',
    staff: 'Amanda',
    status: 'completed',
  },
  {
    id: 'TXN-0992',
    date: '2026-02-04',
    time: '09:30',
    client: 'Walk-in Customer',
    services: ['Men\'s Haircut'],
    subtotal: 45,
    tax: 3.6,
    total: 48.6,
    paymentMethod: 'cash',
    staff: 'Amanda',
    status: 'completed',
  },
];

export function TransactionHistory() {
  const [transactions] = useState<Transaction[]>(mockTransactions);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = 
      txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.client?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      txn.staff.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDate = 
      dateFilter === 'all' ||
      (dateFilter === 'today' && txn.date === '2026-02-05') ||
      (dateFilter === 'yesterday' && txn.date === '2026-02-04');

    return matchesSearch && matchesDate;
  });

  const stats = {
    total: filteredTransactions.reduce((sum, txn) => sum + txn.total, 0),
    count: filteredTransactions.length,
    avgTransaction: filteredTransactions.length > 0 
      ? filteredTransactions.reduce((sum, txn) => sum + txn.total, 0) / filteredTransactions.length 
      : 0,
    cardPayments: filteredTransactions.filter(txn => txn.paymentMethod === 'card').length,
    cashPayments: filteredTransactions.filter(txn => txn.paymentMethod === 'cash').length,
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-semibold text-gray-900">Transaction History</h1>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Download className="w-4 h-4 inline mr-2" />
              Export
            </button>
          </div>
          <p className="text-sm text-gray-600">{filteredTransactions.length} transactions</p>
        </div>

        {/* Filters & Search */}
        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by transaction ID, client, service, or staff..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setDateFilter('all')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                dateFilter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setDateFilter('today')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                dateFilter === 'today'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setDateFilter('yesterday')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                dateFilter === 'yesterday'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Yesterday
            </button>
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <Filter className="w-4 h-4 inline mr-2" />
            More Filters
          </button>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-5 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
            <div className="text-2xl font-semibold text-gray-900">₱{stats.total.toFixed(2)}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Transactions</div>
            <div className="text-2xl font-semibold text-gray-900">{stats.count}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Avg. Transaction</div>
            <div className="text-2xl font-semibold text-gray-900">₱{stats.avgTransaction.toFixed(2)}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Card Payments</div>
            <div className="text-2xl font-semibold text-gray-900">{stats.cardPayments}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Cash Payments</div>
            <div className="text-2xl font-semibold text-gray-900">{stats.cashPayments}</div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaction ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date & Time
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
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Receipt className="w-4 h-4 text-gray-400" />
                        <span className="font-medium text-gray-900">{txn.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{new Date(txn.date).toLocaleDateString()}</div>
                      <div className="text-sm text-gray-500">{txn.time}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{txn.client || 'Walk-in'}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {txn.services.join(', ')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{txn.staff}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {txn.paymentMethod === 'card' ? (
                          <CreditCard className="w-4 h-4 text-gray-400" />
                        ) : (
                          <Banknote className="w-4 h-4 text-gray-400" />
                        )}
                        <span className="text-sm text-gray-900 capitalize">{txn.paymentMethod}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-semibold text-gray-900">₱{txn.total.toFixed(2)}</div>
                      <div className="text-xs text-gray-500">Tax: ₱{txn.tax.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          txn.status === 'completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {txn.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        View Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}