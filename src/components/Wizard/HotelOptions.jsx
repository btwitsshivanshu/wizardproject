import React from 'react';

const hotelData = [
  { id: 'hotel1', title: 'Taj Mumbai', description: 'Luxury stay with sea view.', price: 6500, image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/103705059.jpg?k=9e078265b31ad1815a573da8ed2a665f863e3925e1efd730df703421868a2ada&o=&hp=1' },
  { id: 'hotel2', title: 'Oberoi Delhi', description: 'Premium comfort in the heart of Delhi.', price: 5200, image: 'https://media.privateupgrades.com/_data/default-hotel_image/12/61784/oberoi-new-delhi-12_1400x1400_auto.jpg' },
  { id: 'hotel3', title: 'Budget Inn Goa', description: 'Affordable rooms near the beach.', price: 1800, image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/e4/43/40/ibis-styles-goa-calangute.jpg?w=1200&h=-1&s=1' }
];

const HotelOptions = ({prevStep, nextStep, handleChange, value }) => (
  <div className="wizard-step">
    <h2>Select Hotel</h2>
    <div className="event-list">
      {hotelData.map(option => (
        <div
          key={option.id}
          className={`event-card${value === option.id ? ' selected' : ''}`}
          onClick={() => handleChange('hotel', option.id)}
        >
          <img src={option.image} alt={option.title} className="event-image" />
          <div className="event-info">
            <h3>{option.title}</h3>
            <p>{option.description}</p>
            <div className="event-price">₹{option.price}/night</div>
          </div>
        </div>
      ))}
    </div>
    <button disabled={!value} onClick={nextStep} className="wizard-btn">Next</button>
    <button onClick={prevStep} className="wizard-btn">Back</button>
  </div>
);

export default HotelOptions;
