
import React from 'react';
import { Link } from 'react-router-dom';

function Tokyo() {
  return (
    <div className="city-page">

      <div className="city-hero">
        <img
          src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1400"
          alt="Tokyo city skyline"
        />
        <div className="hero-overlay">
          <p className="city-label">JAPAN</p>
          <h1>Discover Tokyo</h1>
          <p>A beautiful blend of tradition and innovation.</p>
        </div>
      </div>

      <section className="city-content">
        <h2>Welcome to Tokyo</h2>
        <p className="city-subtitle">
          Discover the beauty of Tokyo, Japan!
        </p>

        <p className="city-description">
          Tokyo is the capital of Japan. It is famous for
          its modern buildings, beautiful temples, delicious
          food, exciting shopping districts, and traditional
          Japanese culture. Explore a city where the past
          and future come together.
        </p>

        <h2 className="attractions-heading">
          Popular Places to Visit
        </h2>

        <div className="attraction-list">
          <a href="https://www.senso-ji.jp/english/"
            target="_blank" rel="noreferrer">
            Senso-ji Temple ↗
          </a>
          <a href="https://www.gotokyo.org/en/spot/74/index.html"
            target="_blank" rel="noreferrer">
            Tokyo Tower ↗
          </a>
          <a href="https://www.gotokyo.org/en/spot/23/index.html"
            target="_blank" rel="noreferrer">
            Shibuya ↗
          </a>
        </div>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </section>
    </div>
  );
}

export default Tokyo;
