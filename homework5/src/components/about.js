
// Import React
import React from 'react';

// Create the About component
const About = () => {
  return (
    // Main About page container
    <div className="about-container">

      {/* About page heading */}
      <h1>About Us</h1>

      {/* Introduction to the website */}
      <p>
        Welcome to Travel Explorer!
        Our website helps visitors discover beautiful
        destinations around the world.
      </p>

      {/* Explain the purpose of the website */}
      <section className="about-section">
        <h2>Our Mission</h2>

        <p>
          Our mission is to inspire people to explore
          new places, experience different cultures,
          and learn about exciting destinations.
        </p>
      </section>

    </div>
  );
};

// Export About component
export default About;
