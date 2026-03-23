import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from './auth-layout';
import { Building2, Users, UserCheck, Heart } from 'lucide-react';

// Test user accounts for prototype
const TEST_ACCOUNTS = [
  {
    email: 'owner@salon.com',
    password: 'owner123',
    role: 'owner',
    name: 'John Doe',
    assignedBranch: null, // Can access all branches
  },
  {
    email: 'manager@salon.com',
    password: 'manager123',
    role: 'manager',
    name: 'Maria Santos',
    assignedBranch: 'branch-1', // Locked to Main Branch - Makati
  },
  {
    email: 'staff@salon.com',
    password: 'staff123',
    role: 'staff',
    name: 'Ana Reyes',
    assignedBranch: 'branch-1',
  },
  {
    email: 'client@salon.com',
    password: 'client123',
    role: 'client',
    name: 'Sarah Mitchell',
    assignedBranch: null,
  },
];

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Find matching account
    const account = TEST_ACCOUNTS.find(
      acc => acc.email === email && acc.password === password
    );

    if (!account) {
      setError('Invalid email or password');
      return;
    }

    // Store user data in localStorage
    localStorage.setItem('userRole', account.role);
    localStorage.setItem('userName', account.name);
    localStorage.setItem('userEmail', account.email);
    
    // Store assigned branch for managers
    if (account.assignedBranch) {
      localStorage.setItem('assignedBranch', account.assignedBranch);
    } else {
      localStorage.removeItem('assignedBranch');
    }

    // Navigate based on role
    if (account.role === 'client') {
      navigate('/client');
    } else if (account.role === 'staff') {
      navigate('/staff/clock'); // Staff goes directly to Time Clock
    } else if (account.role === 'manager') {
      navigate('/dashboard'); // Manager goes to operational dashboard
    } else if (account.role === 'owner') {
      navigate('/dashboard'); // Owner goes to executive dashboard
    }
  };

  const quickLogin = (account: typeof TEST_ACCOUNTS[0]) => {
    setEmail(account.email);
    setPassword(account.password);
  };

  return (
    <AuthLayout 
      title="Sign in to Paper/Glass" 
      subtitle="Salon Integrated System"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Test Accounts Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-xs font-semibold text-blue-900 mb-3">🧪 Test Accounts - Click to auto-fill:</p>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => quickLogin(TEST_ACCOUNTS[0])}
              className="w-full flex items-center gap-3 p-2.5 bg-white rounded-md hover:bg-blue-100 transition-colors text-left border border-blue-200"
            >
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Building2 className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-900">👑 Owner - Full Access</div>
                <div className="text-xs text-gray-600">{TEST_ACCOUNTS[0].email}</div>
                <div className="text-xs text-purple-600 mt-0.5">View all branches • Executive dashboard</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => quickLogin(TEST_ACCOUNTS[1])}
              className="w-full flex items-center gap-3 p-2.5 bg-white rounded-md hover:bg-blue-100 transition-colors text-left border border-blue-200"
            >
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <UserCheck className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-900">👔 Manager - Makati Branch</div>
                <div className="text-xs text-gray-600">{TEST_ACCOUNTS[1].email}</div>
                <div className="text-xs text-blue-600 mt-0.5">🔒 Locked to Makati • Operational mode</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => quickLogin(TEST_ACCOUNTS[2])}
              className="w-full flex items-center gap-3 p-2.5 bg-white rounded-md hover:bg-blue-100 transition-colors text-left border border-blue-200"
            >
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-900">👤 Staff - Employee View</div>
                <div className="text-xs text-gray-600">{TEST_ACCOUNTS[2].email}</div>
                <div className="text-xs text-green-600 mt-0.5">Schedule • Time clock • Limited access</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => quickLogin(TEST_ACCOUNTS[3])}
              className="w-full flex items-center gap-3 p-2.5 bg-white rounded-md hover:bg-blue-100 transition-colors text-left border border-blue-200"
            >
              <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Heart className="w-4 h-4 text-pink-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-900">💝 Client - Customer Portal</div>
                <div className="text-xs text-gray-600">{TEST_ACCOUNTS[3].email}</div>
                <div className="text-xs text-pink-600 mt-0.5">Book • Appointments • Profile (Mobile-first)</div>
              </div>
            </button>
          </div>
          <p className="text-xs text-blue-700 mt-3 text-center">All passwords follow pattern: <code className="bg-blue-100 px-1.5 py-0.5 rounded font-mono">role123</code></p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="owner@salon.com"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="••••••••"
            required
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2 rounded" />
            <span className="text-sm text-gray-600">Remember me</span>
          </label>
          <Link to="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          Sign in
        </button>
      </form>
    </AuthLayout>
  );
}