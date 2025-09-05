import React, { useState } from 'react';
import ChooseService from './ChooseService';
import SelectEvent from './SelectEvent';
import InsuranceOptions from './InsuranceOptions';
import HotelOptions from './HotelOptions';
import TransferOptions from './TransferOptions';
import SightseeingOptions from './SightseeingOptions';
import EnterDetails from './EnterDetails';
import InsuranceDetails from './Insurancedetails';
import HotelDetails from './HotelDetails';
import TransferDetails from './TransferDetails';
import SightseeingDetails from './SightseeingDetails';
import ConfirmBooking from './ConfirmBooking';
import './Wizard.css';

const Wizard = () => {
  const [step, setStep] = useState(0);
  const [service, setService] = useState('');
  const [formData, setFormData] = useState({ event: '', insurance: '', hotel: '', transfer: '', sightseeing: '', name: '', email: '', passport: '', guests: '', nights: '', flight: '', date: '' });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };
  const handleService = (serviceId) => {
    setService(serviceId);
  };

  // Stepper labels based on service
  const getSteps = () => {
    switch (service) {
      case 'tickets':
        return ['Choose Service', 'Select Event', 'Enter Details', 'Confirm'];
      case 'insurance':
        return ['Choose Service', 'Select Insurance', 'Enter Details', 'Confirm'];
      case 'hotels':
        return ['Choose Service', 'Select Hotel', 'Enter Details', 'Confirm'];
      case 'transfers':
        return ['Choose Service', 'Select Transfer', 'Enter Details', 'Confirm'];
      case 'sightseeing':
        return ['Choose Service', 'Select Sightseeing', 'Enter Details', 'Confirm'];
      default:
        return ['Choose Service'];
    }
  };
  const steps = getSteps();

  return (
    <div className="wizard-container">
      <div className="wizard-steps">
        <div className="wizard-steps-bar-bg" />
        {steps.map((label, idx) => (
          <div key={label} className={`wizard-step-indicator${step === idx ? ' active' : ''}`}>
            <div className="wizard-step-circle">{idx + 1}</div>
            <div className="wizard-step-label">{label}</div>
          </div>
        ))}
      </div>
      {step === 0 && (
        <ChooseService nextStep={nextStep} handleService={handleService} />
      )}
      {service === 'tickets' && step === 1 && (
        <SelectEvent nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} value={formData.event} />
      )}
      {service === 'tickets' && step === 2 && (
        <EnterDetails nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} name={formData.name} email={formData.email} />
      )}
      {service === 'tickets' && step === 3 && (
        <ConfirmBooking prevStep={prevStep} formData={formData} service={service} />
      )}

      {service === 'insurance' && step === 1 && (
        <InsuranceOptions nextStep={nextStep}  prevStep={prevStep} handleChange={handleChange} value={formData.insurance} />
      )}
      {service === 'insurance' && step === 2 && (
        <InsuranceDetails nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} name={formData.name} email={formData.email} passport={formData.passport} />
      )}
      {service === 'insurance' && step === 3 && (
        <ConfirmBooking prevStep={prevStep} formData={formData} service={service} />
      )}

      {service === 'hotels' && step === 1 && (
        <HotelOptions nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} value={formData.hotel} />
      )}
      {service === 'hotels' && step === 2 && (
        <HotelDetails nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} name={formData.name} email={formData.email} guests={formData.guests} nights={formData.nights} />
      )}
      {service === 'hotels' && step === 3 && (
        <ConfirmBooking prevStep={prevStep} formData={formData} service={service} />
      )}

      {service === 'transfers' && step === 1 && (
        <TransferOptions nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} value={formData.transfer} />
      )}
      {service === 'transfers' && step === 2 && (
        <TransferDetails nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} name={formData.name} email={formData.email} flight={formData.flight} />
      )}
      {service === 'transfers' && step === 3 && (
        <ConfirmBooking prevStep={prevStep} formData={formData} service={service} />
      )}

      {service === 'sightseeing' && step === 1 && (
        <SightseeingOptions nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} value={formData.sightseeing} />
      )}
      {service === 'sightseeing' && step === 2 && (
        <SightseeingDetails nextStep={nextStep} prevStep={prevStep} handleChange={handleChange} name={formData.name} email={formData.email} date={formData.date} />
      )}
      {service === 'sightseeing' && step === 3 && (
        <ConfirmBooking prevStep={prevStep} formData={formData} service={service} />
      )}
    </div>
  );
};

export default Wizard;
