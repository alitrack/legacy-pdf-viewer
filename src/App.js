import React from 'react';
import PDFViewer from './PDFViewer';
import './App.css';

function App() {
  return (
    <div className="App">
      <div style={{ marginBottom: '50px' }}>
        <h2>PDF Viewer (No Iframe)</h2>
        <PDFViewer />
      </div>
    </div>
  );
}

export default App;
