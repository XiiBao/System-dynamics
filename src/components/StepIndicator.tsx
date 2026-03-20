import React from 'react';
import '../styles/StepIndicator.css';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  const steps = [
    { number: 1, title: 'Elements', icon: '📦' },
    { number: 2, title: 'Causal Links', icon: '🔗' },
    { number: 3, title: 'Feedback Loops', icon: '🔄' },
    { number: 4, title: 'Quantities', icon: '📊' },
    { number: 5, title: 'Narratives', icon: '📖' }
  ];

  return (
    <div className="step-indicator">
      {steps.map((step) => (
        <div
          key={step.number}
          className={`step-circle ${
            step.number <= currentStep ? 'active' : ''
          } ${step.number === currentStep ? 'current' : ''}`}
        >
          <div className="step-number">{step.icon}</div>
          <div className="step-title">{step.title}</div>
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;