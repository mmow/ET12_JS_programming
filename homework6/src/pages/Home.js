import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">WELCOME TO BLUECART</p>

          <h1>
            Discover Products.
            <br />
            Shop With Ease.
          </h1>

          <p className="hero-description">
            Explore our collection of everyday essentials,
            technology, and accessories. Find something
            you love at BlueCart.
          </p>

          <Link to="/products" className="shop-button">
            Explore Products
         </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900"
            alt="Modern technology products"
          />
        </div>
      </section>

      <section className="curious-section">
        <h2>Did You Know?</h2>

        <p>
          React allows developers to build websites using
          reusable components. This means the same component
          can be used in different parts of an application,
          making development more organized and efficient.
        </p>
      </section>

      <section className="home-bottom">
        <h2>Ready to Start Shopping?</h2>

        <p>
          Browse our products and discover your next favorite item.
        </p>
      </section>

    </div>
  );
}

export default Home;
