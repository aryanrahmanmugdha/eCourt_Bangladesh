import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const Lawyers = () => {
  const [lawyers, setLawyers] = useState([]);

  useEffect(() => {
    const fetchLawyers = async () => {
      try {
        const res = await axiosInstance.get("/appointments/lawyers");
        setLawyers(res.data);
      } catch (err) {
        console.error("Error fetching lawyers:", err);
      }
    };

    fetchLawyers();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Available Lawyers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lawyers.map((lawyer) => (
          <div key={lawyer._id} className="border rounded p-4 shadow">
            <h3 className="font-semibold text-lg">{lawyer.name}</h3>
            <p>Email: {lawyer.email}</p>
            <p>Available Times: {lawyer.schedule || "Not Provided"}</p>
            <a
              href={`/book/${lawyer._id}`}
              className="mt-2 inline-block text-blue-600 underline"
            >
              Book Appointment
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lawyers;

