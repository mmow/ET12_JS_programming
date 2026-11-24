import './App.css';
import Productlist from './components/productlist';
import { useState } from 'react';
import Cart from './components/cart';

function App() {
  const[cart, setCart] = useState([]);
  // Find if the product is already in the cart
  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);
    if (existingProduct) {
      // if the product is already in the cart, increase its quantity
      setCart(
        cart.map((item) =>{
          if (item.id === product.id) {
            return {...item, quantity: item.quantity + 1}
        }
        else{
          return item;
        }
    })
  )
}
    else {
      // if the product is not in the cart, add it with quantity 1
      setCart([...cart, {...product, quantity: 1}]);
    }
}
  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  return (
    <div className="App">
        <h1 className='apptitle'>Welcome Mamtaz A Mow</h1>
      <Productlist addToCart={addToCart} />
      <Cart cart={cart} onRemove={removeFromCart} />
    </div>
  );
}

export default App;
