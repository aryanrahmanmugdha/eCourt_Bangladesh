import { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useSelector } from 'react-redux';

const ManageFAQs = () => {
  const [pendingFaqs, setPendingFaqs] = useState([]);
  const [answers, setAnswers] = useState({});
  const { userInfo } = useSelector(state => state.auth);

  useEffect(() => {
    const fetchPendingFaqs = async () => {
      try {
        const res = await axiosInstance.get('/api/faqs/pending', {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        setPendingFaqs(res.data);
      } catch (err) {
        console.error('Failed to fetch pending FAQs');
      }
    };
    fetchPendingFaqs();
  }, [userInfo]);

  const handleAnswerChange = (id, value) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const submitAnswer = async (id) => {
    try {
      const res = await axiosInstance.put(
        `/api/faqs/answer/${id}`,
        { answer: answers[id] },
        { headers: { Authorization: `Bearer ${userInfo.token}` } }
      );

      alert('Answered!');
      setPendingFaqs(prev => prev.filter(faq => faq._id !== id));
    } catch (err) {
      alert('Failed to answer');
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Pending Questions</h2>
      {pendingFaqs.length === 0 ? (
        <p>No pending questions</p>
      ) : (
        pendingFaqs.map(faq => (
          <div key={faq._id} className="border p-4 rounded mb-4">
            <p className="mb-2"><strong>Q:</strong> {faq.question}</p>
            <textarea
              className="w-full border rounded p-2 mb-2"
              placeholder="Write your answer..."
              value={answers[faq._id] || ''}
              onChange={(e) => handleAnswerChange(faq._id, e.target.value)}
            />
            <button
              onClick={() => submitAnswer(faq._id)}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Submit Answer
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ManageFAQs;
