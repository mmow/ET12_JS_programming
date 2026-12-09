import { useState } from 'react';
import './App.css';
import Cart from './Shoppingcart/cart';
import ModalWindow from './Shoppingcart/modalwindow';

function App() {
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 'dew-define',
      name: 'Dew & Define',
      detail: 'Hydrating face cream',
      price: 46,
      image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'soft-focus',
      name: 'Soft Focus',
      detail: 'Mineral glow serum',
      price: 38,
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'velvet-lip',
      name: 'Velvet Lip',
      detail: 'Sheer satin lipstick',
      price: 28,
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85',
    },
  ];

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const incrementCartItem = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrementCartItem = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  return (
    <div className="store">
      <div className="announcement">Complimentary shipping on orders over $75</div>

      <header className="nav">
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#shop">Shop</a>
          <a href="#about">Our Story</a>
          <a href="#journal">Journal</a>
        </nav>
        <a className="brand" href="#top" aria-label="Mira home">MIRA</a>
        <div className="nav-actions">
          <button aria-label="Search">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 5 5"></path></svg>
          </button>
          <button
            aria-label="Shopping bag"
            className="bag-button"
            onClick={() => document.getElementById('cart')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Bag <span>{cartCount}</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE NEW RADIANCE EDIT</p>
            <h1>Beauty, naturally<br />expressed.</h1>
            <p className="hero-text">High-performance essentials made with thoughtful ingredients and a softer kind of confidence.</p>
            <a className="primary-button" href="#shop">Shop the collection <span>→</span></a>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1400&q=90" alt="Woman with natural glowing skin" />
            <div className="image-note">
              <span>01</span>
              <p>Glow without<br />the guesswork</p>
            </div>
          </div>
        </section>

        <section className="promise" id="about">
          <p>Clean formulas</p>
          <span>•</span>
          <p>Considered design</p>
          <span>•</span>
          <p>Visible results</p>
        </section>

        <section className="products" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EVERYDAY ESSENTIALS</p>
              <h2>Meet your daily ritual</h2>
            </div>
            <a href="#shop">View all <span>→</span></a>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.name}>
                <div className="product-image">
                  {index === 0 && <span className="badge">BESTSELLER</span>}
                  <img src={product.image} alt={product.name} />
                  <button onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}>
                    Add to bag
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.detail}</p>
                    <button
                      type="button"
                      className="product-details-button"
                      onClick={() => setSelectedProduct(product)}
                      aria-label={`View details for ${product.name}`}
                    >
                      View details <span aria-hidden="true">→</span>
                    </button>
                  </div>
                  <strong>${product.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="cart">
          <Cart
            cart={cart}
            onRemove={removeCartItem}
            onIncrement={incrementCartItem}
            onDecrement={decrementCartItem}
            onReset={() => setCart([])}
          />
        </section>
      </main>
      {selectedProduct && (
        <ModalWindow
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToBag={() => addToCart(selectedProduct)}
        />
      )}
    </div>
  );
}

export default App;
