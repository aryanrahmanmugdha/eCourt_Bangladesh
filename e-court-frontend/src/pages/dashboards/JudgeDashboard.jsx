import React, { useState } from 'react';
import axios from 'axios';

const JudgeDashboard = () => {
  const [caseId, setCaseId] = useState('');
  const [updates, setUpdates] = useState({ hearingDates: '', status: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdates((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5000/api/cases/hearing-dates/${caseId}`, updates, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      alert('Hearing dates updated successfully!');
      setCaseId('');
      setUpdates({ hearingDates: '', status: '' });
      setError('');
    } catch (error) {
      console.error('Error updating hearing dates:', error.response?.data || error);
      setError(error.response?.data?.message || 'Failed to update hearing dates. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Judge Dashboard</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleUpdate} className="max-w-3xl mx-auto bg-white shadow rounded-lg p-6">
        <div className="mb-4">
          <label className="block mb-2">Case ID</label>
          <input
            type="text"
            value={caseId}
            onChange={(e) => setCaseId(e.target.value)}
            className="border p-2 rounded-md w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Hearing Dates (comma-separated, e.g., 2025-10-01,2025-10-02)</label>
          <input
            type="text"
            name="hearingDates"
            value={updates.hearingDates}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Status</label>
          <select name="status" value={updates.status} onChange={handleChange} className="border p-2 rounded-md w-full">
            <option value="In Progress">In Progress</option>
          </select>
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
          Update Hearing Dates
        </button>
      </form>
    </div>
  );
};

export default JudgeDashboard;