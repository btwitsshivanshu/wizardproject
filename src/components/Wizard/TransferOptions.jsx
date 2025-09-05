import React from 'react';

const transferData = [
  { id: 'transfer1', title: 'Private Car', description: 'Comfortable private transfer to airport.', price: 1200, image: 'https://placehold.co/300x180/1976d2/fff?text=Private+Car' },
  { id: 'transfer2', title: 'Shared Shuttle', description: 'Economical shared ride.', price: 400, image: 'https://placehold.co/300x180/43a047/fff?text=Shared+Shuttle' },
  { id: 'transfer3', title: 'Luxury Limousine', description: 'Arrive in style and comfort.', price: 3500, image: 'https://placehold.co/300x180/7c3aed/fff?text=Limousine' }
];

const TransferOptions = ({prevStep, nextStep, handleChange, value }) => (
  <div className="wizard-step">
    <h2>Select Airport Transfer</h2>
    <div className="event-list">
      {transferData.map(option => (
        <div
          key={option.id}
          className={`event-card${value === option.id ? ' selected' : ''}`}
          onClick={() => handleChange('transfer', option.id)}
        >
          <img src={option.image} alt={option.title} className="event-image" />
          <div className="event-info">
            <h3>{option.title}</h3>
            <p>{option.description}</p>
            <div className="event-price">₹{option.price}</div>
          </div>
        </div>
      ))}
    </div>
    <button disabled={!value} onClick={nextStep} className="wizard-btn">Next</button>
    <button onClick={prevStep} className="wizard-btn">Back</button>
  </div>
);

export default TransferOptions;
