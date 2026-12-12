
// Import React
import React from 'react';

// Import Link to navigate back to the home page
import { Link } from 'react-router-dom';

// Create the NotFound component
const NotFound = () => {
  return (
    // Main container for the error page
    <div className="notfound-container">

      {/* Error message card */}
      <div className="notfound-card">

        {/* Display 404 error code */}
        <h1 className="error-code">404</h1>

        {/* Display error heading */}
        <h2>Destination Not Found</h2>

        {/* Explain why the page cannot be found */}
        <p>
          Looks like you've wandered off the trail!
          The page you are looking for doesn't exist or has moved.
        </p>

        {/* Provide a link back to the home page */}
        <Link to="/" className="home-btn">
          Return to Home Page
        </Link>

      </div>
    </div>
  );
};

// Export NotFound component
export default NotFound;
