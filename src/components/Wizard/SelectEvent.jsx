import React from 'react';

const eventsData = [
  { id: 'evt1', type: 'Movie', title: 'Kalki 2898 AD - Part 2', description: 'The epic saga continues. Witness the future of Indian cinema.', price: 350, image: 'https://assets.aboutamazon.com/dims4/default/d501f43/2147483647/strip/true/crop/1279x720+1+0/resize/1240x698!/quality/90/?url=https%3A%2F%2Famazon-blogs-brightspot.s3.amazonaws.com%2F31%2F02%2Fabb957e9479e87b30bb1f22b22e1%2Fkalki-blog-post-1280x720.jpg' },
  { id: 'evt2', type: 'Concert', title: 'Arijit Singh Live', description: 'Experience a magical evening with the king of melodies in Mumbai.', price: 2500, image: 'https://curlytales.com/wp-content/uploads/2024/12/cover-image-7.jpg' },
  { id: 'evt3', type: 'Sports', title: 'ISL: Mumbai vs Goa', description: 'The titans of Indian football clash in a high-stakes match.', price: 800, image: 'https://documents.iplt20.com/bcci/articles/1748281762_A70I9151.JPG' }
];

const SelectEvent = ({  prevStep,nextStep, handleChange, value }) => (
  <div className="wizard-step">
    <h2>Select Event</h2>
    <div className="event-list">
      {eventsData.map(event => (
        <div
          key={event.id}
          className={`event-card${value === event.id ? ' selected' : ''}`}
          onClick={() => handleChange('event', event.id)}
        >
          <img src={event.image} alt={event.title} className="event-image" />
          <div className="event-info">
            <h3>{event.title}</h3>
            <p className="event-type">{event.type}</p>
            <p>{event.description}</p>
            <div className="event-price">₹{event.price}</div>
          </div>
        </div>
      ))}
    </div>
    <button disabled={!value} onClick={nextStep} className="wizard-btn">Next</button>
    <button onClick={prevStep} className="wizard-btn">Back</button>
  </div>
);

export default SelectEvent;
