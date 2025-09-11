import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const PendingCases = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [pendingCases, setPendingCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [updates, setUpdates] = useState({ 
    expenses: '', 
    judge: '', 
    courtNumber: '', 
    prosecutionLawyer: '', 
    defenseLawyer: '', 
    status: '', 
    firstHearingDate: '' 
  });
  const [judges, setJudges] = useState([]);
  const [prosecutionLawyers, setProsecutionLawyers] = useState([]);
  const [defenseLawyers, setDefenseLawyers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchPendingCases();
    fetchJudges();
    fetchLawyers();
  }, [user, navigate]);

  const fetchPendingCases = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/cases/pending', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPendingCases(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching pending cases:', err);
      setError('Failed to load pending cases: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  const fetchJudges = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/user/judges', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJudges(response.data);
    } catch (err) {
      console.error('Error fetching judges:', err);
      setError('Failed to load judges: ' + err.message);
    }
  };

  const fetchLawyers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/user/lawyers', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const lawyers = response.data;
      setProsecutionLawyers(lawyers);
      setDefenseLawyers(lawyers);
    } catch (err) {
      console.error('Error fetching lawyers:', err);
      setError('Failed to load lawyers: ' + err.message);
    }
  };

  const handleCaseSelect = (caseItem) => {
    setSelectedCase(caseItem);
    setUpdates({
      expenses: caseItem.expenses || '',
      judge: caseItem.judge || '',
      courtNumber: caseItem.courtNumber || '',
      prosecutionLawyer: caseItem.prosecutionLawyer || '',
      defenseLawyer: caseItem.defenseLawyer || '',
      status: caseItem.status || '',
      firstHearingDate: caseItem.firstHearingDate || ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdates((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!updates.judge || !updates.courtNumber || !updates.prosecutionLawyer || !updates.defenseLawyer || !updates.firstHearingDate) {
      setError('Judge, court number, prosecution lawyer, defense lawyer, and first hearing date are required.');
      return;
    }
    try {
      const response = await axios.put(`http://localhost:5000/api/cases/${selectedCase._id}`, updates, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Case approved and updated successfully!');
      setSelectedCase(null);
      setUpdates({ expenses: '', judge: '', courtNumber: '', prosecutionLawyer: '', defenseLawyer: '', status: '', firstHearingDate: '' });
      fetchPendingCases();
      setError('');
    } catch (err) {
      console.error('Error updating case:', err.response?.data || err);
      setError('Failed to update case: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Pending Cases</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="mb-8 bg-white shadow rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Pending Cases</h2>
        {pendingCases.length === 0 ? (
          <p>No pending cases to approve.</p>
        ) : (
          <ul className="space-y-4">
            {pendingCases.map((caseItem) => (
              <li
                key={caseItem._id}
                className="border p-4 rounded-md cursor-pointer hover:bg-gray-100"
                onClick={() => handleCaseSelect(caseItem)}
              >
                <p><strong>Case ID:</strong> {caseItem.caseId}</p>
                <p><strong>Type:</strong> {caseItem.caseType}</p>
                <p><strong>Filed By:</strong> {caseItem.userId?.name || 'Unknown'}</p>
                <p><strong>Preferred Court:</strong> {caseItem.preferredCourt}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      {selectedCase && (
        <div className="mb-8 bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Approve Case {selectedCase.caseId}</h2>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block mb-2">Expenses</label>
              <input
                type="number"
                name="expenses"
                value={updates.expenses}
                onChange={handleChange}
                className="border p-2 rounded-md w-full"
              />
            </div>
            <div>
              <label className="block mb-2">Judge</label>
              <select
                name="judge"
                value={updates.judge}
                onChange={handleChange}
                className="border p-2 rounded-md w-full"
                required
              >
                <option value="">Select a Judge</option>
                {judges.map((judge) => (
                  <option key={judge._id} value={judge._id}>{judge.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-2">Court Number</label>
              <input
                type="text"
                name="courtNumber"
                value={updates.courtNumber}
                onChange={handleChange}
                className="border p-2 rounded-md w-full"
                required
              />
            </div>
            <div>
              <label className="block mb-2">Prosecution Lawyer</label>
              <select
                name="prosecutionLawyer"
                value={updates.prosecutionLawyer}
                onChange={handleChange}
                className="border p-2 rounded-md w-full"
                required
              >
                <option value="">Select a Prosecution Lawyer</option>
                {prosecutionLawyers.map((lawyer) => (
                  <option key={lawyer._id} value={lawyer._id}>{lawyer.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-2">Defense Lawyer</label>
              <select
                name="defenseLawyer"
                value={updates.defenseLawyer}
                onChange={handleChange}
                className="border p-2 rounded-md w-full"
                required
              >
                <option value="">Select a Defense Lawyer</option>
                {defenseLawyers.map((lawyer) => (
                  <option key={lawyer._id} value={lawyer._id}>{lawyer.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-2">First Hearing Date & Time</label>
              <input
                type="datetime-local"
                name="firstHearingDate"
                value={updates.firstHearingDate}
                onChange={handleChange}
                className="border p-2 rounded-md w-full"
                required
              />
            </div>
            <div>
              <label className="block mb-2">Status</label>
              <select name="status" value={updates.status} onChange={handleChange} className="border p-2 rounded-md w-full">
                <option value="Under Review">Under Review</option>
                <option value="Scheduled">Scheduled</option>
              </select>
            </div>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
              Approve and Update
            </button>
            <button type="button" onClick={() => setSelectedCase(null)} className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 ml-2">
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PendingCases;