
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">

      <h1>Welcome to Travel Explorer</h1>

      <p>
        Discover amazing destinations around the world and
        explore different cultures and attractions.
      </p>

      <h2>Explore Our Destinations</h2>

      <p>
        Visit Paris, London, and Tokyo to discover exciting
        places and unforgettable experiences.
      </p>

      <div className="destination-cards">

        {/* Paris Card */}
        <div className="destination-card">
          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
            alt="Paris"
          />
          <h3>Paris</h3>
          <p>Discover the romance and beauty of France.</p>
          <Link to="/paris" className="explore-button">
            Explore Paris →
          </Link>
        </div>

        {/* London Card */}
        <div className="destination-card">
          <img
            src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600"
            alt="London"
          />
          <h3>London</h3>
          <p>Explore historic landmarks and city life.</p>
          <Link to="/london" className="explore-button">
            Explore London →
          </Link>
        </div>

        {/* Tokyo Card */}
        <div className="destination-card">
          <img
            src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600"
            alt="Tokyo"
          />
          <h3>Tokyo</h3>
          <p>Experience modern Japan and its traditions.</p>
          <Link to="/tokyo" className="explore-button">
            Explore Tokyo →
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Home;
