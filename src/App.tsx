import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './app/ProtectedRoute';
import { AppShell } from './components/AppShell';
import { AdminPage } from './features/admin/AdminPage';
import { ApprovalsPage } from './features/approvals/ApprovalsPage';
import { AuditPage } from './features/audit/AuditPage';
import { AwbPage } from './features/awb/AwbPage';
import { BookingWizardPage } from './features/bookings/BookingWizardPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { LoginPage } from './features/auth/LoginPage';
import { MastersPage } from './features/masters/MastersPage';
import { NotFoundPage } from './features/public/NotFoundPage';
import { LandingPage } from './features/public/LandingPage';
import { RegistrationPage } from './features/registration/RegistrationPage';
import { PaymentsPage } from './features/payments/PaymentsPage';
import { PortOperationsPage } from './features/port/PortOperationsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<LandingPage />} path="/" />
      <Route element={<LoginPage />} path="/login" />
      <Route element={<RegistrationPage />} path="/register" />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route element={<Navigate replace to="/dashboard" />} path="/app" />
          <Route element={<DashboardPage />} path="/dashboard" />
          <Route element={<RegistrationPage />} path="/registration" />
          <Route element={<BookingWizardPage />} path="/bookings/new" />
          <Route element={<ApprovalsPage />} path="/approvals" />
          <Route element={<PaymentsPage />} path="/payments" />
          <Route element={<PortOperationsPage />} path="/port-operations" />
          <Route element={<AwbPage />} path="/awb" />
          <Route element={<AdminPage />} path="/admin" />
          <Route element={<MastersPage />} path="/masters" />
          <Route element={<AuditPage />} path="/audit" />
        </Route>
      </Route>

      <Route element={<NotFoundPage />} path="*" />
    </Routes>
  );
}
