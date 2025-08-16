
import axiosInstance from "./axiosInstance";


export const getAnsweredFAQs = () => axiosInstance.get("/faq/answered");

export const getUserFaqs = (token) =>
  axiosInstance.get("/faq/user", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const submitQuestion = (question, token) =>
  axiosInstance.post(
    "/faq/submit",
    { question },
    { headers: { Authorization: `Bearer ${token}` } }
  );
export const updateQuestion = (id, question, token) =>
  axiosInstance.put(
    `/faq/${id}`,
    { question },
    { headers: { Authorization: `Bearer ${token}` } }
  );

export const deleteQuestion = (id, token) =>
  axiosInstance.delete(`/faq/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getPendingFaqs = (token) =>
  axiosInstance.get("/faq/pending", {
    headers: { Authorization: `Bearer ${token}` },
  });

// Admin endpoints
export const answerQuestion = (id, answer, token) =>
  axiosInstance.put(
    `/faq/answer/${id}`,
    { answer },
    { headers: { Authorization: `Bearer ${token}` } }
  );

export const adminDeleteFAQ = (id, token) =>
  axiosInstance.delete(`/faq/admin/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });



