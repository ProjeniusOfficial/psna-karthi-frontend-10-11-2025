// frontend/src/App.jsx

import React from 'react';
import ApplicationForm from './ApplicationForm'; // Import the main form component

function App() {
  return (
    // The main container for your entire application
    <div className="App">
      {/* This renders the complete form with all its logic and styling */}
      <ApplicationForm />
    </div>
  );
}

export default App;