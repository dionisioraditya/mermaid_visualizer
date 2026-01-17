import React from 'react';

const Editor = ({ code, setCode }) => {
  return (
    <div className="editor-container glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="panel-header" style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Code Editor
        </h3>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter Mermaid code here..."
        style={{
          flex: 1,
          width: '100%',
          backgroundColor: 'transparent',
          color: 'var(--mono-font)',
          fontFamily: 'var(--mono-font)',
          fontSize: '0.9rem',
          padding: '1rem',
          border: 'none',
          resize: 'none',
          outline: 'none',
          lineHeight: '1.6'
        }}
        spellCheck="false"
      />
    </div>
  );
};

export default Editor;
