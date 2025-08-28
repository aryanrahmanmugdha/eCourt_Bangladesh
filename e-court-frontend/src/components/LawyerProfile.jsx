import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const LawyerProfile = () => {
  const { lawyerId } = useParams();
  const [lawyer, setLawyer] = useState(null);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editFeedbackId, setEditFeedbackId] = useState(null);
  const [editRating, setEditRating] = useState(0);
  const [editReview, setEditReview] = useState('');
  const [editSuggestion, setEditSuggestion] = useState('');
  const user = JSON.parse(localStorage.getItem('user'));
  console.log('Current User:', user); 

  const fetchLawyer = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/user/profile/${lawyerId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setLawyer(res.data);
    } catch (error) {
      console.error('Error fetching lawyer:', error);
    }
    setLoading(false);
  };

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/ratings/lawyer/${lawyerId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setFeedbacks(res.data);
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
    }
  };

  useEffect(() => {
    fetchLawyer();
    fetchFeedbacks();
  }, [lawyerId]);

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `http://localhost:5000/api/ratings`,
        { lawyerId, rating, review, suggestion },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      setRating(0);
      setReview('');
      setSuggestion('');
      fetchFeedbacks();
    } catch (error) {
      console.error('Error submitting feedback:', error);
    }
  };

  const handleDeleteFeedback = async (feedbackId) => {
    try {
      await axios.delete(`http://localhost:5000/api/ratings/${feedbackId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      fetchFeedbacks();
    } catch (error) {
      console.error('Error deleting feedback:', error);
    }
  };

  const handleEditFeedback = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/ratings/${editFeedbackId}`,
        { rating: editRating, review: editReview, suggestion: editSuggestion },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      setEditFeedbackId(null);
      setEditRating(0);
      setEditReview('');
      setEditSuggestion('');
      fetchFeedbacks();
    } catch (error) {
      console.error('Error editing feedback:', error);
    }
  };

  const startEditing = (feedback) => {
    setEditFeedbackId(feedback._id);
    setEditRating(feedback.rating);
    setEditReview(feedback.review || '');
    setEditSuggestion(feedback.suggestion || '');
  };

  // average rating
  const averageRating = feedbacks.length > 0
    ? (feedbacks.reduce((sum, feedback) => sum + feedback.rating, 0) / feedbacks.length).toFixed(1)
    : 'N/A';

  if (loading || !lawyer) return <p className="text-center text-gray-600">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">{lawyer.name}'s Profile</h1>
      <div className="max-w-3xl mx-auto bg-white shadow rounded-lg p-6">
        <p><strong>Email:</strong> {lawyer.email}</p>
        <p><strong>Expertise:</strong> {lawyer.expertise.join(', ')}</p>
        <p><strong>Schedule:</strong></p>
        <ul>
          {lawyer.schedule.map((slot, i) => (
            <li key={i} className="ml-4">
              {slot.day}: {slot.from} - {slot.to} at {slot.location}
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <strong>Average Rating:</strong> {averageRating} / 5
        </div>
        <form onSubmit={handleSubmitFeedback} className="mt-6">
          <div className="mb-4">
            <label className="block mb-2">Rating (1-5):</label>
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="border p-2 rounded-md w-full"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Review:</label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="border p-2 rounded-md w-full"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Suggestion:</label>
            <textarea
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              className="border p-2 rounded-md w-full"
            />
          </div>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
            Submit Feedback
          </button>
        </form>
        <h2 className="text-xl font-semibold mt-6 mb-4">Feedbacks</h2>
        {feedbacks.length > 0 ? (
          feedbacks.map((feedback, i) => (
            <div key={i} className="mb-4 p-4 border rounded-md">
              <p><strong>By:</strong> {feedback.user.name} (General)</p>
              <p><strong>Rating:</strong> {feedback.rating}</p>
              <p><strong>Review:</strong> {feedback.review || 'N/A'}</p>
              <p><strong>Suggestion:</strong> {feedback.suggestion || 'N/A'}</p>
              {user && (
                <div>
                  {user.id === feedback.user._id.toString() && !editFeedbackId && (
                    <>
                      <button
                        onClick={() => startEditing(feedback)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded-md mr-2 mt-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteFeedback(feedback._id)}
                        className="bg-red-500 text-white px-2 py-1 rounded-md mt-2"
                      >
                        Delete
                      </button>
                    </>
                  )}
                  {user.id === feedback.user._id.toString() && editFeedbackId === feedback._id && (
                    <form onSubmit={handleEditFeedback} className="mt-2">
                      <div className="mb-2">
                        <label className="block mb-1">Rating (1-5):</label>
                        <input
                          type="number"
                          min="1"
                          max="5"
                          value={editRating}
                          onChange={(e) => setEditRating(e.target.value)}
                          className="border p-1 rounded-md w-full"
                          required
                        />
                      </div>
                      <div className="mb-2">
                        <label className="block mb-1">Review:</label>
                        <textarea
                          value={editReview}
                          onChange={(e) => setEditReview(e.target.value)}
                          className="border p-1 rounded-md w-full"
                        />
                      </div>
                      <div className="mb-2">
                        <label className="block mb-1">Suggestion:</label>
                        <textarea
                          value={editSuggestion}
                          onChange={(e) => setEditSuggestion(e.target.value)}
                          className="border p-1 rounded-md w-full"
                        />
                      </div>
                      <button type="submit" className="bg-green-500 text-white px-2 py-1 rounded-md mr-2">
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditFeedbackId(null)}
                        className="bg-gray-500 text-white px-2 py-1 rounded-md"
                      >
                        Cancel
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <p>No feedbacks yet.</p>
        )}
      </div>
    </div>
  );
};

export default LawyerProfile;