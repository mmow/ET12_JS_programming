import { useEffect, useState } from 'react';
import './App.css';
import Cart from './components/cart';
import Footer from './components/Footer';
import ModalWindow from './components/modalwindow';
import Navbar from './components/Navbar';
import products from './Data/products';
import Shop from './pages/Shop';
import OurStory from './pages/OurStory';
import Journal from './pages/Journal';
import CreateAccount from './pages/CreateAccount';
import CheckoutResult from './pages/CheckoutResult';

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = window.localStorage.getItem('mira-shopping-cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const getPageFromPath = () => {
    const path = window.location.pathname;
    if (path === '/cart') return 'cart';
    if (path === '/checkout/success') return 'checkout-success';
    if (path === '/our-story') return 'our-story';
    if (path === '/journal') return 'journal';
    if (path === '/create-account') return 'create-account';
    return 'shop';
  };
  const [page, setPage] = useState(getPageFromPath);

  useEffect(() => {
    window.localStorage.setItem('mira-shopping-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handlePopState = () => {
      setPage(getPageFromPath());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navigateTo = (nextPage) => {
    const pagePaths = {
      shop: '/',
      cart: '/cart',
      'our-story': '/our-story',
      journal: '/journal',
      'create-account': '/create-account',
    };
    const nextPath = pagePaths[nextPage] || '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setMenuOpen(false);
    setPage(nextPage);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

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

  const addAllToCart = () => {
    setCart((currentCart) => {
      const nextCart = currentCart.map((item) => ({ ...item }));

      products.forEach((product) => {
        const existingItem = nextCart.find((item) => item.id === product.id);

        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          nextCart.push({ ...product, quantity: 1 });
        }
      });

      return nextCart;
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

      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        onNavigate={navigateTo}
        cartCount={cartCount}
        onViewProduct={setSelectedProduct}
      />
      {page === 'cart' ? (
        <main className="cart-page" id="top">
          <button type="button" className="cart-back" onClick={() => navigateTo('shop')}>
            <span aria-hidden="true">←</span> Continue shopping
          </button>
          <Cart
            cart={cart}
            onRemove={removeCartItem}
            onIncrement={incrementCartItem}
            onDecrement={decrementCartItem}
            onReset={() => setCart([])}
          />
        </main>
      ) : page === 'checkout-success' ? (
        <CheckoutResult onNavigate={navigateTo} onPaymentConfirmed={setCart} />
      ) : page === 'our-story' ? (
        <OurStory />
      ) : page === 'journal' ? (
        <Journal />
      ) : page === 'create-account' ? (
        <CreateAccount />
      ) : (
        <Shop
          onAddAllToCart={addAllToCart}
          onViewProduct={setSelectedProduct}
        />
      )}
      <Footer onNavigate={navigateTo} />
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
