import { ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, Package, Settings, LogOut, Building2, DollarSign, Scissors, ChevronDown, ChevronRight, CreditCard, Shield, Bell, Palette, Check, Menu, X, User, CalendarClock, Clock, Gift, Heart, Receipt, Wallet } from 'lucide-react';
import { BranchSelector } from './branch-selector';
import { useBranch } from '../contexts/branch-context';
import paperGlassMark from '../../assets/paper-glass-mark.svg';

interface DashboardLayoutProps {
  children: ReactNode;
  userRole?: 'admin' | 'staff';
}

const adminNavigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, scope: 'both' }, // Available in both modes
  { name: 'Work Queue', href: '/work-queue', icon: Receipt, scope: 'branch' }, // Only when branch selected
  { name: 'POS', href: '/pos', icon: DollarSign, scope: 'branch' }, // Only when branch selected
  { name: 'Appointments', href: '/appointments', icon: Calendar, scope: 'branch' }, // Only when branch selected
  { name: 'Clients', href: '/clients', icon: Heart, scope: 'both' },
  { name: 'Inventory', href: '/inventory', icon: Package, scope: 'both' },
];

const staffManagementSubmenu = [
  { name: 'Staff', href: '/staff', icon: Users, scope: 'both' },
  { name: 'Staff Schedule', href: '/staff-schedule', icon: CalendarClock, scope: 'both' },
  { name: 'Attendance', href: '/staff/attendance', icon: Clock, scope: 'both' },
];

const serviceCatalogSubmenu = [
  { name: 'Services', href: '/services', icon: Scissors, scope: 'both' },
  { name: 'Promotions', href: '/promotions', icon: Gift, scope: 'both' },
];

const staffNavigation = [
  { name: 'Time Clock', href: '/staff/clock', icon: Clock },
  { name: 'My Schedule', href: '/staff-dashboard', icon: Calendar },
  { name: 'POS', href: '/pos', icon: DollarSign },
  { name: 'Appointments', href: '/appointments', icon: Calendar },
  { name: 'Work Queue', href: '/work-queue', icon: Receipt },
  { name: 'Clients', href: '/clients', icon: Heart },
];

const adminSettingsSubmenu = [
  { name: 'User Management', href: '/settings/users', icon: Users },
  { name: 'Billing & Plans', href: '/settings/billing', icon: Receipt },
  { name: 'Payment Methods', href: '/settings/payment-methods', icon: CreditCard },
  { name: 'Salon Profile', href: '/settings/profile', icon: Building2 },
  { name: 'Notifications', href: '/settings/notifications', icon: Bell },
  { name: 'Security', href: '/settings/security', icon: Shield },
  { name: 'Appearance', href: '/settings/appearance', icon: Palette },
];

const staffSettingsSubmenu = [
  { name: 'My Profile', href: '/settings/profile', icon: User },
  { name: 'Notifications', href: '/settings/notifications', icon: Bell },
];

