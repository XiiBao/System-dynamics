import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import '../styles/ResultsPage.css';

interface ResultsPageProps {
  projectData: any;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ projectData }) => {
  const navigate = useNavigate();
  const reportRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;

    const canvas = await html2canvas(reportRef.current);
    const pdf = new jsPDF();
    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', 10, 10, 190, 280);
    pdf.save(`${projectData?.name || 'model'}-report.pdf`);
  };

  const handleDownloadJSON = () => {
    const dataStr = JSON.stringify(projectData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${projectData?.name || 'model'}.json`;
    link.click();
  };

  const handleDownloadCSV = () => {
    let csv = 'System Dynamics Model Export\n\n';
    
    csv += 'ELEMENTS\n';
    projectData?.elements?.forEach((el: string) => {
      csv += `${el}\n`;
    });
    
    csv += '\nCAUSAL LINKS\n';
    csv += 'Source,Target,Type,Delay\n';
    projectData?.causalLinks?.forEach((link: any) => {
      csv += `${link.source},${link.target},${link.type},${link.delay || 'none'}\n`;
    });
    
    csv += '\nFEEDBACK LOOPS\n';
    csv += 'Loop Name,Variables\n';
    projectData?.feedbackLoops?.forEach((loop: any) => {
      csv += `${loop.name},"${loop.variables.join(' → ')}"\n`;
    });
    
    csv += '\nQUANTITIES\n';
    csv += 'Variable,Behavior,Driver\n';
    projectData?.quantities?.forEach((q: any) => {
      csv += `${q.variable},${q.behavior},"${q.driver}"\n`;
    });

    const dataBlob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${projectData?.name || 'model'}.csv`;
    link.click();
  };

  if (!projectData) {
    return (
      <div className="results-container">
        <div className="error-state">
          <h2>No Project Data</h2>
          <p>Please complete the elicitation wizard first.</p>
          <button onClick={() => navigate('/elicit')} className="btn-primary">
            Start Elicitation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <header className="results-header">
        <h1>Knowledge Elicitation Results</h1>
        <p className="project-name">{projectData.name || 'Untitled Project'}</p>
      </header>

      <div className="results-controls">
        <button className="btn-export" onClick={handleDownloadJSON}>
          📥 Export as JSON
        </button>
        <button className="btn-export" onClick={handleDownloadCSV}>
          📥 Export as CSV
        </button>
        <button className="btn-export" onClick={handleDownloadPDF}>
          📥 Export as PDF
        </button>
        <button className="btn-restart" onClick={() => navigate('/')}>
          🔄 Start New Project
        </button>
      </div>

      <div className="results-content" ref={reportRef}>
        {/* Project Overview */}
        <section className="results-section">
          <h2>Project Overview</h2>
          <div className="overview-box">
            <h3>{projectData.name}</h3>
            <p>{projectData.description}</p>
          </div>
        </section>

        {/* System Elements */}
        <section className="results-section">
          <h2>System Elements</h2>
          <div className="elements-summary">
            <p className="count">Total Elements: {projectData.elements.length}</p>
            <div className="element-grid">
              {projectData.elements.map((element: string) => (
                <div key={element} className="element-badge">
                  {element}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Causal Relationships */}
        <section className="results-section">
          <h2>Causal Relationships</h2>
          <div className="causal-summary">
            <p className="count">Total Relationships: {projectData.causalLinks.length}</p>
            <div className="causal-table">
              <table>
                <thead>
                  <tr>
                    <th>Source</th>
                    <th>Relationship</th>
                    <th>Target</th>
                    <th>Delay</th>
                  </tr>
                </thead>
                <tbody>
                  {projectData.causalLinks.map((link: any, idx: number) => (
                    <tr key={idx}>
                      <td>{link.source}</td>
                      <td>{link.type}</td>
                      <td>{link.target}</td>
                      <td>{link.delay || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Feedback Loops */}
        {projectData.feedbackLoops && projectData.feedbackLoops.length > 0 && (
          <section className="results-section">
            <h2>Feedback Loops</h2>
            <div className="loops-summary">
              <p className="count">Total Loops: {projectData.feedbackLoops.length}</p>
              {projectData.feedbackLoops.map((loop: any, idx: number) => (
                <div key={idx} className="loop-summary">
                  <h4>{loop.name}</h4>
                  <p>{loop.variables.join(' → ')} (→ {loop.variables[0]})</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quantity Descriptions */}
        {projectData.quantities && projectData.quantities.length > 0 && (
          <section className="results-section">
            <h2>Variable Behaviors</h2>
            <div className="quantities-summary">
              <p className="count">Total Variables Described: {projectData.quantities.length}</p>
              {projectData.quantities.map((q: any, idx: number) => (
                <div key={idx} className="quantity-summary">
                  <h4>{q.variable}</h4>
                  <p><strong>Behavior:</strong> {q.behavior}</p>
                  <p><strong>Driver:</strong> {q.driver}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Narratives */}
        {projectData.narratives && projectData.narratives.length > 0 && (
          <section className="results-section">
            <h2>System Narratives</h2>
            <div className="narratives-summary">
              <p className="count">Total Scenarios: {projectData.narratives.length}</p>
              {projectData.narratives.map((n: any, idx: number) => (
                <div key={idx} className="narrative-summary">
                  <h4>{n.scenario}</h4>
                  <p>{n.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Model Statistics */}
        <section className="results-section model-stats">
          <h2>Model Statistics</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-number">{projectData.elements.length}</div>
              <div className="stat-label">Variables</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">{projectData.causalLinks.length}</div>
              <div className="stat-label">Relationships</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">{projectData.feedbackLoops?.length || 0}</div>
              <div className="stat-label">Feedback Loops</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">{projectData.narratives?.length || 0}</div>
              <div className="stat-label">Scenarios</div>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="results-section next-steps">
          <h2>Next Steps</h2>
          <div className="steps-list">
            <div className="step-item">
              <h4>1. Validate with Experts</h4>
              <p>Share this model with domain experts to verify accuracy and completeness.</p>
            </div>
            <div className="step-item">
              <h4>2. Build Simulation</h4>
              <p>Use this knowledge to build a formal System Dynamics simulation in Vensim, Insight Maker, or AnyLogic.</p>
            </div>
            <div className="step-item">
              <h4>3. Test Scenarios</h4>
              <p>Run the simulation with different assumptions to understand system behavior under various conditions.</p>
            </div>
            <div className="step-item">
              <h4>4. Identify Interventions</h4>
              <p>Use the model to explore potential policies or strategies that improve system performance.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ResultsPage;