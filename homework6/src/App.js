
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import NotFound from './pages/NotFound';

import './App.css';

function App() {

  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const alreadyAdded = previousCart.some(
        (item) => item.id === product.id
      );

      if (alreadyAdded) {
        return previousCart;
      }

      return [...previousCart, product];
    });
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.id !== productId
      )
    );
  };

  return (
    <div className="App">

      <Navbar cart={cart} />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={
            <Products
              cart={cart}
              onAddToCart={addToCart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              onRemoveFromCart={removeFromCart}
            />
          }
        />
       
       <Route 
       path="*" 
       element={<NotFound />} />

      </Routes>

    </div>
  );
}

export default App;
