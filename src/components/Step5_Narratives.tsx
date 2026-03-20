import React, { useState } from 'react';
import '../styles/StepComponents.css';

interface Step5Props {
  data: any;
  onChange: (data: any) => void;
}

const Step5_Narratives: React.FC<Step5Props> = ({ data, onChange }) => {
  const [scenarioName, setScenarioName] = useState('');
  const [description, setDescription] = useState('');

  const addNarrative = () => {
    if (scenarioName && description) {
      onChange({
        narratives: [
          ...data.narratives,
          { scenario: scenarioName, description }
        ]
      });
      setScenarioName('');
      setDescription('');
    }
  };

  const removeNarrative = (scenario: string) => {
    onChange({
      narratives: data.narratives.filter((n: any) => n.scenario !== scenario)
    });
  };

  return (
    <div className="step-card">
      <h2>Step 5: System Narratives</h2>
      <p className="step-description">
        Describe realistic scenarios or stories about how your system behaves.
        These help explain the mechanisms you've identified.
      </p>

      <div className="narrative-input-section">
        <label htmlFor="scenario-name">Scenario Name:</label>
        <input
          id="scenario-name"
          type="text"
          placeholder="e.g., 'Demand Surge', 'Supply Crisis', 'Seasonal Pattern'"
          value={scenarioName}
          onChange={(e) => setScenarioName(e.target.value)}
          className="text-input"
        />
      </div>

      <div className="narrative-input-section">
        <label htmlFor="scenario-desc">Describe the Scenario:</label>
        <textarea
          id="scenario-desc"
          placeholder="Tell the story: What starts the chain of events? What happens next? How does it end up affecting the system?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="text-input"
          rows={5}
        />
      </div>

      <button 
        className="btn-primary"
        onClick={addNarrative}
        disabled={!scenarioName || !description}
      >
        + Add Narrative
      </button>

      <div className="narratives-list">
        <h3>System Stories ({data.narratives.length}):</h3>
        {data.narratives.length === 0 ? (
          <p className="empty-state">No narratives added yet...</p>
        ) : (
          <div className="narrative-cards">
            {data.narratives.map((n: any, idx: number) => (
              <div key={idx} className="narrative-card">
                <h4>{n.scenario}</h4>
                <p>{n.description}</p>
                <button 
                  className="remove-btn"
                  onClick={() => removeNarrative(n.scenario)}
                >
                  ✕ Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="narrative-templates">
        <h3>Narrative Templates:</h3>
        <div className="template-box">
          <h4>Normal Operations</h4>
          <p>
            "In normal times, [initial condition]. This leads to [consequence 1], 
            which causes [consequence 2]. The system settles into [equilibrium]."
          </p>
        </div>
        <div className="template-box">
          <h4>Crisis Scenario</h4>
          <p>
            "When [disruptive event] happens, [effect 1]. This triggers [feedback response], 
            leading to [escalation]. Without intervention, the system [outcome]."
          </p>
        </div>
        <div className="template-box">
          <h4>Growth Scenario</h4>
          <p>
            "Starting with [initial condition], [positive trigger] occurs. 
            This activates [reinforcing loop], causing [exponential growth]. 
            Eventually [limiting factor] constrains growth to [final state]."
          </p>
        </div>
      </div>

      <div className="tips-box">
        <p><strong>💡 Tips for Good Narratives:</strong></p>
        <ul>
          <li>Use concrete details and real examples from your domain</li>
          <li>Follow the causal chain: "because... then... so..."</li>
          <li>Include time dimension: "immediately", "within weeks", "gradually"</li>
          <li>Describe both intended and unintended consequences</li>
          <li>Link back to the elements and relationships you've identified</li>
        </ul>
      </div>
    </div>
  );
};

export default Step5_Narratives;