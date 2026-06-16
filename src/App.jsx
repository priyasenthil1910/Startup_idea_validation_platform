import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { StartupProvider } from './contexts/StartupContext';
import AppRouter from './routes/AppRouter';

function App() {
  return (
    <StartupProvider>
      <Router>
        <AppRouter />
      </Router>
    </StartupProvider>
  );
}

export default App;
