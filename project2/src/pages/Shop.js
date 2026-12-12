import products from '../Data/products';

const Shop = ({ onAddToCart, onAddAllToCart, onViewProduct }) => {
    return (
        <main id="top">
            <section className="hero">
                <div className="hero-copy">
                    <p className="eyebrow">THE NEW RADIANCE EDIT</p>
                    <h1>Beauty, naturally<br />expressed.</h1>
                    <p className="hero-text">
                        High-performance essentials made with thoughtful ingredients and a softer kind of confidence.
                    </p>
                    <a className="primary-button" href="#shop">
                        Shop the collection <span>→</span>
                    </a>
                </div>
                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1400&q=90"
                        alt="Woman with natural glowing skin"
                    />
                    <div className="image-note">
                        <span>01</span>
                        <p>Glow without<br />the guesswork</p>
                    </div>
                </div>
            </section>

            <section className="products" id="shop">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">EVERYDAY ESSENTIALS</p>
                        <h2>Meet your daily ritual</h2>
                    </div>
                    <button
                        type="button"
                        className="add-all-button"
                        onClick={onAddAllToCart}
                        aria-label="Add all to bag"
                    >
                        Add all to bag <span>→</span>
                    </button>
                </div>
                <div className="product-grid">
                    {products.map((product, index) => (
                        <article className="product-card" key={product.id}>
                            <div className="product-image">
                                {index === 0 && <span className="badge">BESTSELLER</span>}
                                <img src={product.image} alt={product.name} />
                                <button
                                    type="button"
                                    onClick={() => onAddToCart(product)}
                                    aria-label={`Add ${product.name} to bag`}
                                >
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
                                        onClick={() => onViewProduct(product)}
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
        </main>
    );
};

export default Shop;
