import React, { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Outlet } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  const handleNavigation = (path) => {
    console.log('Navigating to:', path); // Debug log
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => handleNavigation('/dashboard/admin/pending-cases')}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Pending Cases
        </button>
        <button
          onClick={() => handleNavigation('/dashboard/admin/approved-cases')}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Approved Cases
        </button>
        <button
          onClick={() => handleNavigation('/dashboard/admin/manage-hearing-notes')}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Manage Hearing Notes
        </button>
        <button
          onClick={() => handleNavigation('/dashboard/admin/pending-faqs')}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Pending FAQs
        </button>
      </div>
      <Outlet /> {/* Render nested routes here */}
    </div>
  );
};

export default AdminDashboard;