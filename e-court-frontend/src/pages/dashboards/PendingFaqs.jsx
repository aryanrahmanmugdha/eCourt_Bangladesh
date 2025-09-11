import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const PendingFaqs = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [pendingFaqs, setPendingFaqs] = useState([]);
  const [answerText, setAnswerText] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchPendingFaqs();
  }, [user, navigate]);

  const fetchPendingFaqs = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/faq/pending', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPendingFaqs(res.data);
      setError('');
    } catch (err) {
      console.error('Error fetching pending FAQs:', err);
      setError('Failed to load pending FAQs: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  const handleAnswerChange = (id, value) => {
    setAnswerText((prev) => ({ ...prev, [id]: value }));
  };

  const handleAnswerSubmit = async (id) => {
    if (!answerText[id] || !answerText[id].trim()) {
      setError('Answer cannot be empty');
      return;
    }
    try {
      await axios.put(`http://localhost:5000/api/faq/answer/${id}`, { answer: answerText[id] }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAnswerText((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
      fetchPendingFaqs();
      setError('');
    } catch (err) {
      console.error('Error submitting answer:', err);
      setError('Failed to submit answer: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this FAQ?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/faq/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPendingFaqs();
      setError('');
    } catch (err) {
      console.error('Error deleting FAQ:', err);
      setError('Failed to delete FAQ: ' + err.message);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Pending FAQs</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="mb-8 bg-white shadow rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Pending FAQs</h2>
        {pendingFaqs.length === 0 ? (
          <p>No pending questions to answer.</p>
        ) : (
          <div className="space-y-6">
            {pendingFaqs.map((faq) => (
              <div key={faq._id} className="border p-4 rounded shadow bg-white">
                <p className="font-semibold">{faq.question}</p>
                <p className="text-sm text-gray-600 mb-2">
                  Asked by: {faq.askedBy?.name || 'Unknown'} ({faq.askedBy?.email || 'No email'})
                </p>
                <textarea
                  rows={3}
                  className="w-full border rounded p-2 mb-2"
                  placeholder="Type your answer here..."
                  value={answerText[faq._id] || ''}
                  onChange={(e) => handleAnswerChange(faq._id, e.target.value)}
                />
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleAnswerSubmit(faq._id)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                  >
                    Submit Answer
                  </button>
                  <button
                    onClick={() => handleDelete(faq._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                  >
                    Delete Question
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingFaqs;