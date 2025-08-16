import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="bg-white shadow-xl rounded-lg p-10 max-w-xl w-full text-center">
        <h1 className="text-4xl font-bold mb-4 text-indigo-700">Welcome to E-Court Bangladesh !</h1>
        <p className="text-lg text-gray-700 mb-8">Your Online Legal Platform for Efficient Case Management</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link to="/dashboard" className="btn-primary">Go to Dashboard</Link>
          
         
          <Link to="/login" className="btn-secondary">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;







