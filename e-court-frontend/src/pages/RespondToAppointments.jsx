
import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";

export default function RespondToAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("/appointments/lawyer");
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleResponse = async (id, status) => {
    const time = prompt("Enter time:");
    const date = prompt("Enter date:");
    const place = prompt("Enter place:");
    if (!time || !date || !place) return alert("All fields required");

    try {
      await axios.put(`/appointments/respond/${id}`, {
        status,
        time,
        date,
        place,
      });
      fetchAppointments(); // refresh list
    } catch (err) {
      console.error(err);
      alert("Failed to respond");
    }
  };

  if (loading) return <p className="p-4">Loading...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Respond to Appointments</h1>
      {appointments.length === 0 ? (
        <p>No appointment requests at the moment.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 border">User</th>
                <th className="px-4 py-2 border">Status</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id} className="text-center">
                  <td className="px-4 py-2 border">{appt.user.name}</td>
                  <td className="px-4 py-2 border">{appt.status}</td>
                  <td className="px-4 py-2 border space-x-2">
                    <button
                      onClick={() => handleResponse(appt._id, "accepted")}
                      className="bg-green-500 text-white px-3 py-1 rounded"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleResponse(appt._id, "rejected")}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
