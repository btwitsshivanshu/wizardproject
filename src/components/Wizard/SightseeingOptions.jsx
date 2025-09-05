import React from 'react';

const sightseeingData = [
  { id: 'sight1', title: 'Mumbai City Tour', description: 'Explore the best of Mumbai in a day.', price: 1200 , image: 'https://www.fabcars.in/assets/images/blog/book-private-sightseeing-tours-in-mumbai-body.webp' },
  { id: 'sight2', title: 'Goa Beach Hopping', description: 'Visit the most popular beaches in Goa.', price: 900,  image: 'https://hblimg.mmtcdn.com/content/hubble/img/destimg/mmt/destination/m_goa_main_tv_destination_img_1_l_759_1138.jpg' },
  { id: 'sight3', title: 'Delhi Heritage Walk', description: 'Discover the history and culture of Delhi.', price: 700,  image: 'https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/sites/1/2014/11/27130254/270117_DelhiHeritageWalks.jpg' }
];

const SightseeingOptions = ({prevStep, nextStep, handleChange, value }) => (
  <div className="wizard-step">
    <h2>Select Sightseeing Tour</h2>
    <div className="event-list">
      {sightseeingData.map(option => (
        <div
          key={option.id}
          className={`event-card${value === option.id ? ' selected' : ''}`}
          onClick={() => handleChange('sightseeing', option.id)}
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

export default SightseeingOptions;
