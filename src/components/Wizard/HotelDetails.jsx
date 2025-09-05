import React from 'react';

const HotelDetails = ({ nextStep, prevStep, handleChange, name, email, guests, nights }) => (
  <div className="wizard-step">
    <h2>Enter Hotel Booking Details</h2>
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
      type="number"
      placeholder="Number of Guests"
      value={guests || ''}
      onChange={e => handleChange('guests', e.target.value)}
      min={1}
    />
    <input
      type="number"
      placeholder="Number of Nights"
      value={nights || ''}
      onChange={e => handleChange('nights', e.target.value)}
      min={1}
    />
    <div className="wizard-actions">
      <button onClick={prevStep} className="wizard-btn">Back</button>
      <button disabled={!name || !email || !guests || !nights} onClick={nextStep} className="wizard-btn">Next</button>
    </div>
  </div>
);

export default HotelDetails;
