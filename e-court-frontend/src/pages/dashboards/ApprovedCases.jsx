import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ApprovedCases = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [approvedCases, setApprovedCases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchApprovedCases();
  }, [user, navigate]);

  const fetchApprovedCases = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/cases/approved', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setApprovedCases(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching approved cases:', err);
      setError('Failed to load approved cases: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Approved Cases</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="mb-8 bg-white shadow rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Approved Cases</h2>
        {approvedCases.length === 0 ? (
          <p>No approved cases found.</p>
        ) : (
          <ul className="space-y-4">
            {approvedCases.map((caseItem) => (
              <li key={caseItem._id} className="border p-4 rounded-md">
                <p><strong>Case ID:</strong> {caseItem.caseId}</p>
                <p><strong>Type:</strong> {caseItem.caseType}</p>
                <p><strong>Status:</strong> {caseItem.status}</p>
                <p><strong>Judge:</strong> {caseItem.judge?.name || 'Not assigned'}</p>
                <p><strong>First Hearing Date:</strong> {caseItem.firstHearingDate ? new Date(caseItem.firstHearingDate).toLocaleDateString() : 'Not set'}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ApprovedCases;