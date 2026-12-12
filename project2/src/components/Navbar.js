import { useState } from 'react';
import products from '../Data/products';

const Navbar = ({ menuOpen, onToggleMenu, onNavigate, cartCount, onViewProduct }) => {
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchingProducts = products.filter((product) =>
        `${product.name} ${product.detail}`.toLowerCase().includes(normalizedQuery)
    );

    const handleNavigation = (page) => {
        setSearchOpen(false);
        setSearchQuery('');
        onNavigate(page);
    };

    const closeSearch = () => {
        setSearchOpen(false);
        setSearchQuery('');
    };

    return (
        <header className="nav">
            <button
                type="button"
                className="menu-button"
                onClick={() => {
                    closeSearch();
                    onToggleMenu();
                }}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                aria-controls="main-navigation"
            >
                <span></span>
                <span></span>
            </button>

            <nav
                id="main-navigation"
                className={menuOpen ? 'nav-links open' : 'nav-links'}
            >
                <button type="button" onClick={() => handleNavigation('shop')}>
                    Shop
                </button>
                <button type="button" onClick={() => handleNavigation('our-story')}>
                    Our Story
                </button>
                <button type="button" onClick={() => handleNavigation('journal')}>
                    Journal
                </button>
            </nav>

            <button
                type="button"
                className="brand"
                onClick={() => handleNavigation('shop')}
                aria-label="Mira home"
            >
                MIRA
            </button>

            <div className="nav-actions">
                <button
                    type="button"
                    aria-label={searchOpen ? 'Close search' : 'Search'}
                    aria-expanded={searchOpen}
                    aria-controls="product-search"
                    onClick={() => {
                        if (searchOpen) {
                            closeSearch();
                        } else {
                            setSearchQuery('');
                            setSearchOpen(true);
                        }
                    }}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="11" cy="11" r="6.5"></circle>
                        <path d="m16 16 5 5"></path>
                    </svg>
                </button>
                <button
                    type="button"
                    aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                    className="bag-button"
                    onClick={() => onNavigate('cart')}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" />
                        <circle cx="10" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                    </svg>
                    <span>{cartCount}</span>
                </button>
            </div>
            {searchOpen && (
                <div className="search-panel" id="product-search">
                    <label className="search-label" htmlFor="product-search-input">Search products</label>
                    <input
                        id="product-search-input"
                        type="search"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        placeholder="Search by name or type"
                        autoFocus
                    />
                    {normalizedQuery ? (
                        matchingProducts.length ? (
                            <ul className="search-results">
                                {matchingProducts.map((product) => (
                                    <li key={product.id}>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                closeSearch();
                                                onViewProduct(product);
                                            }}
                                        >
                                            <span>{product.name}</span>
                                            <small>{product.detail} · ${product.price}</small>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="search-empty" role="status">No products found.</p>
                        )
                    ) : (
                        <p className="search-empty">Enter a product name or type to search.</p>
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;