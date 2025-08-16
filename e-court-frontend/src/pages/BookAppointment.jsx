import { useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const BookAppointment = () => {
  const { lawyerId } = useParams();
  const [formData, setFormData] = useState({
    requestedDate: "",
    requestedTimeFrom: "",
    requestedTimeTo: "",
    place: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post(
        "/appointments/request",
        { ...formData, lawyerId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setMessage("Appointment request sent successfully!");
      setFormData({ time: "", place: "" });
    } catch (err) {
      setMessage("Error sending appointment.");
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Book Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="date"
          name="requestedDate"
          value={formData.requestedDate}
          onChange={handleChange}
          className="w-full border px-3 py-2"
          required
        />
        <div className="flex gap-2">
          <input
            type="time"
            name="requestedTimeFrom"
            value={formData.requestedTimeFrom}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          />
          <span className="self-center">to</span>
          <input
            type="time"
            name="requestedTimeTo"
            value={formData.requestedTimeTo}
            onChange={handleChange}
            className="w-full border px-3 py-2"
            required
          />
        </div>
        <input
          type="text"
          name="place"
          placeholder="Preferred place"
          value={formData.place}
          onChange={handleChange}
          className="w-full border px-3 py-2"
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Submit
        </button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
};

export default BookAppointment;

