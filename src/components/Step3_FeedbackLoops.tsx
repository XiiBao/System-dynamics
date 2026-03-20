import React, { useState } from 'react';
import '../styles/StepComponents.css';

interface Step3Props {
  data: any;
  onChange: (data: any) => void;
}

const Step3_FeedbackLoops: React.FC<Step3Props> = ({ data, onChange }) => {
  const [loopName, setLoopName] = useState('');
  const [selectedVars, setSelectedVars] = useState<string[]>([]);

  const addLoop = () => {
    if (loopName && selectedVars.length >= 2) {
      onChange({
        feedbackLoops: [
          ...data.feedbackLoops,
          { name: loopName, variables: selectedVars }
        ]
      });
      setLoopName('');
      setSelectedVars([]);
    }
  };

  const toggleVariable = (variable: string) => {
    setSelectedVars(prev =>
      prev.includes(variable)
        ? prev.filter(v => v !== variable)
        : [...prev, variable]
    );
  };

  const removeLoop = (loopName: string) => {
    onChange({
      feedbackLoops: data.feedbackLoops.filter((l: any) => l.name !== loopName)
    });
  };

  return (
    <div className="step-card">
      <h2>Step 3: Feedback Loops</h2>
      <p className="step-description">
        Are there cycles where effects circle back to causes? 
        Feedback loops create self-reinforcing or self-correcting behavior.
      </p>

      <div className="loop-input-section">
        <label htmlFor="loop-name">Loop Name:</label>
        <input
          id="loop-name"
          type="text"
          placeholder="e.g., 'Growth Loop', 'Quality Cycle'"
          value={loopName}
          onChange={(e) => setLoopName(e.target.value)}
          className="text-input"
        />
      </div>

      <div className="loop-selection">
        <label>Select variables in the loop (minimum 2):</label>
        <div className="loop-checkboxes">
          {data.elements.map((element: string) => (
            <label key={element} className="checkbox-label">
              <input
                type="checkbox"
                checked={selectedVars.includes(element)}
                onChange={() => toggleVariable(element)}
              />
              <span>{element}</span>
            </label>
          ))}
        </div>
      </div>

      <button 
        className="btn-primary"
        onClick={addLoop}
        disabled={!loopName || selectedVars.length < 2}
      >
        + Add Feedback Loop
      </button>

      <div className="loops-list">
        <h3>Feedback Loops ({data.feedbackLoops.length}):</h3>
        {data.feedbackLoops.length === 0 ? (
          <p className="empty-state">No loops identified yet...</p>
        ) : (
          <div className="loop-cards">
            {data.feedbackLoops.map((loop: any, idx: number) => (
              <div key={idx} className="loop-card">
                <div className="loop-name">{loop.name}</div>
                <div className="loop-vars">
                  {loop.variables.join(' → ')} → (back to {loop.variables[0]})
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => removeLoop(loop.name)}
                >
                  ✕ Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="feedback-types">
        <h3>Types of Feedback Loops:</h3>
        <div className="type-card">
          <h4>🔼 Reinforcing (Positive)</h4>
          <p>Effects amplify the cause → exponential growth or collapse</p>
          <p className="example">Example: More sales → More profit → More investment → Even more sales</p>
        </div>
        <div className="type-card">
          <h4>🔄 Stabilizing (Negative)</h4>
          <p>Effects counteract the cause → system seeks balance</p>
          <p className="example">Example: Too many customers → Longer wait times → Fewer new customers</p>
        </div>
      </div>

      <div className="tips-box">
        <p><strong>💡 How to identify loops:</strong></p>
        <ul>
          <li>Follow one variable → see what it affects → follow those effects back</li>
          <li>Look for variables that influence themselves (indirectly)</li>
          <li>Name loops based on their effect: "Growth Loop", "Learning Loop"</li>
        </ul>
      </div>
    </div>
  );
};

export default Step3_FeedbackLoops;