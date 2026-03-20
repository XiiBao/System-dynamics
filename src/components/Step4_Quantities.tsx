import React, { useState } from 'react';
import '../styles/StepComponents.css';

interface Step4Props {
  data: any;
  onChange: (data: any) => void;
}

const Step4_Quantities: React.FC<Step4Props> = ({ data, onChange }) => {
  const [selectedVar, setSelectedVar] = useState('');
  const [behavior, setBehavior] = useState('increases');
  const [driver, setDriver] = useState('');

  const addQuantity = () => {
    if (selectedVar && driver) {
      const exists = data.quantities.some(
        (q: any) => q.variable === selectedVar
      );
      if (!exists) {
        onChange({
          quantities: [
            ...data.quantities,
            { variable: selectedVar, behavior, driver }
          ]
        });
        setSelectedVar('');
        setBehavior('increases');
        setDriver('');
      }
    }
  };

  const removeQuantity = (variable: string) => {
    onChange({
      quantities: data.quantities.filter((q: any) => q.variable !== variable)
    });
  };

  return (
    <div className="step-card">
      <h2>Step 4: How Quantities Change</h2>
      <p className="step-description">
        For key variables, describe how they change over time and what drives those changes.
      </p>

      <div className="quantity-input-section">
        <label htmlFor="variable">Which variable changes?</label>
        <select
          id="variable"
          value={selectedVar}
          onChange={(e) => setSelectedVar(e.target.value)}
          className="select-input"
        >
          <option value="">-- Select --</option>
          {data.elements.map((element: string) => (
            <option key={element} value={element}>{element}</option>
          ))}
        </select>
      </div>

      <div className="quantity-input-section">
        <label htmlFor="behavior">How does it change?</label>
        <select
          id="behavior"
          value={behavior}
          onChange={(e) => setBehavior(e.target.value)}
          className="select-input"
        >
          <option value="increases">Increases over time</option>
          <option value="decreases">Decreases over time</option>
          <option value="fluctuates">Fluctuates/Oscillates</option>
          <option value="stabilizes">Stabilizes at a level</option>
          <option value="accelerates">Accelerates then levels off</option>
        </select>
      </div>

      <div className="quantity-input-section">
        <label htmlFor="driver">What drives this change?</label>
        <textarea
          id="driver"
          placeholder="Describe what causes this variable to change (e.g., 'Seasonal demand and production capacity')"
          value={driver}
          onChange={(e) => setDriver(e.target.value)}
          className="text-input"
          rows={3}
        />
      </div>

      <button 
        className="btn-primary"
        onClick={addQuantity}
        disabled={!selectedVar || !driver}
      >
        + Add Quantity Description
      </button>

      <div className="quantities-list">
        <h3>Quantity Descriptions ({data.quantities.length}):</h3>
        {data.quantities.length === 0 ? (
          <p className="empty-state">No quantities described yet...</p>
        ) : (
          <div className="quantity-cards">
            {data.quantities.map((q: any, idx: number) => (
              <div key={idx} className="quantity-card">
                <div className="quantity-var">
                  <strong>{q.variable}</strong>
                  <span className="behavior-badge">{q.behavior}</span>
                </div>
                <div className="quantity-driver">
                  <p><strong>Why:</strong> {q.driver}</p>
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => removeQuantity(q.variable)}
                >
                  ✕ Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="behavior-patterns">
        <h3>Common Behavior Patterns:</h3>
        <div className="pattern-grid">
          <div className="pattern-card">
            <div className="pattern-graph">📈</div>
            <h4>Exponential Growth</h4>
            <p>Rapid increase driven by positive feedback</p>
          </div>
          <div className="pattern-card">
            <div className="pattern-graph">📉</div>
            <h4>Decline/Depletion</h4>
            <p>Decrease due to consumption or outflows</p>
          </div>
          <div className="pattern-card">
            <div className="pattern-graph">〰️</div>
            <h4>Oscillation</h4>
            <p>Up and down cycles (delays + feedback)</p>
          </div>
          <div className="pattern-card">
            <div className="pattern-graph">→</div>
            <h4>Equilibrium</h4>
            <p>Stabilizes due to balancing feedback</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step4_Quantities;