import React from 'react';

const ConfirmBooking = ({ prevStep, formData, service }) => {
  return (
    <div className="wizard-step">
      <h2>Confirm Booking</h2>
      {service === 'tickets' && (
        <>
          <p><strong>Event:</strong> {formData.event}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
        </>
      )}
      {service === 'insurance' && (
        <>
          <p><strong>Insurance Plan:</strong> {formData.insurance}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Passport Number:</strong> {formData.passport}</p>
        </>
      )}
      {service === 'hotels' && (
        <>
          <p><strong>Hotel:</strong> {formData.hotel}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Guests:</strong> {formData.guests}</p>
          <p><strong>Nights:</strong> {formData.nights}</p>
        </>
      )}
      {service === 'transfers' && (
        <>
          <p><strong>Transfer:</strong> {formData.transfer}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Flight Number:</strong> {formData.flight}</p>
        </>
      )}
      {service === 'sightseeing' && (
        <>
          <p><strong>Sightseeing Tour:</strong> {formData.sightseeing}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Date:</strong> {formData.date}</p>
        </>
      )}
      <div className="wizard-actions">
        <button onClick={prevStep} className="wizard-btn">Back</button>
        <button className="wizard-btn wizard-confirm" onClick={() => {alert("Congratulations Booking Confirmed");window.location.reload();}}>Confirm & Book</button>
      </div>
    </div>
  );
};

export default ConfirmBooking;
