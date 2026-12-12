
// Import React and ReactDOM to render the application
import React from 'react';
import ReactDOM from 'react-dom/client';

// Import global CSS styles
import './index.css';

// Import BrowserRouter to enable navigation
import { BrowserRouter } from 'react-router-dom';

// Import the main App component
import App from './App';

// Create the root of the React application
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the application inside BrowserRouter
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
