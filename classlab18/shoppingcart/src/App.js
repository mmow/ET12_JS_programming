import './App.css';
import Productlist from './components/productlist';
import { useState } from 'react';
import Cart from './components/cart';

function App() {
  const[cart, setCart] = useState([]);
  // Find if the product is already in the cart
  {/*find if the product is already in the cart */}
  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id ? {...item, quantity: item.quantity + 1} : item
        );
      }

      return [...currentCart, {...product, quantity: 1}];
    });
  };
{/*remove the product from the cart */}
  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  const changeQuantity = (productId, amount) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? {...item, quantity: Math.max(0, item.quantity + amount)}
          : item
      )
    );
  };

  return (
    <div className="App">
        <h1 className='apptitle'>Welcome Mamtaz A Mow</h1>
      <Productlist addToCart={addToCart} />
      <Cart
        cart={cart}
        onRemove={removeFromCart}
        onIncrement={(productId) => changeQuantity(productId, 1)}
        onDecrement={(productId) => changeQuantity(productId, -1)}
        onReset={() => setCart([])}
      />
    </div>
  );
}

export default App;
