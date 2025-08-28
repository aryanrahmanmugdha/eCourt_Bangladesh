import React, { useState } from 'react';
import axios from 'axios';

const CaseFilingForm = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [formData, setFormData] = useState({
    fullName: user ? user.name : '',
    address: '',
    contactNumber: '',
    caseType: 'Civil',
    causeOfAction: '',
    reliefSought: '',
    defendantNames: '',
    defendantAddress: '',
    defendantContact: '',
    documents: [],
    documentDescriptions: [],
    preferredCourt: 'District Judge Court',
    district: '',
    courtFeeEstimate: 0,
  });
  const [files, setFiles] = useState([]);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setFormData((prev) => ({
      ...prev,
      documents: selectedFiles.map((file) => file.name),
      documentDescriptions: selectedFiles.map(() => ''),
    }));
  };

  const handleDescriptionChange = (index, value) => {
    setFormData((prev) => {
      const newDescriptions = [...prev.documentDescriptions];
      newDescriptions[index] = value;
      return { ...prev, documentDescriptions: newDescriptions };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.address || !formData.contactNumber || !formData.causeOfAction || !formData.reliefSought || !formData.district) {
      setError('Please fill all required fields.');
      return;
    }

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key !== 'documents' && key !== 'documentDescriptions') {
        formDataToSend.append(key, value);
      }
    });
    formDataToSend.append('documentDescriptions', JSON.stringify(formData.documentDescriptions));
    files.forEach((file) => formDataToSend.append('files', file));

    try {
      await axios.post('http://localhost:5000/api/cases', formDataToSend, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}`, 'Content-Type': 'multipart/form-data' },
      });
      alert('Case filed successfully! Check status later.');
      setFormData({
        fullName: user ? user.name : '',
        address: '',
        contactNumber: '',
        caseType: 'Civil',
        causeOfAction: '',
        reliefSought: '',
        defendantNames: '',
        defendantAddress: '',
        defendantContact: '',
        documents: [],
        documentDescriptions: [],
        preferredCourt: 'District Judge Court',
        district: '',
        courtFeeEstimate: 0,
      });
      setFiles([]);
      setError('');
    } catch (error) {
      console.error('Error filing case:', error);
      setError('Failed to file case. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">File a New Case</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-white shadow rounded-lg p-6">
        <div className="mb-4">
          <label className="block mb-2">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
            readOnly
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Address *</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Contact Number *</label>
          <input
            type="text"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Case Type</label>
          <select
            name="caseType"
            value={formData.caseType}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          >
            <option value="Civil">Civil</option>
            <option value="Criminal">Criminal</option>
            <option value="Family">Family</option>
            <option value="Land Dispute">Land Dispute</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block mb-2">Cause of Action *</label>
          <textarea
            name="causeOfAction"
            value={formData.causeOfAction}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Relief Sought *</label>
          <textarea
            name="reliefSought"
            value={formData.reliefSought}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Defendant Name(s)</label>
          <input
            type="text"
            name="defendantNames"
            value={formData.defendantNames}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
            
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Defendant Address</label>
          <textarea
            name="defendantAddress"
            value={formData.defendantAddress}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Defendant Contact (optional)</label>
          <input
            type="text"
            name="defendantContact"
            value={formData.defendantContact}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Upload Documents</label>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="border p-2 rounded-md w-full"
            accept="application/pdf,image/jpeg,image/png"
          />
          {files.map((file, index) => (
            <div key={index} className="mt-2">
              <p>{file.name}</p>
              <input
                type="text"
                placeholder="Description"
                value={formData.documentDescriptions[index] || ''}
                onChange={(e) => handleDescriptionChange(index, e.target.value)}
                className="border p-2 rounded-md w-full mt-1"
              />
            </div>
          ))}
        </div>
        <div className="mb-4">
          <label className="block mb-2">Preferred Court</label>
          <select
            name="preferredCourt"
            value={formData.preferredCourt}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
          >
            <option value="Supreme Court of Bangladesh (Appellate Division)">Supreme Court of Bangladesh (Appellate Division)</option>
            <option value="Supreme Court of Bangladesh (High Court Division)">Supreme Court of Bangladesh (High Court Division)</option>
            <option value="District Judge Court">District Judge Court</option>
            <option value="Sessions Judge Court">Sessions Judge Court</option>
            <option value="Additional District Judge Court">Additional District Judge Court</option>
            <option value="Joint District Judge Court">Joint District Judge Court</option>
            <option value="Senior Assistant Judge Court">Senior Assistant Judge Court</option>
            <option value="Assistant Judge Court">Assistant Judge Court</option>
            <option value="Metropolitan Sessions Judge Court">Metropolitan Sessions Judge Court</option>
            <option value="Chief Judicial Magistrate (CJM) Court">Chief Judicial Magistrate (CJM) Court</option>
            <option value="Chief Metropolitan Magistrate (CMM) Court">Chief Metropolitan Magistrate (CMM) Court</option>
            <option value="Additional Chief Judicial Magistrate Court">Additional Chief Judicial Magistrate Court</option>
            <option value="Additional Chief Metropolitan Magistrate Court">Additional Chief Metropolitan Magistrate Court</option>
            <option value="Judicial Magistrate Court">Judicial Magistrate Court</option>
            <option value="Metropolitan Magistrate Court">Metropolitan Magistrate Court</option>
            <option value="Woman and Children Repression Prevention Tribunal">Woman and Children Repression Prevention Tribunal</option>
            <option value="Cyber Tribunal">Cyber Tribunal</option>
            <option value="Labour Court">Labour Court</option>
            <option value="Administrative Tribunal">Administrative Tribunal</option>
            <option value="Administrative Appellate Tribunal">Administrative Appellate Tribunal</option>
            <option value="Special Tribunal">Special Tribunal</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block mb-2">District *</label>
          <input
            type="text"
            name="district"
            value={formData.district}
            onChange={handleChange}
            className="border p-2 rounded-md w-full"
            placeholder="e.g., Dhaka"
            required
          />
        </div>
        <div className="mb-4">
          <p>Court Fee Estimate: {formData.courtFeeEstimate} BDT (to be confirmed by admin)</p>
        </div>
        <div className="mb-4">
          <label className="block mb-2">
            <input
              type="checkbox"
              required
              className="mr-2"
            />
            I declare that the information provided is true to the best of my knowledge.
          </label>
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
          Submit Case
        </button>
      </form>
    </div>
  );
};

export default CaseFilingForm;