import React, { useState } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import './App.css';

const DEFAULT_CODE = `graph TD
  A[Start] --> B{Is it working?}
  B -- Yes --> C[Great!]
  B -- No --> D[Debug]`;

function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [isEditorVisible, setIsEditorVisible] = useState(true);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Mermaid<span style={{ color: 'var(--accent-primary)' }}>Visualizer</span></h1>
        <div className="header-actions">
          <button
            onClick={() => setIsEditorVisible(!isEditorVisible)}
            className="btn-secondary"
            style={{ marginRight: '0.5rem' }}
          >
            {isEditorVisible ? 'Hide Editor' : 'Show Editor'}
          </button>
        </div>
      </header>

      <main className="main-content">
        {isEditorVisible && (
          <div className="panel-wrapper" style={{ flex: '0 0 40%' }}>
            <Editor code={code} setCode={setCode} />
          </div>
        )}
        <div className="panel-wrapper" style={{ flex: 1 }}>
          <Preview code={code} />
        </div>
      </main>
    </div>
  );
}

export default App;
