import React from 'react';
import ResumeSubmissionForm from './components/ResumeSubmissionForm';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Resume Submission Portal</h1>
        <p>Submit your resume and take the next step in your career</p>
      </header>
      <main className="app-main">
        <ResumeSubmissionForm />
      </main>
    </div>
  );
};

export default App;
