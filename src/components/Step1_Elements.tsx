import React, { useState } from 'react';
import '../styles/StepComponents.css';

interface Step1Props {
  data: any;
  onChange: (data: any) => void;
}

const Step1_Elements: React.FC<Step1Props> = ({ data, onChange }) => {
  const [newElement, setNewElement] = useState('');
  const suggestedElements = [
    'Inventory', 'Employees', 'Customers', 'Revenue', 
    'Demand', 'Supply', 'Costs', 'Production', 'Quality'
  ];

  const addElement = (element: string) => {
    if (element && !data.elements.includes(element)) {
      onChange({
        elements: [...data.elements, element]
      });
      setNewElement('');
    }
  };

  const removeElement = (element: string) => {
    onChange({
      elements: data.elements.filter((e: string) => e !== element)
    });
  };

  return (
    <div className="step-card">
      <h2>Step 1: Key System Elements</h2>
      <p className="step-description">
        What are the main things (resources, actors, measures) in your system?
      </p>

      <div className="input-section">
        <label htmlFor="project-name">Project/System Name:</label>
        <input
          id="project-name"
          type="text"
          placeholder="e.g., Manufacturing Supply Chain"
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          className="text-input"
        />
      </div>

      <div className="input-section">
        <label htmlFor="project-desc">Brief Description:</label>
        <textarea
          id="project-desc"
          placeholder="Describe your system in a few sentences..."
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          className="text-input"
          rows={3}
        />
      </div>

      <div className="element-input">
        <input
          type="text"
          placeholder="Enter a key element (e.g., 'Inventory', 'Employees')"
          value={newElement}
          onChange={(e) => setNewElement(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              addElement(newElement);
            }
          }}
          className="text-input"
        />
        <button 
          className="btn-add"
          onClick={() => addElement(newElement)}
        >
          + Add Element
        </button>
      </div>

      <div className="suggestions">
        <p className="label">💡 Suggested Elements:</p>
        <div className="suggestion-chips">
          {suggestedElements.map((element) => (
            <button
              key={element}
              className="chip"
              onClick={() => addElement(element)}
              disabled={data.elements.includes(element)}
            >
              {element}
            </button>
          ))}
        </div>
      </div>

      <div className="elements-list">
        <h3>Your Elements ({data.elements.length}):</h3>
        {data.elements.length === 0 ? (
          <p className="empty-state">Add elements to get started...</p>
        ) : (
          <div className="element-tags">
            {data.elements.map((element: string) => (
              <div key={element} className="element-tag">
                {element}
                <button 
                  className="remove-btn"
                  onClick={() => removeElement(element)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="tips-box">
        <p><strong>💡 Tips:</strong></p>
        <ul>
          <li>Include things that change or accumulate (stocks like inventory)</li>
          <li>Include flows (hiring, sales, production)</li>
          <li>Include external factors that drive change (market demand, costs)</li>
        </ul>
      </div>
    </div>
  );
};

export default Step1_Elements;