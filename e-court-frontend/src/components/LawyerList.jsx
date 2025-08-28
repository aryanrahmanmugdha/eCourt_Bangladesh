import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const LawyerList = () => {
  const [lawyers, setLawyers] = useState([]);
  const [filteredLawyers, setFilteredLawyers] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchLawyers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/user/lawyers', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setLawyers(res.data);
      setFilteredLawyers(res.data);
    } catch (error) {
      console.error('Error fetching lawyers:', error);
      alert('Error fetching lawyers. Please try again.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLawyers();
  }, []);

  useEffect(() => {
    let tempLawyers = lawyers;
    if (filter) {
      tempLawyers = lawyers.filter(lawyer =>
        lawyer.expertise.some(exp => exp.toLowerCase().includes(filter.toLowerCase()))
      );
    }
    setFilteredLawyers(tempLawyers);
  }, [filter, lawyers]);

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Lawyer List</h1>
      <div className="mb-6 max-w-3xl mx-auto">
        <input
          type="text"
          name="expertise"
          placeholder="Filter by Expertise (e.g., civil)"
          value={filter}
          onChange={handleFilterChange}
          className="border p-2 rounded-md w-full"
        />
      </div>
      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : filteredLawyers.length > 0 ? (
        <div className="overflow-x-auto max-w-6xl mx-auto">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Expertise</th>
              </tr>
            </thead>
            <tbody>
              {filteredLawyers.map((lawyer, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="p-3 border">
                    <Link to={`/lawyer/${lawyer._id}`} className="text-blue-500 hover:underline">
                      {lawyer.name}
                    </Link>
                  </td>
                  <td className="p-3 border">{lawyer.expertise.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-600 mt-4">No lawyers found.</p>
      )}
    </div>
  );
};

export default LawyerList;