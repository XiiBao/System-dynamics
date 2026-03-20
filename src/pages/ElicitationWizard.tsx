import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Step1_Elements from '../components/Step1_Elements';
import Step2_CausalLinks from '../components/Step2_CausalLinks';
import Step3_FeedbackLoops from '../components/Step3_FeedbackLoops';
import Step4_Quantities from '../components/Step4_Quantities';
import Step5_Narratives from '../components/Step5_Narratives';
import StepIndicator from '../components/StepIndicator';
import '../styles/ElicitationWizard.css';

interface ProjectData {
  name: string;
  description: string;
  elements: string[];
  causalLinks: Array<{ source: string; target: string; type: string; delay?: string }>;
  feedbackLoops: Array<{ name: string; variables: string[] }>;
  quantities: Array<{ variable: string; behavior: string; driver: string }>;
  narratives: Array<{ scenario: string; description: string }>;
}

interface ElicitationWizardProps {
  setProjectData: (data: ProjectData) => void;
}

const ElicitationWizard: React.FC<ElicitationWizardProps> = ({ setProjectData }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [projectData, setLocalProjectData] = useState<ProjectData>({
    name: '',
    description: '',
    elements: [],
    causalLinks: [],
    feedbackLoops: [],
    quantities: [],
    narratives: [],
  });

  const handleStepChange = (stepData: any) => {
    setLocalProjectData({ ...projectData, ...stepData });
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    setProjectData(projectData);
    navigate('/results');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1_Elements 
            data={projectData} 
            onChange={handleStepChange}
          />
        );
      case 2:
        return (
          <Step2_CausalLinks 
            data={projectData} 
            onChange={handleStepChange}
          />
        );
      case 3:
        return (
          <Step3_FeedbackLoops 
            data={projectData} 
            onChange={handleStepChange}
          />
        );
      case 4:
        return (
          <Step4_Quantities 
            data={projectData} 
            onChange={handleStepChange}
          />
        );
      case 5:
        return (
          <Step5_Narratives 
            data={projectData} 
            onChange={handleStepChange}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="wizard-container">
      <header className="wizard-header">
        <h1>Build Your System Model</h1>
        <StepIndicator currentStep={currentStep} totalSteps={5} />
      </header>

      <main className="wizard-content">
        <div className="step-content">
          {renderStep()}
        </div>

        <div className="wizard-controls">
          <button 
            className="btn-previous"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            ← Previous
          </button>

          {currentStep < 5 ? (
            <button 
              className="btn-next"
              onClick={handleNext}
            >
              Next →
            </button>
          ) : (
            <button 
              className="btn-complete"
              onClick={handleComplete}
            >
              View Results
            </button>
          )}
        </div>

        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          ></div>
        </div>
      </main>
    </div>
  );
};

export default ElicitationWizard;