import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import ElicitationWizard from './pages/ElicitationWizard';
import ResultsPage from './pages/ResultsPage';
import './styles/App.css';

interface ProjectData {
  name: string;
  description: string;
  elements: string[];
  causalLinks: Array<{ source: string; target: string; type: string; delay?: string }>;
  feedbackLoops: Array<{ name: string; variables: string[] }>;
  quantities: Array<{ variable: string; behavior: string; driver: string }>;
  narratives: Array<{ scenario: string; description: string }>;
}

function App() {
  const [projectData, setProjectData] = useState<ProjectData | null>(null);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route 
            path="/elicit" 
            element={<ElicitationWizard setProjectData={setProjectData} />} 
          />
          <Route 
            path="/results" 
            element={<ResultsPage projectData={projectData} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;