import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link, useParams, useNavigate } from 'react-router-dom';

const CourtSchedule = () => {
  const { token } = useAuth();
  const { courtNumber } = useParams(); // for details page
  const navigate = useNavigate();
  const [courts, setCourts] = useState([]);
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourts();
  }, []);

  useEffect(() => {
    if (courtNumber) {
      fetchCourtDetails(courtNumber);
    }
  }, [courtNumber]);

  const fetchCourts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/courts', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourts(res.data);
      setError('');
    } catch (err) {
      console.error('Error fetching courts:', err);
      setError('Failed to load courts: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  const fetchCourtDetails = async (courtNumber) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/courts/${courtNumber}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSelectedCourt(res.data);
      setError('');
    } catch (err) {
      console.error('Error fetching court details:', err);
      setError('Failed to load court details: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Court Schedules</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {courtNumber ? (
        // Details page
        selectedCourt ? (
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Court Details</h2>
            <p><strong>Court Number:</strong> {selectedCourt.courtNumber}</p>
            <p><strong>Court Name:</strong> {selectedCourt.courtName}</p>
            <h3 className="text-xl font-semibold mt-4 mb-2">Judges</h3>
            <ul className="space-y-2 mb-4">
              <li className="border p-2 rounded-md">
                <p><strong>Judge:</strong> {selectedCourt.judgeName}</p>
              </li>
            </ul>
            <h3 className="text-xl font-semibold mt-4 mb-2">Schedule</h3>
            {selectedCourt.schedule.length === 0 ? (
              <p>No schedule available.</p>
            ) : (
              <ul className="space-y-2">
                {selectedCourt.schedule.map((slot, index) => (
                  <li key={index} className="border p-2 rounded-md">
                    <p><strong>Day:</strong> {slot.day}</p>
                    <p><strong>From:</strong> {slot.from}</p>
                    <p><strong>To:</strong> {slot.to}</p>
                  </li>
                ))}
              </ul>
            )}
            <Link to="/court-schedule" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 mt-4 inline-block">
              Back to Court List
            </Link>
          </div>
        ) : (
          <p>Court not found.</p>
        )
      ) : (
        // List page
        <div className="mb-8 bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">List of Courts</h2>
          {courts.length === 0 ? (
            <p>No courts available.</p>
          ) : (
            <ul className="space-y-4">
              {courts.map((court) => (
                <li
                  key={court.courtNumber}
                  className="border p-4 rounded-md cursor-pointer hover:bg-gray-100"
                  onClick={() => navigate(`/court-schedule/${court.courtNumber}`)}
                >
                  <p><strong>Court Number:</strong> {court.courtNumber}</p>
                  <p><strong>Court Name:</strong> {court.courtName}</p>
                  <p><strong>Judge:</strong> {court.judgeName}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default CourtSchedule;