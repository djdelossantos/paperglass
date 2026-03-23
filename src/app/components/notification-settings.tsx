import { DashboardLayout } from './dashboard-layout';
import { useState } from 'react';
import { Bell, Mail, MessageSquare, Smartphone, Calendar, DollarSign, Users, Package, Clock, Moon, Save, X } from 'lucide-react';

interface NotificationChannel {
  id: string;
  name: string;
  description: string;
  icon: any;
  email: boolean;
  sms: boolean;
  push: boolean;
}

export function NotificationSettings() {
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Quiet Hours
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(true);
  const [quietHoursStart, setQuietHoursStart] = useState('22:00');
  const [quietHoursEnd, setQuietHoursEnd] = useState('08:00');

  // Notification Channels
  const [channels, setChannels] = useState<NotificationChannel[]>([
    {
      id: 'appointments',
      name: 'Appointments',
      description: 'New bookings, cancellations, and reminders',
      icon: Calendar,
      email: true,
      sms: true,
      push: true,
    },
    {
      id: 'payments',
      name: 'Payments & Revenue',
      description: 'Payment confirmations, refunds, and daily revenue reports',
      icon: DollarSign,
      email: true,
      sms: false,
      push: true,
    },
    {
      id: 'staff',
      name: 'Staff & Team',
      description: 'Clock-ins, schedule changes, and staff requests',
      icon: Users,
      email: true,
      sms: false,
      push: true,
    },
    {
      id: 'inventory',
      name: 'Inventory Alerts',
      description: 'Low stock warnings and inventory updates',
      icon: Package,
      email: true,
      sms: false,
      push: false,
    },
    {
      id: 'clients',
      name: 'Client Activity',
      description: 'New client registrations and profile updates',
      icon: Users,
      email: true,
      sms: false,
      push: false,
    },
  ]);

  // Digest Settings
  const [dailyDigest, setDailyDigest] = useState(true);
  const [dailyDigestTime, setDailyDigestTime] = useState('08:00');
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [monthlyReport, setMonthlyReport] = useState(true);

  // Marketing & Updates
  const [productUpdates, setProductUpdates] = useState(true);
  const [tipsAndTricks, setTipsAndTricks] = useState(true);
  const [promotionalEmails, setPromotionalEmails] = useState(false);

  const updateChannel = (id: string, field: 'email' | 'sms' | 'push', value: boolean) => {
    setChannels(channels.map(channel => 
      channel.id === id ? { ...channel, [field]: value } : channel
    ));
  };

  const handleSave = () => {
    setIsSaving(true);
    
    // Simulate save operation
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">Notification Settings</h1>
          <p className="text-gray-600 text-sm">
            Manage how and when you receive notifications about your salon operations.
          </p>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="mb-4 sm:mb-6 bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 flex items-start sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Save className="w-4 h-4 text-green-600" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-green-900 text-sm sm:text-base">Notification preferences saved!</p>
                <p className="text-xs sm:text-sm text-green-700">Your changes have been applied successfully.</p>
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
          {/* Notification Channels */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900">Notification Channels</h2>
                  <p className="text-xs sm:text-sm text-gray-600">Choose how you want to be notified</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {/* Channel Headers - Desktop Only */}
              <div className="hidden md:grid grid-cols-12 gap-4 pb-3 mb-4 border-b border-gray-200">
                <div className="col-span-5">
                  <span className="text-xs font-semibold text-gray-600 uppercase">Event Type</span>
                </div>
                <div className="col-span-7">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <span className="text-xs font-semibold text-gray-600 uppercase">Email</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <MessageSquare className="w-4 h-4 text-gray-500" />
                      <span className="text-xs font-semibold text-gray-600 uppercase">SMS</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Smartphone className="w-4 h-4 text-gray-500" />
                      <span className="text-xs font-semibold text-gray-600 uppercase">Push</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Channel Rows */}
              <div className="space-y-3">
                {channels.map((channel) => (
                  <div
                    key={channel.id}
                    className="p-3 sm:p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                  >
                    {/* Channel Info */}
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <channel.icon className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base">{channel.name}</h3>
                        <p className="text-xs sm:text-sm text-gray-600 mt-0.5">{channel.description}</p>
                      </div>
                    </div>

                    {/* Toggles */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-4 pl-0 md:pl-11">
                      {/* Email Toggle */}
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                        <label className="md:hidden text-xs font-medium text-gray-600 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          <span className="hidden sm:inline">Email</span>
                        </label>
                        <button
                          onClick={() => updateChannel(channel.id, 'email', !channel.email)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            channel.email ? 'bg-blue-600' : 'bg-gray-200'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              channel.email ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>

                      {/* SMS Toggle */}
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                        <label className="md:hidden text-xs font-medium text-gray-600 flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          <span className="hidden sm:inline">SMS</span>
                        </label>
                        <button
                          onClick={() => updateChannel(channel.id, 'sms', !channel.sms)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            channel.sms ? 'bg-blue-600' : 'bg-gray-200'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              channel.sms ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Push Toggle */}
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                        <label className="md:hidden text-xs font-medium text-gray-600 flex items-center gap-1">
                          <Smartphone className="w-3 h-3" />
                          <span className="hidden sm:inline">Push</span>
                        </label>
                        <button
                          onClick={() => updateChannel(channel.id, 'push', !channel.push)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            channel.push ? 'bg-blue-600' : 'bg-gray-200'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              channel.push ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* SMS Notice */}
              <div className="mt-4 p-3 sm:p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex gap-2 sm:gap-3">
                  <MessageSquare className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-yellow-900">SMS Notifications</p>
                    <p className="text-xs sm:text-sm text-yellow-700 mt-1">
                      Standard SMS rates may apply. SMS notifications are sent for critical events only to minimize costs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Hours */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <Moon className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900">Quiet Hours</h2>
                  <p className="text-xs sm:text-sm text-gray-600">Pause non-urgent notifications</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 text-sm sm:text-base">Enable Quiet Hours</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                    Critical alerts will still come through
                  </p>
                </div>
                <button
                  onClick={() => setQuietHoursEnabled(!quietHoursEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                    quietHoursEnabled ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      quietHoursEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {quietHoursEnabled && (
                <div className="pl-3 sm:pl-4 border-l-4 border-purple-200 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-gray-400" />
                        <input
                          type="time"
                          value={quietHoursStart}
                          onChange={(e) => setQuietHoursStart(e.target.value)}
                          className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-gray-400" />
                        <input
                          type="time"
                          value={quietHoursEnd}
                          onChange={(e) => setQuietHoursEnd(e.target.value)}
                          className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Notifications will be paused from {quietHoursStart} to {quietHoursEnd}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Digest & Reports */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900">Email Digests & Reports</h2>
                  <p className="text-xs sm:text-sm text-gray-600">Receive summarized updates via email</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              {/* Daily Digest */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base">Daily Digest</h3>
                    {dailyDigest && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Active</span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Summary of appointments, revenue, and important events
                  </p>
                  {dailyDigest && (
                    <div className="mt-3">
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Delivery Time
                      </label>
                      <input
                        type="time"
                        value={dailyDigestTime}
                        onChange={(e) => setDailyDigestTime(e.target.value)}
                        className="w-full sm:w-32 px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setDailyDigest(!dailyDigest)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                    dailyDigest ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      dailyDigest ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="border-t border-gray-200 pt-4"></div>

              {/* Weekly Report */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base">Weekly Report</h3>
                    {weeklyReport && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Active</span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Weekly performance overview sent every Monday morning
                  </p>
                </div>
                <button
                  onClick={() => setWeeklyReport(!weeklyReport)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                    weeklyReport ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      weeklyReport ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="border-t border-gray-200 pt-4"></div>

              {/* Monthly Report */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base">Monthly Report</h3>
                    {monthlyReport && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Active</span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Comprehensive monthly business insights and analytics
                  </p>
                </div>
                <button
                  onClick={() => setMonthlyReport(!monthlyReport)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                    monthlyReport ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      monthlyReport ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Marketing & Updates */}
          <div className="bg-white rounded-lg sm:rounded-xl border border-gray-200 shadow-sm">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900">Marketing & Updates</h2>
                  <p className="text-xs sm:text-sm text-gray-600">New features and salon tips</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              {/* Product Updates */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 mb-1 text-sm sm:text-base">Product Updates</h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    New features, improvements, and important platform announcements
                  </p>
                </div>
                <button
                  onClick={() => setProductUpdates(!productUpdates)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                    productUpdates ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      productUpdates ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="border-t border-gray-200 pt-4"></div>

              {/* Tips & Tricks */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 mb-1 text-sm sm:text-base">Tips & Best Practices</h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Helpful guides on managing your salon more effectively
                  </p>
                </div>
                <button
                  onClick={() => setTipsAndTricks(!tipsAndTricks)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                    tipsAndTricks ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      tipsAndTricks ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="border-t border-gray-200 pt-4"></div>

              {/* Promotional Emails */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 mb-1 text-sm sm:text-base">Promotional Emails</h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Special offers, discounts, and partner promotions
                  </p>
                </div>
                <button
                  onClick={() => setPromotionalEmails(!promotionalEmails)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                    promotionalEmails ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      promotionalEmails ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-end gap-3 sm:gap-4 pt-2 sm:pt-4">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed active:scale-95 transition-all flex items-center justify-center gap-2 font-medium text-sm"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Preferences
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}