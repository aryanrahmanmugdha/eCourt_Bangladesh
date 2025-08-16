import React, { useEffect, useState } from "react";
import { getPendingFaqs, answerQuestion, adminDeleteFAQ } from "../../api/faqApi";
import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {
  const { user, token } = useAuth();
  const [pendingFaqs, setPendingFaqs] = useState([]);
  const [answerText, setAnswerText] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchPendingFaqs = async () => {
    setLoading(true);
    try {
      console.log("Fetching pending FAQs with token:", token);
      const res = await getPendingFaqs(token);
      console.log("Pending FAQs response:", res.data);
      setPendingFaqs(res.data);
    } catch (err) {
      console.error("Error fetching pending FAQs:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user?.role === "admin" && token) {
      console.log("Admin user detected:", user);
      fetchPendingFaqs();
    } else {
      console.log("Not an admin user or missing token:", user);
    }
  }, [user, token]);

  const handleAnswerChange = (id, value) => {
    setAnswerText((prev) => ({ ...prev, [id]: value }));
  };

  const handleAnswerSubmit = async (id) => {
    if (!answerText[id] || !answerText[id].trim()) {
      alert("Answer cannot be empty");
      return;
    }
    try {
      console.log("Submitting answer for FAQ ID:", id);
      await answerQuestion(id, answerText[id], token);
      setAnswerText((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
      fetchPendingFaqs();
    } catch (err) {
      console.error("Error submitting answer:", err);
      alert("Failed to submit answer");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      console.log("Deleting FAQ ID:", id);
      await adminDeleteFAQ(id, token);
      fetchPendingFaqs();
    } catch (err) {
      console.error("Error deleting FAQ:", err);
      alert("Failed to delete FAQ");
    }
  };

  if (loading) return <p>Loading pending questions...</p>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Admin FAQ Management</h1>

      {pendingFaqs.length === 0 ? (
        <p>No pending questions to answer.</p>
      ) : (
        <div className="space-y-6">
          {pendingFaqs.map((faq) => (
            <div key={faq._id} className="border p-4 rounded shadow bg-white">
              <p className="font-semibold">{faq.question}</p>
              <p className="text-sm text-gray-600 mb-2">
                Asked by: {faq.askedBy?.name || "Unknown"} ({faq.askedBy?.email || "No email"})
              </p>

              <textarea
                rows={3}
                className="w-full border rounded p-2 mb-2"
                placeholder="Type your answer here..."
                value={answerText[faq._id] || ""}
                onChange={(e) => handleAnswerChange(faq._id, e.target.value)}
              />

              <div className="flex space-x-3">
                <button
                  onClick={() => handleAnswerSubmit(faq._id)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Submit Answer
                </button>
                <button
                  onClick={() => handleDelete(faq._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete Question
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

             

             
