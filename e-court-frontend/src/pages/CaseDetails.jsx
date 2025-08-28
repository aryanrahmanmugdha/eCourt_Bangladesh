import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchCaseById } from "../api/caseApi";

const CaseDetails = () => {
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);

  useEffect(() => {
    const loadCase = async () => {
      try {
        const data = await fetchCaseById(id);
        setCaseData(data);
      } catch (error) {
        console.error("Error fetching case:", error);
      }
    };
    loadCase();
  }, [id]);

  if (!caseData) return <p className="text-center">Loading case...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">{caseData.caseNumber}</h1>
      <h2 className="text-xl mb-4">{caseData.title}</h2>
      <p>{caseData.details}</p>
      {caseData.sourceUrl && (
        <a
          href={caseData.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline block mt-4"
        >
          View Original Source
        </a>
      )}
    </div>
  );
};

export default CaseDetails;
