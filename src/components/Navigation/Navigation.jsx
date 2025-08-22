import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Cart from "../Cart/Cart";

const Navigation = ({ cartCount = 0, cartItems = [], onRemoveItem }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();

  const isCheckoutPage = location.pathname === "/checkout";

  const toggleCart = () => setIsCartOpen((prev) => !prev);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header id="nav-container">
      <nav>
        <div className="logo">
          <div className="company-title">Anthony Baker's Shop</div>
          <img
            src="/src/assets/react.svg"
            alt="Company Logo"
            width={40}
            height={40}
          />
        </div>
        <div className="mobile-controls">
          {!isCheckoutPage && (
            <button
              aria-label="View Cart"
              className="cart-button"
              onClick={toggleCart}
              type="button"
            >
              🛒
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
          )}

          <button
            className="hamburger"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={toggleMenu}
          >
            {isMenuOpen ? "✖" : "☰"}
          </button>
        </div>
        <ul className={`nav-list ${isMenuOpen ? "open" : ""}`}>
          <li className="nav-item">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/product-catalog" onClick={() => setIsMenuOpen(false)}>
              Product Catalog
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
          </li>
          {!isCheckoutPage && (
            <li className="nav-item cart desktop-cart">
              <button
                aria-label="View Cart"
                className="cart-button"
                onClick={toggleCart}
                type="button"
              >
                🛒
                {cartCount > 0 && (
                  <span className="cart-count">{cartCount}</span>
                )}
              </button>
            </li>
          )}
        </ul>
      </nav>
      {isCartOpen && (
        <Cart
          items={cartItems}
          onClose={toggleCart}
          onRemoveItem={onRemoveItem}
        />
      )}
      <style>{`
        #nav-container {
          background-color: #333;
          padding: 10px 20px;
        }
        .company-title {
          margin-right: 10px;
          font-weight: bold;
          font-size: 24px;
          color: white;
        }
        nav {
          width: 100%;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .logo {
          display: flex;
          align-items: center;
        }
        .nav-list {
          list-style: none;
          display: flex;
          justify-content: flex-end;
          margin: 0;
          padding: 0;
          align-items: center;
        }
        .nav-item {
          margin-left: 20px;
          position: relative;
        }
        .nav-item:first-child {
          margin-left: 0;
        }
        .nav-item a {
          color: white;
          text-decoration: none;
          font-weight: bold;
          font-family: Arial, sans-serif;
          transition: color 0.3s ease;
          position: relative;
          display: flex;
          align-items: center;
          font-size: 18px;
        }
        .nav-item a:hover {
          color: #ffcc00;
        }
        .cart-count {
          background-color: #ffcc00;
          color: #333;
          font-weight: bold;
          font-size: 12px;
          border-radius: 50%;
          padding: 2px 6px;
          position: absolute;
          top: -6px;
          right: -10px;
          pointer-events: none;
          position: absolute;
        }
        .cart-button {
          color: white;
          font-weight: bold;
          font-family: Arial, sans-serif;
          transition: color 0.3s ease;
          position: relative;
          display: flex;
          align-items: center;
          font-size: 18px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }
        .cart-button:hover {
          color: #ffcc00;
        }
        .total-price {
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 0 15px 0 0;
        }
        @media (max-width: 768px) {
          nav {
            justify-content: space-between;
          }
          .nav-list {
            display: none;
            width: 100%;
            flex-direction: column;
            border-radius: 4px;
            margin-top: 10px;
            gap: 10px;
            padding: 10px 0;
          }
          .nav-list.open {
            display: flex;
          }
          .nav-item {
            margin: 0;
            padding: 10px 10px;
            text-align: left;
            background: white;
            width: 100%;
            border-radius: 8px;
          }
          .nav-item a {
            font-size: 16px;
            color: black;
          }
          .nav-item a:hover {
            color: #0070f3;
          }
          .desktop-cart {
            display: none;
          }
          .mobile-controls {
            display: flex;
            align-items: center;
            gap: 15px;
          }
          .mobile-controls .cart-button {
            order: 1;
          }
          .mobile-controls .hamburger {
            order: 2;
            font-size: 28px;
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 0;
            line-height: 1;
            margin-top: 0;
            line-height: 1;
          }
        }
        @media (min-width: 769px) {
          .mobile-controls {
            display: none;
          }
          .nav-list {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Navigation;
