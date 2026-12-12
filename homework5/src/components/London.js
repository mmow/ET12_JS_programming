
import React from 'react';
import { Link } from 'react-router-dom';

function London() {
  return (
    <div className="city-page">

      <div className="city-hero">
        <img
          src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1400"
          alt="Beautiful London skyline"
        />
        <div className="hero-overlay">
          <p className="city-label">ENGLAND</p>
          <h1>Discover London</h1>
          <p>Where history meets modern city life.</p>
        </div>
      </div>

      <section className="city-content">
        <h2>Welcome to London</h2>
        <p className="city-subtitle">
          Discover the beauty of London, England!
        </p>

        <p className="city-description">
          London is the capital of England. It is famous for
          Big Ben, Tower Bridge, Buckingham Palace, historic
          buildings, beautiful parks, and its rich history
          and culture. Discover a city full of unforgettable
          experiences.
        </p>

        <h2 className="attractions-heading">
          Popular Places to Visit
        </h2>

        <div className="attraction-list">
          <a href="https://www.parliament.uk/bigben"
            target="_blank" rel="noreferrer">
            Big Ben ↗
          </a>
          <a href="https://www.hrp.org.uk/tower-of-london/"
            target="_blank" rel="noreferrer">
            Tower of London ↗
          </a>
          <a href="https://www.rct.uk/visit/buckingham-palace"
            target="_blank" rel="noreferrer">
            Buckingham Palace ↗
          </a>
        </div>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </section>
    </div>
  );
}

export default London;
