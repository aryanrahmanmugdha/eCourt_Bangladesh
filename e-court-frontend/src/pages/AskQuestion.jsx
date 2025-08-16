

import React, { useState } from "react";
import { submitQuestion } from "../api/faqApi";
import { useAuth } from "../context/AuthContext";


const AskQuestion = () => {
  const [question, setQuestion] = useState("");
  const [message, setMessage] = useState("");
  const { user, token } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || !token) {
      setMessage("You must be logged in as a general user to submit a question.");
      return;
    }
    try {
      await submitQuestion(question, token);
      setMessage("Question submitted successfully!");
      setQuestion("");
    } catch (error) {
      setMessage("Failed to submit question.");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Ask a Question</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Type your question here..."
          className="w-full p-2 border rounded mb-2"
          rows="4"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit Question
        </button>
      </form>
      {message && <p className="mt-2">{message}</p>}
    </div>
  );
};

export default AskQuestion;
