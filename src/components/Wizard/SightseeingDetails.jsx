import React from 'react';

const SightseeingDetails = ({ nextStep, prevStep, handleChange, name, email, date }) => (
  <div className="wizard-step">
    <h2>Enter Sightseeing Details</h2>
    <input
      type="text"
      placeholder="Name"
      value={name}
      onChange={e => handleChange('name', e.target.value)}
    />
    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={e => handleChange('email', e.target.value)}
    />
    <input
      type="date"
      placeholder="Tour Date"
      value={date || ''}
      onChange={e => handleChange('date', e.target.value)}
    />
    <div className="wizard-actions">
      <button onClick={prevStep} className="wizard-btn">Back</button>
      <button disabled={!name || !email || !date} onClick={nextStep} className="wizard-btn">Next</button>
    </div>
  </div>
);

export default SightseeingDetails;
