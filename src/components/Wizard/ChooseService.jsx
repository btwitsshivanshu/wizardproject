import React from 'react';

const services = [
  { id: 'tickets', label: 'Book Tickets' },
  { id: 'insurance', label: 'Purchase Travel Insurance' },
  { id: 'hotels', label: 'Book Hotels' },
  { id: 'transfers', label: 'Book Airport Transfers' },
  { id: 'sightseeing', label: 'Book Sightseeing' }
];

const ChooseService = ({ nextStep, handleService }) => (
  <div className="wizard-step">
    {/* <h2>Choose a Service</h2> */}
    <div className="service-list">
      {services.map(service => (
        <button
          key={service.id}
          className="wizard-btn service-btn"
          onClick={() => { handleService(service.id); nextStep(); }}
        >
          {service.label}
        </button>
      ))}
    </div>
  </div>
);

export default ChooseService;
