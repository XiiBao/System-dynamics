import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/WelcomePage.css';

const WelcomePage: React.FC = () => {
  const navigate = useNavigate();
  const [expandedCard, setExpandedCard] = React.useState<number | null>(null);

  return (
    <div className="welcome-container">
      <header className="welcome-header">
        <h1>System Dynamics Knowledge Elicitation</h1>
        <p>Build a model of your system in simple steps</p>
      </header>

      <main className="welcome-content">
        <section className="intro-section">
          <h2>What is this tool?</h2>
          <p>
            This tool helps you describe your industry process or challenge by capturing:
          </p>
          <ul className="feature-list">
            <li><strong>Key Elements:</strong> Resources, actors, and variables in your system</li>
            <li><strong>Causal Relationships:</strong> How one thing influences another</li>
            <li><strong>Feedback Loops:</strong> Cycles and repeating influences</li>
            <li><strong>System Behavior:</strong> How quantities change over time and why</li>
          </ul>
        </section>

        <section className="sd-info-section">
          <h2>What is System Dynamics?</h2>
          <p className="sd-subtitle">
            A way of thinking about complex systems and how they change over time
          </p>

          {/* Core Principles as Interactive Cards */}
          <div className="sd-principles-grid">
            <div 
              className="principle-card"
              onMouseEnter={() => setExpandedCard(0)}
              onMouseLeave={() => setExpandedCard(null)}
            >
              <div>
                <div className="principle-icon">🔍</div>
                <h3>Whole System View</h3>
              </div>
              <p>
                Look at the complete system, not just isolated parts. 
                Changes in one area affect many others in unexpected ways.
              </p>
            </div>

            <div 
              className="principle-card"
              onMouseEnter={() => setExpandedCard(1)}
              onMouseLeave={() => setExpandedCard(null)}
            >
              <div>
                <div className="principle-icon">⏱️</div>
                <h3>Behavior Over Time</h3>
              </div>
              <p>
                Understand how complex systems evolve and change. 
                Systems don't stay static—they grow, decline, or oscillate.
              </p>
            </div>

            <div 
              className="principle-card"
              onMouseEnter={() => setExpandedCard(2)}
              onMouseLeave={() => setExpandedCard(null)}
            >
              <div>
                <div className="principle-icon">🔄</div>
                <h3>Feedback Loops</h3>
              </div>
              <p>
                Effects circle back to causes. Some loops amplify change (reinforcing), 
                others balance it (balancing).
              </p>
            </div>

            <div 
              className="principle-card"
              onMouseEnter={() => setExpandedCard(3)}
              onMouseLeave={() => setExpandedCard(null)}
            >
              <div>
                <div className="principle-icon">⚡</div>
                <h3>Non-linearity & Time Lags</h3>
              </div>
              <p>
                Small changes can cause big effects. Delays between cause and effect 
                create unexpected system behavior.
              </p>
            </div>
          </div>

          {/* Interactive Example */}
          <div className="sd-example-section">
            <h3>💡 Real-World Example: Inventory Management</h3>
            
            <div className="example-container">
              <div className="example-text">
                <h4>The Problem:</h4>
                <p>
                  <strong>Simple thinking:</strong> "Demand is high, so produce more"
                </p>
                <p>
                  But this ignores feedback loops and delays...
                </p>
                <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
                  <li>High demand → Order more raw materials</li>
                  <li>But suppliers have a <strong>2-week delivery delay</strong></li>
                  <li>While waiting, you lose patience and order MORE</li>
                  <li>Supplies arrive suddenly → overstock → waste</li>
                </ul>
              </div>

              <div className="sd-diagram">
                <div className="diagram-title">Feedback Loop at Work</div>
                <div className="feedback-loop-diagram">
                  <div className="loop-element">Demand ↑</div>
                  <div className="loop-arrow">→</div>
                  <div className="loop-element">Order More</div>
                  <div className="loop-arrow">→</div>
                  <div className="loop-element">Delay (2wks)</div>
                  <div className="loop-arrow">→</div>
                  <div className="loop-element">Overstock</div>
                  <div className="loop-arrow">↻</div>
                </div>
                <p style={{ marginTop: '20px', color: '#666', fontSize: '14px', textAlign: 'center' }}>
                  ↻ This feedback creates oscillation and waste!
                </p>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="sd-comparison">
              <h4>Traditional Thinking vs. System Dynamics</h4>
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Aspect</th>
                    <th>Traditional View</th>
                    <th>System Dynamics View</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Focus</td>
                    <td>Individual parts or events</td>
                    <td>Connections between parts</td>
                  </tr>
                  <tr>
                    <td>Time</td>
                    <td>Short-term: "What is happening <b>now</b>"</td>
                    <td>Long-term: "How will this unfold over <b>months</b>?"</td>
                  </tr>
                  <tr>
                    <td>Cause & Effect</td>
                    <td><b>Direct and immediate</b>: A causes B</td>
                    <td><b>Indirect and delayed</b>: A causes B, which eventually loops back to A.</td>
                  </tr>
                  <tr>
                    <td>Solutions</td>
                    <td>Fix the problem <b>symptom</b> (the fire)</td>
                    <td>Fix the <b>underlying structure</b> (the cause of the spark)</td>
                  </tr>
                  <tr>
                    <td>Unintended Consequences</td>
                    <td>Often ignored or seen as "bad luck"</td>
                    <td><b>Explicitly explored</b> or mapped out</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="key-takeaways">
            <h4>🎯 Key Takeaways</h4>
            <ul className="takeaways-list">
              <li>
                <strong>Systems are interconnected:</strong> Changes in one variable ripple through the system
              </li>
              <li>
                <strong>Time matters:</strong> Delays and time lags create surprising behaviors
              </li>
              <li>
                <strong>Feedback loops drive behavior:</strong> Not just external forces
              </li>
              <li>
                <strong>Non-linearity is common:</strong> Small changes can cause big effects
              </li>
              <li>
                <strong>Better decisions come from understanding structure:</strong> Not just analyzing isolated facts
              </li>
            </ul>
          </div>
        </section>

        <section className="concepts-section">
          <h2>Key Concepts</h2>
          <div className="concepts-grid">
            <div className="concept-card">
              <div className="concept-icon">📦</div>
              <h3>Stock</h3>
              <p>Something that accumulates (inventory, employees, customers)</p>
            </div>
            <div className="concept-card">
              <div className="concept-icon">➡️</div>
              <h3>Flow</h3>
              <p>Rate of change (hiring, sales, production)</p>
              <p>Inflow increase your stock and outflow decrease your stock</p>
            </div>
            <div className="concept-card">
              <div className="concept-icon">🔗</div>
              <h3>Causal Link</h3>
              <p>One thing affects another (price affects demand)</p>
            </div>
            <div className="concept-card">
              <div className="concept-icon">🔄</div>
              <h3>Feedback Loop</h3>
              <p>Cycles of influence</p>
              <p><b>Reinforcing loop</b> (Positive feedback): self-reinforcing and generate exponential growth (higher sales → more profit → more investment)</p>
              <p><b>Balancing loop</b> (Negative feedback): goal-seeking and attempt to maintain equilibrium (higher population → more death → less population)</p>
            </div>
            <div className="concept-card">
              <div className="concept-icon">⏳</div>
              <h3>Delay</h3>
              <p>Effects that appear later</p>
              <p>E.g. supply chain delays, training delays etc – it explain why policies produce surprising results months or years later</p>
            </div>
          </div>
        </section>

        <section className="example-section">
          <h2>Example: Coffee Shop</h2>
          <p>
            In a coffee shop, more customers increases revenue, which allows hiring more staff,
            which improves service quality, which attracts more customers. This is a positive feedback loop!
          </p>
        </section>

        <button 
          className="start-button"
          onClick={() => navigate('/elicit')}
        >
          Start Building Your Model
        </button>
      </main>
    </div>
  );
};

export default WelcomePage;