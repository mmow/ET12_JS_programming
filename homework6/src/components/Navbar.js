
import { NavLink } from "react-router-dom";

function Navbar({ cart }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        <NavLink to="/" className="logo">
          BlueCart.
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/products">
            Products
          </NavLink>

          <NavLink to="/cart" className="cart-link">
            Cart
            <span className="cart-count">{cart.length}</span>
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
