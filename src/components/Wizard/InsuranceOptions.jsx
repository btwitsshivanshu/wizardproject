import React from 'react';

const insuranceData = [
  { id: 'insurance1', title: 'Basic Travel Insurance', description: 'Covers medical emergencies and trip cancellations.', price: 500, image: 'https://healthinsuranceblob.abhicl.in/marketingcontent/assets/img/health-guide-images/health-insurance-plan.jpg' },
  { id: 'insurance2', title: 'Comprehensive Insurance', description: 'Includes baggage loss, flight delays, and more.', price: 1200, image: 'https://healthinsuranceblob.abhicl.in/marketingcontent/assets/img/health-guide-images/health-insurance-plan.jpg' },
  { id: 'insurance3', title: 'Premium Insurance', description: 'Maximum coverage for all travel risks.', price: 2000, image: 'https://healthinsuranceblob.abhicl.in/marketingcontent/assets/img/health-guide-images/health-insurance-plan.jpg' }
];

const InsuranceOptions = ({prevStep, nextStep, handleChange, value }) => (
  <div className="wizard-step">
    <h2>Select Insurance Plan</h2>
    <div className="event-list">
      {insuranceData.map(option => (
        <div
          key={option.id}
          className={`event-card${value === option.id ? ' selected' : ''}`}
          onClick={() => handleChange('insurance', option.id)}
        >
          <img src={option.image} alt={option.title} className="event-image" />
          <div className="event-info">
            <h3>{option.title}</h3>
            <p>{option.description}</p>
            <div className="event-price"> ₹{option.price}</div>
          </div>
        </div>
      ))}
    </div>
    <button disabled={!value} onClick={nextStep} className="wizard-btn">Next</button>
    <button onClick={prevStep} className="wizard-btn">Back</button>
  </div>
);

export default InsuranceOptions;
