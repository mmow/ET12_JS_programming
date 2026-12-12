
import React from 'react';
import { Link } from 'react-router-dom';

function Paris() {
  return (
    <div className="city-page">

      <div className="city-hero">
        <img
          src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1400"
          alt="Paris and the Eiffel Tower"
        />
        <div className="hero-overlay">
          <p className="city-label">FRANCE</p>
          <h1>Discover Paris</h1>
          <p>The city of love, art, and timeless beauty.</p>
        </div>
      </div>

      <section className="city-content">
        <h2>Welcome to Paris</h2>
        <p className="city-subtitle">
          Discover the beauty of Paris, France!
        </p>

        <p className="city-description">
          Paris is the capital of France. It is famous for
          the Eiffel Tower, beautiful museums, delicious food,
          charming streets, and amazing architecture.
          Experience the romance and culture of this
          unforgettable city.
        </p>

        <h2 className="attractions-heading">
          Popular Places to Visit
        </h2>

        <div className="attraction-list">
          <a href="https://www.toureiffel.paris/en"
            target="_blank" rel="noreferrer">
            Eiffel Tower ↗
          </a>
          <a href="https://www.louvre.fr/en"
            target="_blank" rel="noreferrer">
            Louvre Museum ↗
          </a>
          <a href="https://www.notredamedeparis.fr/en/"
            target="_blank" rel="noreferrer">
            Notre-Dame Cathedral ↗
          </a>
        </div>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </section>
    </div>
  );
}

export default Paris;
