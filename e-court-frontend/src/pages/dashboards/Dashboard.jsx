import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">Appointments</h2>
          <p className="mb-4 text-gray-600">View, book, and respond to appointments.</p>
          <Link to="/view-appointments" className="btn-primary">View Appointments</Link>
          <Link to="/book-appointment" className="btn-secondary mt-2">Book Appointment</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">FAQs</h2>
          <p className="mb-4 text-gray-600">Browse or manage frequently asked questions.</p>
          <Link to="/faq" className="btn-primary">View FAQs</Link>
          <Link to="/manage-faqs" className="btn-secondary mt-2">Manage FAQs</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">Users</h2>
          <p className="mb-4 text-gray-600">Register, login, and manage users.</p>
          <Link to="/register" className="btn-primary">Register</Link>
          <Link to="/login" className="btn-secondary mt-2">Login</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">Dashboards</h2>
          <p className="mb-4 text-gray-600">Access role-based dashboards.</p>
          <Link to="/dashboard/admin" className="btn-primary">Admin Dashboard</Link>
          <Link to="/dashboard/lawyer" className="btn-secondary mt-2">Lawyer Dashboard</Link>
          <Link to="/dashboard/judge" className="btn-secondary mt-2">Judge Dashboard</Link>
          <Link to="/dashboard/general" className="btn-secondary mt-2">General Dashboard</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
