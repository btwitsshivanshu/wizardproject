import React from 'react';

const EnterDetails = ({ nextStep, prevStep, handleChange, name, email,age,Previll,Tenure}) => (
  <div className="wizard-step">
    <h2>Enter Your Details</h2>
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
      type="Number" 
      placeholder='Age'
      value={age}
      onChange={e=> handleChange('age',e.target.value)}
    />
    <input 
      type="text" 
      placeholder='Previous Illness-Yes/No'
      value={Previll}
      onChange={e=> handleChange('Previll',e.target.value)}
    />
    <input 
      type="Number" 
      placeholder='Tenure in Years'
      value={Tenure}
      onChange={e=> handleChange('Tenure',e.target.value)}
    />
    <div className="wizard-actions">
      <button onClick={prevStep} className="wizard-btn">Back</button>
      <button disabled={!name || !email} onClick={nextStep} className="wizard-btn">Next</button>
    </div>
  </div>
);

export default EnterDetails;
