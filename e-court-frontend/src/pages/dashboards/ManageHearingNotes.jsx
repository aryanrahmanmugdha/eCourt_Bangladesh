import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ManageHearingNotes = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [caseId, setCaseId] = useState('');
  const [notes, setNotes] = useState('');
  const [documents, setDocuments] = useState([]);
  const [caseData, setCaseData] = useState({ documents: [], notes: [] });
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
    }
    // fetch case data when caseId changesS
    if (caseId) {
      const fetchCaseData = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/cases/${caseId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setCaseData(res.data);
        } catch (err) {
          console.error('Fetch error:', err);
          setError('Failed to load case data: ' + (err.response?.data?.message || err.message));
        }
      };
      fetchCaseData();
    }
  }, [user, navigate, caseId, token]); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    const caseIdPattern = /^BD-\d{4}-\d{4}$/;
    if (!caseIdPattern.test(caseId)) {
      setError('Case ID must be in format BD-YYYY-NNNN (e.g., BD-2025-0001).');
      return;
    }
    if (!caseId || !notes.trim()) {
      setError('Case ID and notes are required.');
      return;
    }
    const formData = new FormData();
    formData.append('caseId', caseId);
    formData.append('notes', notes);
    documents.forEach((doc) => formData.append('documents', doc));

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/cases/documents', formData, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` },
      });
      setCaseData(res.data); 
      setNotes('');
      setDocuments([]);
      setIsEditMode(true);
      setError('');
      alert('Documents and notes saved successfully!');
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to save documents/notes: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    const caseIdPattern = /^BD-\d{4}-\d{4}$/;
    if (!caseIdPattern.test(caseId)) {
      setError('Case ID must be in format BD-YYYY-NNNN (e.g., BD-2025-0001).');
      return;
    }
    if (!caseId || !notes.trim()) {
      setError('Case ID and notes are required for editing.');
      return;
    }
    const formData = new FormData();
    formData.append('caseId', caseId);
    formData.append('notes', notes);
    documents.forEach((doc) => formData.append('documents', doc));

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/cases/documents/edit', formData, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` },
      });
      setCaseData(res.data); // Update with server response
      setNotes('');
      setDocuments([]);
      setError('');
      alert('Documents and notes edited successfully!');
    } catch (err) {
      console.error('Edit error:', err);
      setError('Failed to edit documents/notes: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Manage Hearing Notes</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="mb-8 bg-white shadow rounded-lg p-6">
        <form onSubmit={isEditMode ? handleEdit : handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2">Case ID</label>
            <input
              type="text"
              value={caseId}
              onChange={(e) => setCaseId(e.target.value)}
              placeholder="Enter Case ID (e.g., BD-2025-0001)"
              className="border p-2 rounded-md w-full"
              required
            />
          </div>
          <div>
            <label className="block mb-2">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter notes"
              className="border p-2 rounded-md w-full"
              required
            />
          </div>
          <div>
            <label className="block mb-2">Documents (optional)</label>
            <input
              type="file"
              name="documents"
              multiple
              onChange={(e) => setDocuments(Array.from(e.target.files))}
              className="border p-2 rounded-md w-full"
              accept="image/jpeg,image/png,application/pdf"
            />
          </div>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600" disabled={loading}>
            {isEditMode ? 'Edit' : 'Submit'}
          </button>
        </form>
      </div>
      {caseData.documents.length > 0 || caseData.notes.length > 0 ? (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Current Data for Case {caseId}</h2>
          <h3 className="text-xl mb-2">Documents:</h3>
          <ul className="space-y-1 mb-4">
            {caseData.documents.map((doc, index) => (
              <li key={index} className="text-sm">{doc}</li>
            ))}
          </ul>
          <h3 className="text-xl mb-2">Notes:</h3>
          <ul className="space-y-1">
            {caseData.notes.map((note, index) => (
              <li key={index} className="text-sm">
                {note.text} (Added: {new Date(note.date).toLocaleString()}, Edited: {note.edited ? 'Yes' : 'No'})
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
};

export default ManageHearingNotes;