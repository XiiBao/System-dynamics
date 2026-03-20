import React, { useState } from 'react';
import CausalDiagram from './CausalDiagram';
import '../styles/StepComponents.css';

interface Step2Props {
  data: any;
  onChange: (data: any) => void;
}

const Step2_CausalLinks: React.FC<Step2Props> = ({ data, onChange }) => {
  const [sourceElement, setSourceElement] = useState('');
  const [targetElement, setTargetElement] = useState('');
  const [relationshipType, setRelationshipType] = useState('increases');
  const [delay, setDelay] = useState('');

  const addCausalLink = () => {
    if (sourceElement && targetElement && sourceElement !== targetElement) {
      const newLink = {
        source: sourceElement,
        target: targetElement,
        type: relationshipType,
        ...(delay && { delay })
      };

      const linkExists = data.causalLinks.some(
        (link: any) => link.source === sourceElement && link.target === targetElement
      );

      if (!linkExists) {
        onChange({
          causalLinks: [...data.causalLinks, newLink]
        });
        setSourceElement('');
        setTargetElement('');
        setRelationshipType('increases');
        setDelay('');
      }
    }
  };

  const removeLink = (source: string, target: string) => {
    onChange({
      causalLinks: data.causalLinks.filter(
        (link: any) => !(link.source === source && link.target === target)
      )
    });
  };

  return (
    <div className="step-card">
      <h2>Step 2: Causal Relationships</h2>
      <p className="step-description">
        How do the elements influence each other? Draw connections between variables.
      </p>

      <div className="two-column-layout">
        <div className="left-column">
          <div className="input-section">
            <label htmlFor="source">What causes change? (Source):</label>
            <select
              id="source"
              value={sourceElement}
              onChange={(e) => setSourceElement(e.target.value)}
              className="select-input"
            >
              <option value="">-- Select --</option>
              {data.elements.map((element: string) => (
                <option key={element} value={element}>{element}</option>
              ))}
            </select>
          </div>

          <div className="input-section">
            <label htmlFor="relationship">Relationship Type:</label>
            <select
              id="relationship"
              value={relationshipType}
              onChange={(e) => setRelationshipType(e.target.value)}
              className="select-input"
            >
              <option value="increases">Increases →</option>
              <option value="decreases">Decreases →</option>
              <option value="delays">Causes with delay</option>
              <option value="amplifies">Amplifies</option>
            </select>
          </div>

          <div className="input-section">
            <label htmlFor="target">What is affected? (Target):</label>
            <select
              id="target"
              value={targetElement}
              onChange={(e) => setTargetElement(e.target.value)}
              className="select-input"
            >
              <option value="">-- Select --</option>
              {data.elements.map((element: string) => (
                <option key={element} value={element}>{element}</option>
              ))}
            </select>
          </div>

          <div className="input-section">
            <label htmlFor="delay">Time Delay (optional):</label>
            <input
              id="delay"
              type="text"
              placeholder="e.g., '2 weeks', 'immediate'"
              value={delay}
              onChange={(e) => setDelay(e.target.value)}
              className="text-input"
            />
          </div>

          <button 
            className="btn-primary"
            onClick={addCausalLink}
          >
            + Add Causal Link
          </button>

          <div className="links-list">
            <h3>Causal Links ({data.causalLinks.length}):</h3>
            {data.causalLinks.length === 0 ? (
              <p className="empty-state">No links added yet...</p>
            ) : (
              <ul className="links-display">
                {data.causalLinks.map((link: any, idx: number) => (
                  <li key={idx} className="link-item">
                    <span className="link-text">
                      {link.source} {link.type === 'increases' ? '→' : '⇢'} {link.target}
                      {link.delay && ` (${link.delay})`}
                    </span>
                    <button 
                      className="remove-btn"
                      onClick={() => removeLink(link.source, link.target)}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="right-column">
          <CausalDiagram 
            elements={data.elements}
            links={data.causalLinks}
          />
        </div>
      </div>

      <div className="tips-box">
        <p><strong>💡 Example:</strong></p>
        <p>If you have "Customer Demand" → "Increases" → "Production"</p>
        <p>This means: higher demand leads to higher production.</p>
      </div>
    </div>
  );
};

export default Step2_CausalLinks;