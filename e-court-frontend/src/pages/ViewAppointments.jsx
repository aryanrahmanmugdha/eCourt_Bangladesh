
import { useEffect, useState } from "react";
import { getUserAppointments } from "../api/appointmentApi";

export default function ViewAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const data = await getUserAppointments();
        setAppointments(data);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">My Appointments</h1>
      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <ul className="space-y-4">
          {appointments.map((appointment) => (
            <li key={appointment._id} className="border p-4 rounded shadow">
              <p><strong>Lawyer:</strong> {appointment.lawyer?.name}</p>
              <p><strong>Status:</strong> {appointment.status}</p>
              {appointment.status === "accepted" && (
                <>
                  <p><strong>Time:</strong> {appointment.time}</p>
                  <p><strong>Place:</strong> {appointment.place}</p>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

