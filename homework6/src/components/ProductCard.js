function ProductCard({ product, onAddToCart, isInCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <h4>${product.price.toFixed(2)}</h4>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          disabled={isInCart}
        >
          {isInCart ? "Already Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
