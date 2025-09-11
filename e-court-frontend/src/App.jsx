import React from 'react';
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
import SearchableDatabase from './components/SearchableDatabase';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider, useAuth } from './context/AuthContext';
import LawyerList from './components/LawyerList';
import LawyerProfile from './components/LawyerProfile';
import CaseFilingForm from './components/CaseFilingForm';
import CheckStatus from './pages/CheckStatus';
import PendingCases from './pages/dashboards/PendingCases';
import ApprovedCases from './pages/dashboards/ApprovedCases';
import ManageHearingNotes from './pages/dashboards/ManageHearingNotes';
import PendingFaqs from './pages/dashboards/PendingFaqs';
import CourtSchedule from './pages/CourtSchedule'; // Import the CourtSchedule component

// Error Boundary Component
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-50 p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Something Went Wrong</h1>
          <p className="text-red-500">Error: {this.state.error.message}</p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const { user } = useAuth();

  return (
    <ErrorBoundary> {/* Wrap with Error Boundary */}
      <Navbar user={user} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            user ? <Dashboard /> : <Navigate to="/login" replace />
          }
        />
        <Route path="/dashboard/general" element={<GeneralDashboard />} />
        <Route path="/view-appointments" element={<ViewAppointments />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/search-database" element={<SearchableDatabase />} />
        <Route path="/lawyers" element={<LawyerList />} />
        <Route path="/lawyer/:lawyerId" element={<LawyerProfile />} />

        {/* Protected routes */}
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
        <Route
          path="/faq/ask"
          element={
            <PrivateRoute allowedRoles={['general']}>
              <AskQuestion />
            </PrivateRoute>
          }
        />
        <Route
          path="/file-case"
          element={
            <PrivateRoute allowedRoles={['general']}>
              <CaseFilingForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/check-status"
          element={
            <PrivateRoute allowedRoles={['general']}>
              <CheckStatus />
            </PrivateRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/dashboard/admin"
          element={<AdminDashboard />}
        >
          <Route path="pending-cases" element={<PendingCases />} />
          <Route path="approved-cases" element={<ApprovedCases />} />
          <Route path="manage-hearing-notes" element={<ManageHearingNotes />} />
          <Route path="pending-faqs" element={<PendingFaqs />} />
        </Route>

        {/* New Court Schedule routes */}
        <Route
          path="/court-schedule"
          element={
            <PrivateRoute allowedRoles={['general', 'lawyer', 'judge', 'admin']}>
              <CourtSchedule />
            </PrivateRoute>
          }
        >
          <Route path=":courtNumber" element={<CourtSchedule />} />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default function AppWithAuth() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}