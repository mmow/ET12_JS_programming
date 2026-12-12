
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found-page">

      <div className="not-found-content">

        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
          alt="Computer workspace"
        />

        <h1>404</h1>

        <h2>Oops! Page Not Found</h2>

        <p>
          The page you are looking for does not exist
          or may have been moved.
        </p>

        <Link to="/" className="home-button">
          Back to Home
        </Link>

      </div>

      <div className="not-found-note">

        <h3>Did You Know?</h3>

        <p>
          A 404 error is an HTTP status code that
          tells visitors that the requested webpage
          could not be found on the server.
        </p>

      </div>

    </div>
  );
}

export default NotFound;
