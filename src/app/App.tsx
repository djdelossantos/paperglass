import { SalonProfileSettings } from './components/salon-profile-settings';
import { NotificationSettings } from './components/notification-settings';
import { SecuritySettings } from './components/security-settings';
import { UserManagement } from './components/user-management';
import { BillingSettings } from './components/billing-settings';
import { AppearanceSettings } from './components/appearance-settings';
import { PaymentMethodsSettings } from './components/payment-methods-settings';
import { PromotionsManagement } from './components/promotions-management';
import { StaffList } from './components/staff-list';
import { StaffProfile } from './components/staff-profile';
import { StaffSchedule } from './components/staff-schedule';
import { StaffAvailability } from './components/staff-availability';
import { StaffClock } from './components/staff-clock';
import { AttendanceLog } from './components/attendance-log';
import { Login } from './components/login';
import { ForgotPassword } from './components/forgot-password';
import { SelectSalon } from './components/select-salon';
import { Dashboard } from './components/dashboard';
import { ClientFollowUp } from './components/client-follow-up';
import { ClientList } from './components/client-list';
import { ClientProfile } from './components/client-profile';
import { ServicesManagement } from './components/services-management';
import { POSCheckout } from './components/pos-checkout';
import { TransactionHistory } from './components/transaction-history';
import { WorkQueue } from './components/work-queue';
import { AppointmentCalendar } from './components/appointment-calendar';
import { CreateAppointment } from './components/create-appointment';
import { StaffDashboard } from './components/staff-dashboard';
import { InventoryList } from './components/inventory-list';
import { ProductDetail } from './components/product-detail';
import { ClientDashboard } from './components/client-dashboard';
import { ClientBookAppointment } from './components/client-book-appointment';
import { ClientAppointments } from './components/client-appointments';
import { ClientProfilePortal } from './components/client-profile-portal';
import { BranchProvider } from './contexts/branch-context';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <BranchProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/select-salon" element={<SelectSalon />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/staff-dashboard" element={<StaffDashboard />} />
          <Route path="/client-follow-up" element={<ClientFollowUp />} />
          <Route path="/clients" element={<ClientList />} />
          <Route path="/clients/:id" element={<ClientProfile />} />
          <Route path="/services" element={<ServicesManagement />} />
          <Route path="/promotions" element={<PromotionsManagement />} />
          <Route path="/pos" element={<POSCheckout />} />
          <Route path="/transactions" element={<TransactionHistory />} />
          <Route path="/work-queue" element={<WorkQueue />} />
          <Route path="/appointments" element={<AppointmentCalendar />} />
          <Route path="/appointments/new" element={<CreateAppointment />} />
          <Route path="/inventory" element={<InventoryList />} />
          <Route path="/inventory/:id" element={<ProductDetail />} />
          <Route path="/client" element={<ClientDashboard />} />
          <Route path="/client/book" element={<ClientBookAppointment />} />
          <Route path="/client/appointments" element={<ClientAppointments />} />
          <Route path="/client/profile" element={<ClientProfilePortal />} />
          <Route path="/settings/users" element={<UserManagement />} />
          <Route path="/settings/billing" element={<BillingSettings />} />
          <Route path="/settings/appearance" element={<AppearanceSettings />} />
          <Route path="/settings/payment-methods" element={<PaymentMethodsSettings />} />
          <Route path="/settings/promotions" element={<PromotionsManagement />} />
          <Route path="/settings/profile" element={<SalonProfileSettings />} />
          <Route path="/settings/notifications" element={<NotificationSettings />} />
          <Route path="/settings/security" element={<SecuritySettings />} />
          <Route path="/staff" element={<StaffList />} />
          <Route path="/staff/:id" element={<StaffProfile />} />
          <Route path="/staff-schedule" element={<StaffSchedule />} />
          <Route path="/staff/:id/schedule" element={<StaffAvailability />} />
          <Route path="/staff/clock" element={<StaffClock />} />
          <Route path="/staff/attendance" element={<AttendanceLog />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BranchProvider>
    </BrowserRouter>
  );
}
