import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SearchableDatabase = () => {
  const [filters, setFilters] = useState({ type: '', reference: '', party: '' });
  const [allCases, setAllCases] = useState([]); // Store all fetched cases
  const [filteredCases, setFilteredCases] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCases = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/references/search');
      const fetchedCases = res.data.cases || [];
      setAllCases(fetchedCases);
      setFilteredCases(fetchedCases);
    } catch (error) {
      console.error('Search error:', error);
      alert('Error fetching cases. Please try again.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCases(); // Fetch all cases on mount
  }, []);

  useEffect(() => {
    // Client-side filtering
    let tempCases = allCases;
    if (filters.type) {
      tempCases = tempCases.filter(c => c.division.toLowerCase().includes(filters.type.toLowerCase()) || c.act.toLowerCase().includes(filters.type.toLowerCase()));
    }
    if (filters.reference) {
      tempCases = tempCases.filter(c => c.reference.toLowerCase().includes(filters.reference.toLowerCase()));
    }
    if (filters.party) {
      tempCases = tempCases.filter(c => c.parties.some(p => p.toLowerCase().includes(filters.party.toLowerCase())));
    }
    setFilteredCases(tempCases);
  }, [filters, allCases]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    
  };

  const handleLinkClick = (e, url) => {
    if (!url) {
      e.preventDefault();
      alert('No valid link available for this case.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Case Database</h1>
      <form onSubmit={handleSearch} className="mb-6 max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          name="type"
          placeholder="Case Type (e.g., civil)"
          value={filters.type}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <input
          type="text"
          name="reference"
          placeholder="Reference (e.g., 14 BLT)"
          value={filters.reference}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <input
          type="text"
          name="party"
          placeholder="Involved Party (e.g., Agrani Bank)"
          value={filters.party}
          onChange={handleChange}
          className="border p-2 rounded-md"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 col-span-1">
          Search
        </button>
      </form>

      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : filteredCases.length > 0 ? (
        <div className="overflow-x-auto max-w-6xl mx-auto">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 border">Title</th>
                <th className="p-3 border">Parties</th>
                <th className="p-3 border">Type/Division</th>
                <th className="p-3 border">Reference</th>
                <th className="p-3 border">Description</th>
                <th className="p-3 border">Link</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.map((c, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="p-3 border">{c.title}</td>
                  <td className="p-3 border">{c.parties.join(' vs. ')}</td>
                  <td className="p-3 border">{c.division} ({c.act})</td>
                  <td className="p-3 border">{c.reference}</td>
                  <td className="p-3 border">{c.description.substring(0, 200)}...</td>
                  <td className="p-3 border">
                    {c.url ? (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline"
                        onClick={(e) => handleLinkClick(e, c.url)}
                      >
                        View
                      </a>
                    ) : (
                      'No link'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-600 mt-4">No cases found.</p>
      )}
      <p className="text-center text-gray-500 mt-8">Credits: Data fetched from <a href="https://www.bdcasereference.com/" className="text-blue-500 hover:underline">BD Case Reference</a> for demonstration purposes.</p>
    </div>
  );
};

export default SearchableDatabase;