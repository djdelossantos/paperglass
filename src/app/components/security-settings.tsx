import { DashboardLayout } from './dashboard-layout';
import { useState } from 'react';
import { Shield, Lock, Key, Smartphone, Globe, Eye, EyeOff, Copy, Check, X, Save, AlertTriangle, Monitor, Trash2, Plus, RefreshCw } from 'lucide-react';

interface ActiveSession {
  id: string;
  device: string;
  location: string;
  ip: string;
  lastActive: string;
  isCurrent: boolean;
}

interface LoginHistory {
  id: string;
  timestamp: string;
  device: string;
  location: string;
  ip: string;
  status: 'success' | 'failed';
}

interface ApiKey {
  id: string;
  name: string;
  key: string;
  created: string;
  lastUsed: string;
  permissions: string[];
}

export function SecuritySettings() {
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Password Change
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // 2FA
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showTwoFactorSetup, setShowTwoFactorSetup] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [qrCodeGenerated, setQrCodeGenerated] = useState(false);

  // Active Sessions
  const [activeSessions, setActiveSessions] = useState<ActiveSession[]>([
    {
      id: '1',
      device: 'Chrome on Windows',
      location: 'Makati City, Metro Manila',
      ip: '192.168.1.100',
      lastActive: '2 minutes ago',
      isCurrent: true,
    },
    {
      id: '2',
      device: 'Safari on iPhone',
      location: 'Quezon City, Metro Manila',
      ip: '192.168.1.105',
      lastActive: '1 hour ago',
      isCurrent: false,
    },
    {
      id: '3',
      device: 'Chrome on MacBook',
      location: 'Manila, Metro Manila',
      ip: '192.168.1.110',
      lastActive: '3 hours ago',
      isCurrent: false,
    },
  ]);

  // Login History
  const [loginHistory] = useState<LoginHistory[]>([
    {
      id: '1',
      timestamp: '2026-02-13 14:30:25',
      device: 'Chrome on Windows',
      location: 'Makati City, Metro Manila',
      ip: '192.168.1.100',
      status: 'success',
    },
    {
      id: '2',
      timestamp: '2026-02-13 08:15:10',
      device: 'Safari on iPhone',
      location: 'Quezon City, Metro Manila',
      ip: '192.168.1.105',
      status: 'success',
    },
    {
      id: '3',
      timestamp: '2026-02-12 23:45:30',
      device: 'Unknown Device',
      location: 'Pasig City, Metro Manila',
      ip: '192.168.1.200',
      status: 'failed',
    },
    {
      id: '4',
      timestamp: '2026-02-12 18:20:15',
      device: 'Chrome on MacBook',
      location: 'Manila, Metro Manila',
      ip: '192.168.1.110',
      status: 'success',
    },
    {
      id: '5',
      timestamp: '2026-02-12 09:00:00',
      device: 'Chrome on Windows',
      location: 'Makati City, Metro Manila',
      ip: '192.168.1.100',
      status: 'success',
    },
  ]);

  // API Keys
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([
    {
      id: '1',
      name: 'Mobile App Integration',
      key: 'sk_live_51H***************************',
      created: '2026-01-15',
      lastUsed: '2 hours ago',
      permissions: ['read:appointments', 'write:appointments', 'read:clients'],
    },
    {
      id: '2',
      name: 'Booking Widget',
      key: 'sk_live_52J***************************',
      created: '2026-02-01',
      lastUsed: '5 minutes ago',
      permissions: ['read:services', 'write:appointments'],
    },
  ]);
  const [showCreateApiKey, setShowCreateApiKey] = useState(false);
  const [newApiKeyName, setNewApiKeyName] = useState('');

  const handlePasswordChange = () => {
    setPasswordError('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('All fields are required');
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  const handleEnable2FA = () => {
    setShowTwoFactorSetup(true);
    setQrCodeGenerated(true);
  };

  const handleVerify2FA = () => {
    if (twoFactorCode.length === 6) {
      setTwoFactorEnabled(true);
      setShowTwoFactorSetup(false);
      setTwoFactorCode('');
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleDisable2FA = () => {
    setTwoFactorEnabled(false);
    setQrCodeGenerated(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleRevokeSession = (sessionId: string) => {
    setActiveSessions(activeSessions.filter(s => s.id !== sessionId));
  };

  const handleRevokeAllSessions = () => {
    setActiveSessions(activeSessions.filter(s => s.isCurrent));
  };

  const handleCreateApiKey = () => {
    if (newApiKeyName.trim()) {
      const newKey: ApiKey = {
        id: String(apiKeys.length + 1),
        name: newApiKeyName,
        key: `sk_live_${Math.random().toString(36).substring(2, 15)}***************************`,
        created: new Date().toISOString().split('T')[0],
        lastUsed: 'Never',
        permissions: ['read:appointments', 'read:clients'],
      };
      setApiKeys([...apiKeys, newKey]);
      setNewApiKeyName('');
      setShowCreateApiKey(false);
    }
  };

  const handleRevokeApiKey = (keyId: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== keyId));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">Security Settings</h1>
          <p className="text-gray-600 text-sm">
            Manage your account security, passwords, and authentication methods.
          </p>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="mb-4 sm:mb-6 bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 flex items-start sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-green-600" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-green-900 text-sm sm:text-base">Security settings updated!</p>
                <p className="text-xs sm:text-sm text-green-700">Your changes have been saved successfully.</p>
              </div>
            </div>
            <button
              onClick={() => setSaveSuccess(false)}
              className="text-green-600 hover:text-green-700 flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="space-y-4 sm:space-y-6">
          {/* Change Password */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900">Change Password</h2>
                  <p className="text-xs sm:text-sm text-gray-600">Update your password regularly</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              {passwordError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-red-700">{passwordError}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Password *
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 pr-10 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 sm:w-5 h-4 sm:h-5" /> : <Eye className="w-4 sm:w-5 h-4 sm:h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  New Password *
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 pr-10 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter new password (min. 8 characters)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showNewPassword ? <EyeOff className="w-4 sm:w-5 h-4 sm:h-5" /> : <Eye className="w-4 sm:w-5 h-4 sm:h-5" />}
                  </button>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Use at least 8 characters with a mix of letters, numbers, and symbols
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm New Password *
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 pr-10 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 sm:w-5 h-4 sm:h-5" /> : <Eye className="w-4 sm:w-5 h-4 sm:h-5" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handlePasswordChange}
                  disabled={isSaving}
                  className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed active:scale-95 transition-all flex items-center justify-center gap-2 font-medium text-sm"
                >
                  {isSaving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Update Password
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Two-Factor Authentication */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex items-start sm:items-center gap-3 flex-wrap">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900">Two-Factor Authentication (2FA)</h2>
                  <p className="text-xs sm:text-sm text-gray-600">Add an extra layer of security</p>
                </div>
                {twoFactorEnabled && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs sm:text-sm font-medium rounded-full">
                    Enabled
                  </span>
                )}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {!twoFactorEnabled && !showTwoFactorSetup && (
                <div>
                  <p className="text-gray-700 mb-4 text-sm">
                    Two-factor authentication adds an additional layer of security to your account by requiring more than just a password to sign in.
                  </p>
                  <button
                    onClick={handleEnable2FA}
                    className="w-full sm:w-auto px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 font-medium text-sm"
                  >
                    <Shield className="w-4 h-4" />
                    Enable 2FA
                  </button>
                </div>
              )}

              {showTwoFactorSetup && (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
                    <h3 className="font-medium text-blue-900 mb-2 text-sm">Setup Instructions:</h3>
                    <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-blue-800">
                      <li>Download an authenticator app (Google Authenticator, Authy, etc.)</li>
                      <li>Scan the QR code below with your authenticator app</li>
                      <li>Enter the 6-digit code from your app to verify</li>
                    </ol>
                  </div>

                  {/* Mock QR Code */}
                  <div className="flex justify-center py-4 sm:py-6">
                    <div className="w-40 h-40 sm:w-48 sm:h-48 bg-gray-100 border-2 border-gray-300 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <Key className="w-10 sm:w-12 h-10 sm:h-12 mx-auto mb-2" />
                        <p className="text-xs sm:text-sm">QR Code</p>
                        <p className="text-xs">Scan with authenticator app</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Enter 6-Digit Code
                    </label>
                    <input
                      type="text"
                      value={twoFactorCode}
                      onChange={(e) => setTwoFactorCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-xl sm:text-2xl tracking-widest"
                      placeholder="000000"
                      maxLength={6}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <button
                      onClick={handleVerify2FA}
                      disabled={twoFactorCode.length !== 6}
                      className="flex-1 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors font-medium text-sm"
                    >
                      Verify & Enable
                    </button>
                    <button
                      onClick={() => {
                        setShowTwoFactorSetup(false);
                        setTwoFactorCode('');
                      }}
                      className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {twoFactorEnabled && !showTwoFactorSetup && (
                <div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 mb-4">
                    <div className="flex items-start gap-2">
                      <Check className="w-4 sm:w-5 h-4 sm:h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm font-medium text-green-900">
                        Two-factor authentication is currently enabled on your account
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleDisable2FA}
                    className="w-full sm:w-auto px-6 py-2.5 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-medium text-sm"
                  >
                    Disable 2FA
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Active Sessions */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                    <Monitor className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold text-gray-900">Active Sessions</h2>
                    <p className="text-xs sm:text-sm text-gray-600">Manage your logged-in devices</p>
                  </div>
                </div>
                {activeSessions.length > 1 && (
                  <button
                    onClick={handleRevokeAllSessions}
                    className="text-xs sm:text-sm text-red-600 hover:text-red-700 font-medium self-start sm:self-auto"
                  >
                    Sign out all other devices
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="space-y-3">
                {activeSessions.map((session) => (
                  <div
                    key={session.id}
                    className={`p-3 sm:p-4 border rounded-lg ${
                      session.isCurrent ? 'border-blue-300 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="font-medium text-gray-900 text-sm sm:text-base">{session.device}</h3>
                          {session.isCurrent && (
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="space-y-0.5 text-xs sm:text-sm text-gray-600">
                          <p className="flex items-center gap-2">
                            <Globe className="w-3 sm:w-4 h-3 sm:h-4" />
                            {session.location}
                          </p>
                          <p>IP: {session.ip}</p>
                          <p className="text-xs text-gray-500">Last active: {session.lastActive}</p>
                        </div>
                      </div>
                      {!session.isCurrent && (
                        <button
                          onClick={() => handleRevokeSession(session.id)}
                          className="self-start px-3 py-1.5 text-xs sm:text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium flex items-center gap-1"
                        >
                          <Trash2 className="w-3 sm:w-4 h-3 sm:h-4" />
                          Revoke
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Login History */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                  <Key className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900">Login History</h2>
                  <p className="text-xs sm:text-sm text-gray-600">Recent login activity</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {/* Mobile Card View */}
              <div className="md:hidden space-y-3">
                {loginHistory.map((log) => (
                  <div key={log.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs text-gray-500">{log.timestamp}</span>
                      {log.status === 'success' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <Check className="w-3 h-3 mr-1" />
                          Success
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          <X className="w-3 h-3 mr-1" />
                          Failed
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-gray-900 mb-1">{log.device}</p>
                    <div className="text-xs text-gray-600">
                      <p>{log.location}</p>
                      <p className="text-gray-500">IP: {log.ip}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase pb-3">Timestamp</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase pb-3">Device</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase pb-3">Location</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {loginHistory.map((log) => (
                      <tr key={log.id} className="hover:bg-gray-50">
                        <td className="py-3 text-sm text-gray-900">{log.timestamp}</td>
                        <td className="py-3 text-sm text-gray-600">{log.device}</td>
                        <td className="py-3 text-sm text-gray-600">
                          <div>{log.location}</div>
                          <div className="text-xs text-gray-500">{log.ip}</div>
                        </td>
                        <td className="py-3">
                          {log.status === 'success' ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              <Check className="w-3 h-3 mr-1" />
                              Success
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                              <X className="w-3 h-3 mr-1" />
                              Failed
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* API Keys */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-50 rounded-lg flex items-center justify-center">
                    <Key className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold text-gray-900">API Keys</h2>
                    <p className="text-xs sm:text-sm text-gray-600">Manage API keys for integrations</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowCreateApiKey(true)}
                  className="self-start sm:self-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Create API Key
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {showCreateApiKey && (
                <div className="mb-4 p-3 sm:p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-3 text-sm sm:text-base">Create New API Key</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Key Name
                      </label>
                      <input
                        type="text"
                        value={newApiKeyName}
                        onChange={(e) => setNewApiKeyName(e.target.value)}
                        className="w-full px-3 sm:px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., Production API, Testing Environment"
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        onClick={handleCreateApiKey}
                        disabled={!newApiKeyName.trim()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors text-sm font-medium"
                      >
                        Generate Key
                      </button>
                      <button
                        onClick={() => {
                          setShowCreateApiKey(false);
                          setNewApiKeyName('');
                        }}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {apiKeys.map((apiKey) => (
                  <div key={apiKey.id} className="p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 mb-1 text-sm sm:text-base">{apiKey.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <code className="text-xs sm:text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded font-mono break-all">
                            {apiKey.key}
                          </code>
                          <button
                            onClick={() => copyToClipboard(apiKey.key)}
                            className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                            title="Copy to clipboard"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:gap-4 text-xs text-gray-500 gap-0.5">
                          <span>Created: {apiKey.created}</span>
                          <span>Last used: {apiKey.lastUsed}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRevokeApiKey(apiKey.id)}
                        className="self-start px-3 py-1.5 text-xs sm:text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium flex items-center gap-1"
                      >
                        <Trash2 className="w-3 sm:w-4 h-3 sm:h-4" />
                        Revoke
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {apiKey.permissions.map((permission) => (
                        <span
                          key={permission}
                          className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded"
                        >
                          {permission}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {apiKeys.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Key className="w-10 sm:w-12 h-10 sm:h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-xs sm:text-sm">No API keys yet</p>
                  <p className="text-xs mt-1">Create your first API key to get started</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}