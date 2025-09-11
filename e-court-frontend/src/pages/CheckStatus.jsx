import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import HearingCalendar from '../components/HearingCalendar';

const CheckStatus = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCase, setSelectedCase] = useState(null);
  const navigate = useNavigate();
  const { user, userId, token } = useAuth();
  const userRole = user?.role || 'general';

  useEffect(() => {
    const fetchCases = async () => {
      try {
        if (!token) {
          setError('No authentication token found. Please log in.');
          setLoading(false);
          return;
        }
        const res = await axios.get('http://localhost:5000/api/cases/my-cases', {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log('Fetched cases:', res.data);
        setCases(res.data);
      } catch (err) {
        setError(`Failed to load cases: ${err.message}`);
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
    const interval = setInterval(fetchCases, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, [token]);

  const handleViewStatus = (caseId) => {
    const caseData = cases.find(c => c._id === caseId);
    setSelectedCase(caseData);
  };

  const handleSaveHearingDates = async (caseId, hearingDates) => {
    try {
      const res = await axios.put(
        'http://localhost:5000/api/cases/hearing-dates',
        { caseId, hearingDates },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Hearing dates updated successfully');
      setSelectedCase(res.data.case);
      setCases(cases.map(c => c.caseId === caseId ? res.data.case : c));
    } catch (err) {
      setError(`Failed to update hearing dates: ${err.message}`);
      console.error('Update error:', err);
    }
  };

  const canUpdateDates = userRole === 'admin' || (userRole === 'judge' && selectedCase?.judge?.toString() === userId);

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
              <h3 className="text-lg font-medium">Case ID: {caseItem.caseId}</h3>
              <p><strong>Status:</strong> {caseItem.status}</p>
              <p><strong>Court:</strong> {caseItem.courtNumber || 'Not assigned'}</p>
              <p><strong>Judge:</strong> {caseItem.judge ? caseItem.judge.name : 'Not assigned'}</p>
              <p><strong>Lawyer:</strong> {caseItem.lawyer ? caseItem.lawyer.name : 'Not assigned'}</p>
              <p><strong>Hearing Dates:</strong> {caseItem.hearingDates ? caseItem.hearingDates.map(date => new Date(date).toLocaleDateString()).join(', ') : 'Not scheduled'}</p>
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
              <p><strong>Case ID:</strong> {selectedCase.caseId}</p>
              <p><strong>Status:</strong> {selectedCase.status}</p>
              <p><strong>Court Number:</strong> {selectedCase.courtNumber || 'Not assigned'}</p>
              <p><strong>Judge:</strong> {selectedCase.judge ? selectedCase.judge.name : 'Not assigned'}</p>
              <p><strong>Lawyer:</strong> {selectedCase.lawyer ? selectedCase.lawyer.name : 'Not assigned'}</p>
              <p><strong>Hearing Dates:</strong> {selectedCase.hearingDates ? selectedCase.hearingDates.map(date => new Date(date).toLocaleDateString()).join(', ') : 'Not scheduled'}</p>
              {canUpdateDates && (
                <div className="mt-4">
                  <HearingCalendar
                    onSave={handleSaveHearingDates}
                    initialDates={selectedCase.hearingDates}
                    role={userRole}
                    caseId={selectedCase.caseId}
                  />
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