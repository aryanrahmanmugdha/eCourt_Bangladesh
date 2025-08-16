// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FAQ from './pages/FAQ';
import AskQuestion from './pages/AskQuestion';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import Dashboard from './pages/dashboards/Dashboard';
import GeneralDashboard from './pages/dashboards/GeneralDashboard';
import LawyerDashboard from './pages/dashboards/LawyerDashboard';
import JudgeDashboard from './pages/dashboards/JudgeDashboard';
import ViewAppointments from './pages/ViewAppointments';
import BookAppointment from './pages/BookAppointment';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider, useAuth } from './context/AuthContext';

function App() {
  const { user } = useAuth();

  return (
    <>
      <Navbar user={user} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/general" element={<GeneralDashboard />} />
        <Route path="/view-appointments" element={<ViewAppointments />} />
        <Route path="/book-appointment" element={<BookAppointment />} />

        {/* Protected routes */}
        <Route
          path="/dashboard/admin"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/lawyer"
          element={
            <PrivateRoute allowedRoles={['lawyer']}>
              <LawyerDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/judge"
          element={
            <PrivateRoute allowedRoles={['judge']}>
              <JudgeDashboard />
            </PrivateRoute>
          }
        />

        {/* Protected: General user can ask questions */}
        <Route
          path="/faq/ask"
          element={
            <PrivateRoute allowedRoles={['general']}>
              <AskQuestion />
            </PrivateRoute>
          }
        />

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default function AppWithAuth() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}


















