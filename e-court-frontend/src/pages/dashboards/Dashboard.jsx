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
          <Link to="/view-appointments" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">View Appointments</Link>
          <Link to="/book-appointment" className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 mt-2">Book Appointment</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">FAQs</h2>
          <p className="mb-4 text-gray-600">Browse or manage frequently asked questions.</p>
          <Link to="/faq" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">View FAQs</Link>
          <Link to="/dashboard/admin" className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 mt-2">Manage FAQs</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">Users</h2>
          <p className="mb-4 text-gray-600">Register, login, and manage users.</p>
          <Link to="/register" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Register</Link>
          <Link to="/login" className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 mt-2">Login</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">Dashboards</h2>
          <p className="mb-4 text-gray-600">Access role-based dashboards.</p>
          <Link to="/dashboard/admin" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Admin Dashboard</Link>
          <Link to="/dashboard/lawyer" className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 mt-2">Lawyer Dashboard</Link>
          <Link to="/dashboard/judge" className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 mt-2">Judge Dashboard</Link>
          <Link to="/dashboard/general" className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 mt-2">General Dashboard</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center col-span-1 md:col-span-2">
          <h2 className="text-xl font-semibold mb-2">Case Database</h2>
          <p className="mb-4 text-gray-600">Search public case references from Bangladesh Supreme Court.</p>
          <Link to="/search-database" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Search Cases</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center col-span-1 md:col-span-2">
          <h2 className="text-xl font-semibold mb-2">Lawyers</h2>
          <p className="mb-4 text-gray-600">View a list of available lawyers.</p>
          <Link to="/lawyers" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">View Lawyers</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">File a Case</h2>
          <p className="mb-4 text-gray-600">Submit a new case for review.</p>
          <Link to="/file-case" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">File a Case</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-2">Check Case Status</h2>
          <p className="mb-4 text-gray-600">View the status of your filed cases.</p>
          <Link to="/check-status" className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400">Check Status</Link>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center col-span-1 md:col-span-2">
          <h2 className="text-xl font-semibold mb-2">Court Schedule</h2>
          <p className="mb-4 text-gray-600">View the schedule of courts and judges.</p>
          <Link to="/court-schedule" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">View Court Schedule</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;