const Footer = ({ onNavigate }) => (
    <footer className="site-footer">
        <button
            type="button"
            className="footer-brand"
            onClick={() => onNavigate('shop')}
            aria-label="MIRA home"
        >
            MIRA
        </button>
        <nav className="footer-nav" aria-label="Footer navigation">
            <button type="button" onClick={() => onNavigate('shop')}>Shop</button>
            <button type="button" onClick={() => onNavigate('our-story')}>Our Story</button>
            <button type="button" onClick={() => onNavigate('journal')}>Journal</button>
            <button type="button" onClick={() => onNavigate('cart')}>Shopping Cart</button>
            <button type="button" onClick={() => onNavigate('create-account')}>Create Account</button>
        </nav>
        <div className="footer-socials" role="group" aria-label="Social media links">
            <a href="https://www.facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M13.5 21v-7.3H16l.4-2.9h-2.9V9c0-.8.2-1.4 1.4-1.4h1.6V5.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v1.9H8V14h2.5v7h3z" />
                </svg>
            </a>
            <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M23.95 4.57a10 10 0 0 1-2.83.78 4.96 4.96 0 0 0 2.17-2.73 9.99 9.99 0 0 1-3.13 1.2 4.92 4.92 0 0 0-8.38 4.48A13.98 13.98 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.62v.06a4.93 4.93 0 0 0 3.95 4.83 4.93 4.93 0 0 1-2.22.08 4.94 4.94 0 0 0 4.6 3.42A9.9 9.9 0 0 1 0 19.54a13.95 13.95 0 0 0 7.55 2.21c9.06 0 14.01-7.5 14.01-14.01l-.01-.64a10 10 0 0 0 2.46-2.53z" />
                </svg>
            </a>
            <a href="https://www.instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
                </svg>
            </a>
        </div>
        <div className="footer-contacts" aria-labelledby="footer-contact-heading">
            <h2 className="footer-contact-heading" id="footer-contact-heading">Contact</h2>
            <div className="footer-contact-card">
                <span className="footer-contact-label">Visit us</span>
                <address className="footer-address">
                    <a
                        className="footer-contact"
                        href="https://www.google.com/maps/search/?api=1&query=100+Example+Plaza%2C+New+York%2C+NY+10001"
                        aria-label="View MIRA Studio address on Google Maps"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        <span>MIRA Studio, 100 Example Plaza, New York, NY 10001</span>
                    </a>
                </address>
            </div>
            <div className="footer-contact-card">
                <span className="footer-contact-label">Call us</span>
                <a className="footer-contact" href="tel:+12025550147">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-8-8l2-2-2-5Z" />
                    </svg>
                    <span>+1 (202) 555-0147</span>
                </a>
            </div>
            <div className="footer-contact-card">
                <span className="footer-contact-label">Email us</span>
                <a className="footer-contact" href="mailto:hello@mira-beauty.example">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="1" />
                        <path d="m3 7 9 7 9-7" />
                    </svg>
                    <span>hello@mira-beauty.example</span>
                </a>
            </div>
        </div>
        <p className="footer-copyright">© {new Date().getFullYear()} MIRA. All rights reserved.</p>
    </footer>
);

export default Footer;
