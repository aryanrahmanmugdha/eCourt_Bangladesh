import { useEffect, useState } from "react";
import { 
  getAnsweredFAQs, 
  getUserFaqs, 
  submitQuestion, 
  updateQuestion, 
  deleteQuestion,
  getPendingFaqs,
  adminDeleteFAQ
} from "../api/faqApi";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";

const staticFaqs = [
  {
    question: "How do I file a case in a Bangladesh court?",
    answer:
      "You can file a case by submitting a written complaint to the appropriate court along with necessary documents and fees.",
  },
  {
    question: "What is the difference between a civil and criminal case?",
    answer:
      "Civil cases involve private disputes between people or organizations. Criminal cases involve actions considered harmful to society.",
  },
  {
    question: "Can I get legal aid in Bangladesh?",
    answer:
      "Yes, you may receive legal aid from the National Legal Aid Services Organization (NLASO) if you qualify.",
  },
  {
    question: "How can I track my court case?",
    answer:
      "You can check your case status online at www.judiciary.org.bd or at the court's help desk.",
  },
  {
    question: "What documents are required to file a case?",
    answer:
      "Typically, you need a written complaint (plaint), national ID, any evidence, and proof of court fee payment.",
  },
];

const FAQ = () => {
  const { user, token } = useAuth();
  const [question, setQuestion] = useState("");
  const [userFaqs, setUserFaqs] = useState([]);
  const [answeredFaqs, setAnsweredFaqs] = useState([]);
  const [pendingFaqs, setPendingFaqs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [answerText, setAnswerText] = useState({});
  const [adminError, setAdminError] = useState("");

  const fetchAnswered = async () => {
    try {
      const res = await getAnsweredFAQs();
      setAnsweredFaqs(res.data);
    } catch (err) {
      console.error("Error fetching answered FAQs:", err);
    }
  };

  const fetchUserFaqs = async () => {
    if (!user || !token) return;
    try {
      const res = await getUserFaqs(token);
      setUserFaqs(res.data);
    } catch (err) {
      console.error("Error fetching user FAQs:", err);
    }
  };

  const fetchPendingFaqs = async () => {
    if (!user || !token || user.role !== "admin") return;
    try {
      const res = await getPendingFaqs(token);
      setPendingFaqs(res.data);
      console.log("Pending FAQs:", res.data); // Debug log
    } catch (err) {
      console.error("Error fetching pending FAQs:", err);
    }
  };

  useEffect(() => {
    fetchAnswered();
    if (user && token) {
      fetchUserFaqs();
      if (user.role === "admin") {
        console.log("Fetching pending FAQs for admin user:", user);
        fetchPendingFaqs();
      }
    }
  }, [user, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || !user || !token) return;
    
    try {
      await submitQuestion(question, token);
      setQuestion("");
      // Refresh the user's FAQs to show the new question
      fetchUserFaqs();
    } catch (err) {
      console.error("Error submitting question:", err);
    }
  };

  const handleDelete = async (id, isAdmin = false) => {
    if (!window.confirm("Are you sure you want to delete this question?") || !user || !token) return;
    try {
      if (isAdmin) {
        await adminDeleteFAQ(id, token);
        fetchPendingFaqs();
      } else {
        await deleteQuestion(id, token);
        fetchUserFaqs();
      }
      fetchAnswered();
    } catch (err) {
      console.error("Error deleting question:", err);
    }
  };

  const startEditing = (faq) => {
    setEditingId(faq._id);
    setEditText(faq.question);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = async (id) => {
    if (!editText.trim() || !user || !token) return alert("Question cannot be empty.");
    
    try {
      await updateQuestion(id, editText, token);
      setEditingId(null);
      setEditText("");
      fetchUserFaqs();
    } catch (err) {
      console.error("Error updating question:", err);
    }
  };

  const handleAnswerChange = (id, value) => {
    setAnswerText((prev) => ({ ...prev, [id]: value }));
  };

  const handleAnswerSubmit = async (faqId) => {
    setAdminError("");
    if (!answerText[faqId] || !answerText[faqId].trim() || !token) {
      setAdminError("Answer cannot be empty.");
      return;
    }
    try {
      await axiosInstance.put(
        `/faq/answer/${faqId}`,
        { answer: answerText[faqId] },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAnswerText((prev) => {
        const copy = { ...prev };
        delete copy[faqId];
        return copy;
      });
      setEditingId(null);
      fetchPendingFaqs();
      fetchAnswered();
    } catch (err) {
      let msg = "Failed to submit answer";
      if (err.response) {
        msg = `Error ${err.response.status}: ${err.response.data?.message || err.response.statusText}`;
      } else if (err.message) {
        msg = err.message;
      }
      setAdminError(msg);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>

      {/* Static FAQs */}
      <div className="space-y-4 mb-8">
        {staticFaqs.map((faq, index) => (
          <div key={index} className="p-4 border rounded bg-white shadow-sm">
            <h3 className="font-semibold text-lg text-blue-600">{faq.question}</h3>
            <p className="text-gray-700 mt-1">{faq.answer}</p>
          </div>
        ))}
      </div>

      {/* Answered from backend */}
      <div className="space-y-4 mb-10">
        {answeredFaqs.map((faq) => (
          <div key={faq._id} className="p-4 border rounded bg-white shadow-sm">
            <h3 className="font-semibold text-lg text-green-600">{faq.question}</h3>
            <p className="text-gray-800 mt-1">{faq.answer}</p>
            {user?.role === "admin" && (
              <button
                onClick={() => handleDelete(faq._id, true)}
                className="text-sm text-red-600 mt-2 hover:underline"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {/* General User Question Form */}
      {user?.role === "general" && (
        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-2">Ask a Question</h2>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              className="flex-1 border rounded p-2"
              placeholder="Type your question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Submit
            </button>
          </form>
        </div>
      )}

      {/* General User Submitted Questions */}
      {user?.role === "general" && userFaqs.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Your Submitted Questions</h2>
          <div className="space-y-4">
            {userFaqs.map((faq) => (
              <div key={faq._id} className="p-4 border rounded bg-gray-100">
                {editingId === faq._id ? (
                  <>
                    <input
                      type="text"
                      className="border p-2 rounded w-full"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />
                    <div className="mt-2 space-x-2">
                      <button
                        onClick={() => saveEdit(faq._id)}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-gray-900">{faq.question}</p>
                    <p className="text-sm text-gray-600">
                      Status:{" "}
                      {faq.status === "answered" ? (
                        <span className="text-green-700">Answered</span>
                      ) : (
                        <span className="text-yellow-700">Pending</span>
                      )}
                    </p>
                    {faq.answer && (
                      <p className="mt-1 text-gray-800">Answer: {faq.answer}</p>
                    )}
                  </>
                )}
                {faq.status === "pending" && editingId !== faq._id && (
                  <div className="mt-2 space-x-2">
                    <button
                      onClick={() => startEditing(faq)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(faq._id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Admin: Pending Questions */}
      {user?.role === "admin" && pendingFaqs.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Pending Questions</h2>
          <div className="space-y-4">
            {pendingFaqs.map((faq) => (
              <div key={faq._id} className="p-4 border rounded bg-white shadow">
                <p className="text-gray-900 font-semibold">{faq.question}</p>
                <textarea
                  className="w-full mt-2 border p-2 rounded"
                  placeholder="Type your answer..."
                  value={answerText[faq._id] || ""}
                  onChange={(e) => handleAnswerChange(faq._id, e.target.value)}
                />
                <button
                  onClick={() => handleAnswerSubmit(faq._id)}
                  className="mt-2 bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                >
                  Submit Answer
                </button>
                <button
                  onClick={() => handleDelete(faq._id, true)}
                  className="ml-4 text-red-600 text-sm hover:underline"
                >
                  Delete
                </button>
                {adminError && (
                  <div className="text-red-600 text-sm mt-2">{adminError}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FAQ;








