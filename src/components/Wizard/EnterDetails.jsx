import React from 'react';

const EnterDetails = ({ nextStep, prevStep, handleChange, name, email }) => (
  <div className="wizard-step">
    <h2>Enter Your Details</h2>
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
    <div className="wizard-actions">
      <button onClick={prevStep} className="wizard-btn">Back</button>
      <button disabled={!name || !email} onClick={nextStep} className="wizard-btn">Next</button>
    </div>
  </div>
);

export default EnterDetails;
