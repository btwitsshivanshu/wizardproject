import React from 'react';

const TransferDetails = ({ nextStep, prevStep, handleChange, name, email, flight }) => (
  <div className="wizard-step">
    <h2>Enter Transfer Details</h2>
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
      type="text"
      placeholder="Flight Number"
      value={flight || ''}
      onChange={e => handleChange('flight', e.target.value)}
    />
    <div className="wizard-actions">
      <button onClick={prevStep} className="wizard-btn">Back</button>
      <button disabled={!name || !email || !flight} onClick={nextStep} className="wizard-btn">Next</button>
    </div>
  </div>
);

export default TransferDetails;
