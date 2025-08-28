import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useNavigate } from 'react-router-dom';

const CheckStatus = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCase, setSelectedCase] = useState(null);
  const [newHearingDates, setNewHearingDates] = useState([]);
  const navigate = useNavigate();
  const userRole = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).role : 'general';
  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token'); // Explicitly get token

  useEffect(() => {
    const fetchCases = async () => {
      try {
        if (!token) {
          setError('No authentication token found. Please log in.');
          setLoading(false);
          return;
        }
        const res = await axios.get('http://localhost:5000/api/cases/my-cases', {
          headers: { Authorization: `Bearer ${token}` }, // Ensure token is sent
        });
        console.log('Fetched cases:', res.data); // Debug log
        setCases(res.data);
      } catch (err) {
        setError(`Failed to load cases: ${err.message}`);
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
    const interval = setInterval(fetchCases, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, [token]); // Re-run if token changes

  const handleViewStatus = (caseId) => {
    const caseData = cases.find(c => c._id === caseId);
    setSelectedCase(caseData);
    setNewHearingDates(caseData.hearingDates || []);
  };

  const handleSaveHearingDates = async () => {
    if (!selectedCase || !newHearingDates.length) return;

    try {
      const res = await axios.put(
        `http://localhost:5000/api/cases/${selectedCase._id}/hearing-dates/edit`,
        { hearingDates: newHearingDates },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Hearing dates updated successfully');
      setSelectedCase({ ...selectedCase, hearingDates: newHearingDates });
      setCases(cases.map(c => c._id === selectedCase._id ? { ...c, hearingDates: newHearingDates } : c));
    } catch (err) {
      setError(`Failed to update hearing dates: ${err.message}`);
      console.error('Update error:', err);
    }
  };

  const isJudgeAssigned = selectedCase?.judge?.toString() === userId;

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Check Case Status</h1>
      {cases.length === 0 ? (
        <p>No cases filed yet. If you recently filed a case, please wait a moment or refresh.</p>
      ) : (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Your Cases</h2>
          {cases.map((caseItem) => (
            <div key={caseItem._id} className="bg-white shadow rounded-lg p-4 mb-4">
              <h3 className="text-lg font-medium">Case ID: {caseItem._id}</h3>
              <p><strong>Status:</strong> {caseItem.status}</p>
              <button
                onClick={() => handleViewStatus(caseItem._id)}
                className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                View Details
              </button>
            </div>
          ))}
          {selectedCase && (
            <div className="mt-4 bg-white shadow rounded-lg p-4">
              <h3 className="text-xl font-semibold">Case Details</h3>
              <button
                onClick={() => setSelectedCase(null)}
                className="ml-4 bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
              >
                Close
              </button>
              <p><strong>Status:</strong> {selectedCase.status}</p>
              <p><strong>Expenses:</strong> {selectedCase.expenses} BDT</p>
              <p><strong>Judge:</strong> {selectedCase.judge ? selectedCase.judge.name : 'Not assigned'}</p>
              <p><strong>Court Number:</strong> {selectedCase.courtNumber || 'Not assigned'}</p>
              <p><strong>Lawyer:</strong> {selectedCase.lawyer ? selectedCase.lawyer.name : 'Not assigned'}</p>
              <p><strong>Current Hearing Dates:</strong> {selectedCase.hearingDates ? selectedCase.hearingDates.map(date => new Date(date).toLocaleDateString()).join(', ') : 'Not scheduled'}</p>
              <p><strong>Verdicts:</strong> {selectedCase.verdicts.join(', ') || 'None'}</p>
              <p><strong>Notes:</strong> {selectedCase.notes.join(', ') || 'None'}</p>
              <p><strong>Judgement:</strong> {selectedCase.judgement || 'Not issued'}</p>
              {userRole === 'judge' && isJudgeAssigned && (
                <div className="mt-4">
                  <h4 className="text-md font-medium">Edit Hearing Dates</h4>
                  <DatePicker
                    selected={newHearingDates[0]}
                    onChange={(dates) => setNewHearingDates(dates)}
                    multiple
                    dateFormat="dd/MM/yyyy"
                    className="border p-2 rounded-md w-full mb-2"
                    placeholderText="Select hearing dates"
                  />
                  <button
                    onClick={handleSaveHearingDates}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                  >
                    Save Hearing Dates
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CheckStatus;