export function DashboardLayout({ children, userRole }: DashboardLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAllBranches, currentBranch } = useBranch();
  const [settingsOpen, setSettingsOpen] = useState(location.pathname.startsWith('/settings'));
  const [staffManagementOpen, setStaffManagementOpen] = useState(
    location.pathname.startsWith('/staff') || location.pathname.startsWith('/staff-schedule')
  );
  const [serviceCatalogOpen, setServiceCatalogOpen] = useState(
    location.pathname.startsWith('/services') || location.pathname.startsWith('/promotions')
  );
  
  // Get initial collapsed state from localStorage
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    // Auto-collapse on mobile (< 1024px)
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      return true;
    }
    return saved === 'true';
  });

  // Check if device is mobile/touch
  const isTouchDevice = () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  };

  // Get salon branding from localStorage (simulating settings)
  const salonBranding = {
    logo: localStorage.getItem('salonLogo') || null,
    name: localStorage.getItem('salonName') || 'Paper/Glass Salon',
    primaryColor: localStorage.getItem('salonPrimaryColor') || '#2563eb',
  };

  // Get user role from prop or localStorage
  const effectiveUserRole = userRole || (localStorage.getItem('userRole') as 'admin' | 'staff' | 'manager') || 'admin';

  const isSettingsActive = location.pathname.startsWith('/settings');
  
  // Select navigation and settings based on role
  // Managers use admin navigation (they need all operational features)
  const navigation = effectiveUserRole === 'staff' ? staffNavigation : adminNavigation;
  const settingsSubmenu = effectiveUserRole === 'staff' ? staffSettingsSubmenu : adminSettingsSubmenu;

  // Filter navigation based on branch selection
  const filteredNavigation = navigation.filter((item: any) => {
    // Staff navigation items don't have scope property - always show them
    if (effectiveUserRole === 'staff') return true;
    
    // For admin/manager navigation with scope
    if (item.scope === 'both') return true; // Always show
    if (item.scope === 'branch' && !isAllBranches) return true; // Show only when branch selected
    return false; // Hide when All Branches selected
  });

  const handleSignOut = () => {
    // Clear all user data from localStorage
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('assignedBranch');
    localStorage.removeItem('selectedBranch');
    navigate('/');
  };

  const toggleSidebar = () => {
    const newState = !sidebarCollapsed;
    setSidebarCollapsed(newState);
    // Save to localStorage
    localStorage.setItem('sidebarCollapsed', String(newState));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div 
        className={`bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 h-screen transition-all duration-300 z-50 ${
          sidebarCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        {/* Static Salon Branding */}
        <div className="border-b border-gray-200 flex-shrink-0">
          {!sidebarCollapsed ? (
            <div className="h-16 flex items-center px-6">
              <div className="flex items-center gap-2 min-w-0">
                {salonBranding.logo ? (
                  <img 
                    src={salonBranding.logo} 
                    alt={`${salonBranding.name} logo`}
                    className="w-8 h-8 object-contain flex-shrink-0"
                  />
                ) : (
                  <img
                    src={paperGlassMark}
                    alt="Paper/Glass logo"
                    className="w-8 h-8 rounded-xl object-contain flex-shrink-0"
                  />
                )}
                <div className="text-left min-w-0">
                  <div className="font-semibold text-gray-900 truncate text-sm">
                    {salonBranding.name}
                  </div>
                  <div className="text-xs text-gray-500">Salon Management</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-16 flex items-center justify-center">
              {salonBranding.logo ? (
                <img 
                  src={salonBranding.logo} 
                  alt={`${salonBranding.name} logo`}
                  className="w-8 h-8 object-contain"
                  title={salonBranding.name}
                />
              ) : (
                <img
                  src={paperGlassMark}
                  alt="Paper/Glass logo"
                  className="w-8 h-8 rounded-xl object-contain"
                  title={salonBranding.name}
                />
              )}
            </div>
          )}
        </div>

        {/* Navigation - Scrollable */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {filteredNavigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                title={sidebarCollapsed ? item.name : undefined}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${sidebarCollapsed ? 'justify-center' : ''}`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && item.name}
              </Link>
            );
          })}

          {/* Staff Management Submenu - Only for admin/manager */}
          {effectiveUserRole !== 'staff' && (
            <div className="relative">
              <button
                onClick={() => {
                  // On mobile/touch devices, expand sidebar temporarily when clicking submenu
                  if (sidebarCollapsed && isTouchDevice()) {
                    setSidebarCollapsed(false);
                  }
                  setStaffManagementOpen(!staffManagementOpen);
                }}
                onMouseEnter={(e) => {
                  if (sidebarCollapsed && !isTouchDevice()) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const submenu = document.querySelector('.staff-management-submenu') as HTMLElement;
                    if (submenu) {
                      submenu.style.top = `${rect.top}px`;
                      submenu.style.display = 'block';
                    }
                  }
                }}
                onMouseLeave={(e) => {
                  if (sidebarCollapsed && !isTouchDevice()) {
                    setTimeout(() => {
                      const submenu = document.querySelector('.staff-management-submenu') as HTMLElement;
                      if (submenu && !submenu.matches(':hover')) {
                        submenu.style.display = 'none';
                      }
                    }, 100);
                  }
                }}
                title={sidebarCollapsed ? 'Staff Management' : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  location.pathname.startsWith('/staff') || location.pathname.startsWith('/staff-schedule')
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}
              >
                <div className={`flex items-center gap-3 ${sidebarCollapsed ? '' : 'flex-1'}`}>
                  <Users className="w-5 h-5 flex-shrink-0" />
                  {!sidebarCollapsed && 'Staff Management'}
                </div>
                {!sidebarCollapsed && (
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${staffManagementOpen ? 'rotate-90' : ''}`}
                  />
                )}
              </button>
              
              {/* Expanded submenu */}
              {staffManagementOpen && !sidebarCollapsed && (
                <div className="ml-8 mt-1 space-y-1">
                  {staffManagementSubmenu.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
              
              {/* Collapsed popover submenu */}
              {sidebarCollapsed && (
                <div
                  className="staff-management-submenu fixed left-16 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[200px] z-50 hidden"
                  style={{ display: 'none' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'block';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                  }}
                >
                  <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase">Staff Management</div>
                  {staffManagementSubmenu.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Service Catalog Submenu - Only for admin/manager */}
          {effectiveUserRole !== 'staff' && (
            <div className="relative">
              <button
                onClick={() => setServiceCatalogOpen(!serviceCatalogOpen)}
                onMouseEnter={(e) => {
                  if (sidebarCollapsed) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const submenu = document.querySelector('.service-catalog-submenu') as HTMLElement;
                    if (submenu) {
                      submenu.style.top = `${rect.top}px`;
                      submenu.style.display = 'block';
                    }
                  }
                }}
                onMouseLeave={(e) => {
                  if (sidebarCollapsed) {
                    setTimeout(() => {
                      const submenu = document.querySelector('.service-catalog-submenu') as HTMLElement;
                      if (submenu && !submenu.matches(':hover')) {
                        submenu.style.display = 'none';
                      }
                    }, 100);
                  }
                }}
                title={sidebarCollapsed ? 'Service Catalog' : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  location.pathname.startsWith('/services') || location.pathname.startsWith('/promotions')
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}
              >
                <div className={`flex items-center gap-3 ${sidebarCollapsed ? '' : 'flex-1'}`}>
                  <Scissors className="w-5 h-5 flex-shrink-0" />
                  {!sidebarCollapsed && 'Service Catalog'}
                </div>
                {!sidebarCollapsed && (
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${serviceCatalogOpen ? 'rotate-90' : ''}`}
                  />
                )}
              </button>
              
              {/* Expanded submenu */}
              {serviceCatalogOpen && !sidebarCollapsed && (
                <div className="ml-8 mt-1 space-y-1">
                  {serviceCatalogSubmenu.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
              
              {/* Collapsed popover submenu */}
              {sidebarCollapsed && (
                <div
                  className="service-catalog-submenu fixed left-16 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[200px] z-50 hidden"
                  style={{ display: 'none' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'block';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                  }}
                >
                  <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase">Service Catalog</div>
                  {serviceCatalogSubmenu.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Settings Submenu */}
          {effectiveUserRole !== 'staff' ? (
            <div className="relative">
              <button
                onClick={() => setSettingsOpen(!settingsOpen)}
                onMouseEnter={(e) => {
                  if (sidebarCollapsed) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const submenu = document.querySelector('.settings-submenu') as HTMLElement;
                    if (submenu) {
                      submenu.style.top = `${rect.top}px`;
                      submenu.style.display = 'block';
                    }
                  }
                }}
                onMouseLeave={(e) => {
                  if (sidebarCollapsed) {
                    setTimeout(() => {
                      const submenu = document.querySelector('.settings-submenu') as HTMLElement;
                      if (submenu && !submenu.matches(':hover')) {
                        submenu.style.display = 'none';
                      }
                    }, 100);
                  }
                }}
                title={sidebarCollapsed ? 'Settings' : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isSettingsActive
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}
              >
                <div className={`flex items-center gap-3 ${sidebarCollapsed ? '' : 'flex-1'}`}>
                  <Settings className="w-5 h-5 flex-shrink-0" />
                  {!sidebarCollapsed && 'Settings'}
                </div>
                {!sidebarCollapsed && (
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${settingsOpen ? 'rotate-90' : ''}`}
                  />
                )}
              </button>
              
              {/* Expanded submenu */}
              {settingsOpen && !sidebarCollapsed && (
                <div className="ml-8 mt-1 space-y-1">
                  {adminSettingsSubmenu.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
              
              {/* Collapsed popover submenu */}
              {sidebarCollapsed && (
                <div
                  className="settings-submenu fixed left-16 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[200px] z-[100] hidden"
                  style={{ display: 'none' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'block';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                  }}
                >
                  <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase">Settings</div>
                  {adminSettingsSubmenu.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            // Staff settings
            <div className="relative">
              <button
                onClick={() => setSettingsOpen(!settingsOpen)}
                onMouseEnter={(e) => {
                  if (sidebarCollapsed) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const submenu = document.querySelector('.staff-settings-submenu') as HTMLElement;
                    if (submenu) {
                      submenu.style.top = `${rect.top}px`;
                      submenu.style.display = 'block';
                    }
                  }
                }}
                onMouseLeave={(e) => {
                  if (sidebarCollapsed) {
                    setTimeout(() => {
                      const submenu = document.querySelector('.staff-settings-submenu') as HTMLElement;
                      if (submenu && !submenu.matches(':hover')) {
                        submenu.style.display = 'none';
                      }
                    }, 100);
                  }
                }}
                title={sidebarCollapsed ? 'Settings' : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isSettingsActive
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}
              >
                <div className={`flex items-center gap-3 ${sidebarCollapsed ? '' : 'flex-1'}`}>
                  <Settings className="w-5 h-5 flex-shrink-0" />
                  {!sidebarCollapsed && 'Settings'}
                </div>
                {!sidebarCollapsed && (
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${settingsOpen ? 'rotate-90' : ''}`}
                  />
                )}
              </button>
              
              {/* Expanded submenu */}
              {settingsOpen && !sidebarCollapsed && (
                <div className="ml-8 mt-1 space-y-1">
                  {staffSettingsSubmenu.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
              
              {/* Collapsed popover submenu */}
              {sidebarCollapsed && (
                <div
                  className="staff-settings-submenu fixed left-16 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[200px] z-[100] hidden"
                  style={{ display: 'none' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'block';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                  }}
                >
                  <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase">Settings</div>
                  {staffSettingsSubmenu.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Info message when in Executive Mode */}
          {isAllBranches && !sidebarCollapsed && effectiveUserRole !== 'staff' && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-700 leading-relaxed">
                💡 <strong>Tip:</strong> Select a specific branch to access operational features like POS, Appointments, and Work Queue.
              </p>
            </div>
          )}
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-gray-200 flex-shrink-0">
          {!sidebarCollapsed ? (
            <>
              <div className="flex items-center gap-3 px-3 py-2 mb-2">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-gray-600">
                    {(localStorage.getItem('userName') || 'User').split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {localStorage.getItem('userName') || 'User'}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {effectiveUserRole === 'manager' ? 'Manager' : effectiveUserRole === 'staff' ? 'Staff' : 'Owner'}
                  </p>
                </div>
              </div>
              <button 
                onClick={handleSignOut}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-gray-600">
                  {(localStorage.getItem('userName') || 'User').split(' ').map(n => n[0]).join('').slice(0, 2)}
                </span>
              </div>
              <button 
                onClick={handleSignOut}
                title="Sign out"
                className="p-2 text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Collapse Toggle Button */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-6 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors z-10"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4 text-gray-600" />
          ) : (
            <Menu className="w-3 h-3 text-gray-600" />
          )}
        </button>
      </div>

      {/* Main content */}
      <div 
        className={`flex-1 transition-all duration-300 overflow-hidden ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        }`}
      >
        {/* Branch Selector Header - Only for Owner */}
        {effectiveUserRole === 'owner' && (
          <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1">
              <div className="min-w-0 flex-shrink">
                <BranchSelector />
              </div>
              {isAllBranches ? (
                <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-blue-50 border border-blue-200 rounded-lg flex-shrink-0">
                  <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
                  <span className="text-xs font-medium text-blue-700 whitespace-nowrap">
                    Executive<span className="hidden sm:inline"> Mode</span>
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-green-50 border border-green-200 rounded-lg flex-shrink-0">
                  <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"></div>
                  <span className="text-xs font-medium text-green-700 whitespace-nowrap">
                    Operational<span className="hidden sm:inline"> Mode</span>
                  </span>
                </div>
              )}
            </div>
            {!isAllBranches && currentBranch && (
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                <span className="font-medium">Manager:</span>
                <span className="truncate">{currentBranch.manager}</span>
              </div>
            )}
          </div>
        )}

        <div className="h-screen overflow-y-auto overflow-x-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
