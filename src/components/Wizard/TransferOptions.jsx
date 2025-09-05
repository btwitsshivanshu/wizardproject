import React from 'react';

const transferData = [
  { id: 'transfer1', title: 'Private Car', description: 'Comfortable private transfer to airport.', price: 1200, image: 'https://images.unsplash.com/photo-1706117948438-826d8018505a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJpdmF0ZSUyMGNhcnxlbnwwfHwwfHx8MA%3D%3D' },
  { id: 'transfer2', title: 'Shared Shuttle', description: 'Economical shared ride.', price: 400, image: 'https://media.tacdn.com/media/attractions-splice-spp-674x446/11/89/47/f9.jpg' },
  { id: 'transfer3', title: 'Luxury Limousine', description: 'Arrive in style and comfort.', price: 3500, image: 'https://5.imimg.com/data5/WZ/JV/DF/SELLER-746073/6.png' }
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
