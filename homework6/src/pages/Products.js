

import products from '../data/products';
import ProductCard from '../components/ProductCard';

function Products({ cart, onAddToCart }) {
  return (
    <div className="products-page">

      <div className="products-heading">
        <h1>Our Products</h1>

        <p>
          Explore our collection of useful products
          and everyday essentials.
        </p>
      </div>

      <div className="curious-note">
        <h3>Did You Know?</h3>

        <p>
          Online shopping allows customers to browse
          and purchase products without visiting a
          physical store. Shopping carts help customers
          keep track of the items they want to buy.
        </p>
      </div>

      <div className="products-grid">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            isInCart={cart.some(
              (item) => item.id === product.id
            )}
          />

        ))}

      </div>

    </div>
  );
}

export default Products;