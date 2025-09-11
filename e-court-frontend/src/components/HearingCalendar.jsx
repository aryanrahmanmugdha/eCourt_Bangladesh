import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const HearingCalendar = ({ onSave, initialDates, role, caseId }) => {
  const [selectedDates, setSelectedDates] = useState(initialDates || []);

  const handleDateChange = (dates) => {
    setSelectedDates(dates);
  };

  const handleSaveDates = () => {
    onSave(caseId, selectedDates);
  };

  return (
    <div className="p-4">
      <Calendar
        onChange={handleDateChange}
        value={selectedDates}
        selectRange={false}
        tileClassName={({ date, view }) => (selectedDates.some(d => d.getTime() === date.getTime()) ? 'highlight' : null)}
        className="border rounded-lg shadow"
      />
      <div className="mt-4">
        <p>Selected Dates: {selectedDates.map(d => d.toLocaleDateString()).join(', ')}</p>
        <button
          onClick={handleSaveDates}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          disabled={!selectedDates.length}
        >
          Save Hearing Dates
        </button>
      </div>
      <style>
        {`
          .highlight {
            background-color: #bef264;
            border-radius: 50%;
          }
        `}
      </style>
    </div>
  );
};

export default HearingCalendar;