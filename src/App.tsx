import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import { AuthProvider } from './context/AuthContext';
import { VehicleProvider } from './context/VehicleContext';
import { BookingProvider } from './context/BookingContext';
import { Toaster } from './components/common/Toaster';
import { SiteLayout } from './components/layout/SiteLayout';
import { RequireAuth } from './routes/RequireAuth';

// Public (customer-facing site)
import { Home } from './pages/customer/Home';
import { Browse } from './pages/customer/Browse';
import { VehicleDetails } from './pages/customer/VehicleDetails';
import { About } from './pages/customer/About';
import { Contact } from './pages/customer/Contact';
import { Booking } from './pages/customer/Booking';
import { BookingConfirmation } from './pages/customer/BookingConfirmation';

// Auth
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';

// Customer dashboard
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { MyBookings } from './pages/customer/MyBookings';
import { CustomerReviews } from './pages/customer/CustomerReviews';
import { CustomerProfile } from './pages/customer/CustomerProfile';

// Owner / admin dashboards
import { OwnerDashboard } from './pages/owner/OwnerDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';

export default function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <VehicleProvider>
          <BookingProvider>
            <BrowserRouter>
              <Routes>
                {/* Public marketing site */}
                <Route element={<SiteLayout><Outlet /></SiteLayout>}>
                  <Route path="/" element={<Home />} />
                  <Route path="/browse" element={<Browse />} />
                  <Route path="/cars" element={<Browse initialCategory="car" />} />
                  <Route path="/bikes" element={<Browse initialCategory="bike" />} />
                  <Route path="/vehicles/:id" element={<VehicleDetails />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                </Route>

                {/* Auth */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Booking flow (no site chrome) */}
                <Route path="/booking/:vehicleId" element={<Booking />} />
                <Route
                  path="/booking/confirmation/:bookingId"
                  element={<BookingConfirmation />}
                />

                {/* Customer dashboard */}
                <Route
                  path="/dashboard"
                  element={
                    <RequireAuth role="customer">
                      <CustomerDashboard />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/dashboard/bookings"
                  element={
                    <RequireAuth role="customer">
                      <MyBookings />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/dashboard/reviews"
                  element={
                    <RequireAuth role="customer">
                      <CustomerReviews />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/dashboard/profile"
                  element={
                    <RequireAuth role="customer">
                      <CustomerProfile />
                    </RequireAuth>
                  }
                />
                {/* The navbar's "Profile" link */}
                <Route
                  path="/profile"
                  element={
                    <RequireAuth>
                      <Navigate to="/dashboard/profile" replace />
                    </RequireAuth>
                  }
                />

                {/* Owner */}
                <Route
                  path="/owner/dashboard"
                  element={
                    <RequireAuth role="owner">
                      <OwnerDashboard />
                    </RequireAuth>
                  }
                />

                {/* Admin */}
                <Route
                  path="/admin/dashboard"
                  element={
                    <RequireAuth role="admin">
                      <AdminDashboard />
                    </RequireAuth>
                  }
                />

                {/* Catch-all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              <Toaster />
            </BrowserRouter>
          </BookingProvider>
        </VehicleProvider>
      </AuthProvider>
    </NotificationProvider>
  );
}
